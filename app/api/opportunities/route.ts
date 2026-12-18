import { NextResponse } from "next/server";
import { getOfferCatalogue } from "@/lib/cms";
import { isEventRegistrationActive } from "@/lib/event-dates";

export const runtime = "edge";

export async function GET() {
  const [events, programmes] = await Promise.all([getOfferCatalogue("event"), getOfferCatalogue("institute")]);
  const openEvents = events.offers.filter((event) => isEventRegistrationActive(event.startDate));
  return NextResponse.json({ events: openEvents, programmes: programmes.offers, eventStatus: events.status, programmeStatus: programmes.status, registrationReady: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) }, { headers: { "Cache-Control": "public, max-age=60, s-maxage=60" } });
}
