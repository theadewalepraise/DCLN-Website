const LAGOS_TIME_ZONE = "Africa/Lagos";
const DAY_IN_MS = 24 * 60 * 60 * 1000;

function dateKeyFromParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: LAGOS_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export function eventDateKey(startDate?: string) {
  if (!startDate) return null;
  // Sanity may return a date-only ISO value or a full datetime. Keep date-only
  // values as the selected Nigerian calendar day; convert datetimes to Lagos.
  if (/^\d{4}-\d{2}-\d{2}$/.test(startDate)) return startDate;
  const parsed = new Date(startDate);
  return Number.isNaN(parsed.getTime()) ? null : dateKeyFromParts(parsed);
}

function dayNumber(key: string) {
  const [year, month, day] = key.split("-").map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / DAY_IN_MS);
}

export function eventDayDifference(startDate?: string, now = new Date()) {
  const key = eventDateKey(startDate);
  return key ? dayNumber(key) - dayNumber(dateKeyFromParts(now)) : null;
}

export function isEventRegistrationActive(startDate?: string, now = new Date()) {
  const difference = eventDayDifference(startDate, now);
  // Undated events remain selectable until a date is published.
  return difference === null || difference >= 0;
}

export function isEventVisibleOnHome(startDate?: string, now = new Date()) {
  const difference = eventDayDifference(startDate, now);
  return difference === null || difference >= -30;
}

export function eventCountdownTarget(startDate: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
    const [year, month, day] = startDate.split("-").map(Number);
    // Nigeria is UTC+1; count down to the start of the selected local day.
    return Date.UTC(year, month - 1, day) - 60 * 60 * 1000;
  }
  const parsed = new Date(startDate);
  return Number.isNaN(parsed.getTime()) ? null : parsed.getTime();
}

export function formatEventCountdown(startDate: string, now = Date.now()) {
  const difference = eventDayDifference(startDate, new Date(now));
  if (difference === 0) return "Today";
  if (difference !== null && difference < 0) return "Event held";
  const target = eventCountdownTarget(startDate);
  if (target === null) return "Date to be confirmed";
  const secondsLeft = Math.max(0, Math.floor((target - now) / 1000));
  const daysLeft = Math.floor(secondsLeft / 86400);
  const hoursLeft = Math.floor((secondsLeft % 86400) / 3600);
  const minutesLeft = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;
  const timer = `${String(daysLeft).padStart(2, "0")}d ${String(hoursLeft).padStart(2, "0")}h ${String(minutesLeft).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`;
  return `${formatEventDate(startDate)} · ${timer}`;
}

export function formatEventDate(startDate?: string) {
  const difference = eventDayDifference(startDate);
  if (difference === 0) return "Today";
  if (!startDate || !eventDateKey(startDate)) return "Date to be confirmed";
  const parsed = new Date(startDate);
  return parsed.toLocaleDateString("en-NG", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: LAGOS_TIME_ZONE,
  });
}
