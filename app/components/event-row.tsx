"use client";

import { useEffect, useState } from "react";
import type { RegistrationOffer } from "@/lib/cms";
import { eventDayDifference, formatEventCountdown, formatEventDate } from "@/lib/event-dates";

type EventRowOffer = Pick<RegistrationOffer, "_id" | "title" | "slug" | "summary" | "startDate" | "venue" | "feeNaira" | "currency">;

export default function EventRow({ event, initialNow }: { event: EventRowOffer; initialNow: number }) {
  const [now, setNow] = useState(initialNow);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const dayDifference = eventDayDifference(event.startDate, new Date(now));
  const held = dayDifference !== null && dayDifference < 0;

  return (
    <article className={`event-row${held ? " event-row--held" : ""}`} data-reveal="up">
      <div className="event-date">
        {held ? <><span className="event-held-label">HELD</span><span>{formatEventDate(event.startDate)}</span></> : event.startDate ? <span className="event-countdown">{formatEventCountdown(event.startDate, now)}</span> : <span>{formatEventDate(event.startDate)}</span>}
      </div>
      <div className="event-copy"><span className="event-kicker">{held ? "DCLN GATHERING · COMPLETED" : "DCLN GATHERING"}</span><h3>{event.title}</h3><p>{event.summary || event.venue || "Details and registration information."}</p></div>
      <div className="event-action">
        {held ? <><span className="event-price">EVENT HELD</span><a href="/impact#conference-archive">Explore the impact archive <span aria-hidden="true">↗</span></a></> : <><span className="event-price">{event.feeNaira > 0 ? `${event.currency || "NGN"} ${event.feeNaira.toLocaleString("en-NG")}` : "FREE REGISTRATION"}</span><a href={`/register?type=event&target=${encodeURIComponent(event.slug)}`}>View &amp; register <span aria-hidden="true">↗</span></a></>}
      </div>
    </article>
  );
}
