import { isEventRegistrationActive } from "@/lib/event-dates";

export type RegistrationOffer = {
  _id: string;
  _type: "dclnEvent" | "dclnProgramme";
  title: string;
  slug: string;
  summary?: string;
  startDate?: string;
  venue?: string;
  registrationOpen: boolean;
  feeNaira: number;
  currency: string;
};

export type CatalogueStatus = "ready" | "unconfigured" | "unavailable";

export async function getOfferCatalogue(type?: "event" | "institute"): Promise<{ offers: RegistrationOffer[]; status: CatalogueStatus }> {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
  if (!projectId || !dataset) return { offers: [], status: "unconfigured" };

  const sanityType = type === "event" ? ["dclnEvent"] : type === "institute" ? ["dclnProgramme"] : ["dclnEvent", "dclnProgramme"];
  const query = `*[_type in [${sanityType.map((value) => `"${value}"`).join(",")}] && registrationOpen == true] | order(startDate asc) { _id, _type, title, "slug": slug.current, summary, startDate, venue, registrationOpen, feeNaira, currency }`;
  const version = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-02-19";
  const endpoint = `https://${projectId}.api.sanity.io/v${version}/data/query/${encodeURIComponent(dataset)}?query=${encodeURIComponent(query)}`;

  try {
    const response = await fetch(endpoint, { next: { revalidate: 60 } });
    if (!response.ok) return { offers: [], status: "unavailable" };
    const result = (await response.json()) as { result?: RegistrationOffer[] };
    return Array.isArray(result.result)
      ? { offers: result.result.filter((offer) => offer.slug && offer.title), status: "ready" }
      : { offers: [], status: "unavailable" };
  } catch {
    return { offers: [], status: "unavailable" };
  }
}

export async function getOffers(type?: "event" | "institute") {
  return (await getOfferCatalogue(type)).offers;
}

export async function getOffer(type: "event" | "institute", slug: string) {
  const offers = await getOffers(type);
  const offer = offers.find((item) => item.slug === slug);
  if (type === "event" && offer && !isEventRegistrationActive(offer.startDate)) return null;
  return offer || null;
}
