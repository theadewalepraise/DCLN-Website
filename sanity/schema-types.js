export const dclnEvent = {
  name: "dclnEvent",
  title: "DCLN Event",
  type: "document",
  fields: [
    { name: "title", title: "Event title", type: "string", validation: (Rule) => Rule.required().max(120) },
    { name: "slug", title: "URL slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (Rule) => Rule.required() },
    { name: "summary", title: "Summary", type: "text", rows: 3, validation: (Rule) => Rule.max(240) },
    { name: "startDate", title: "Start date and time", type: "datetime" },
    { name: "venue", title: "Venue", type: "string" },
    { name: "registrationOpen", title: "Open for registration", type: "boolean", initialValue: false },
    { name: "feeNaira", title: "Fee in naira", type: "number", initialValue: 0, validation: (Rule) => Rule.required().min(0).integer() },
    { name: "currency", title: "Currency", type: "string", initialValue: "NGN", options: { list: [{ title: "Nigerian naira (NGN)", value: "NGN" }] }, validation: (Rule) => Rule.required() },
    { name: "sortOrder", title: "Display order", type: "number", initialValue: 0 },
  ],
  orderings: [{ title: "Event date", name: "eventDate", by: [{ field: "startDate", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "startDate" } },
};

export const dclnProgramme = {
  name: "dclnProgramme",
  title: "Institute programme",
  type: "document",
  fields: [
    { name: "title", title: "Programme title", type: "string", validation: (Rule) => Rule.required().max(120) },
    { name: "slug", title: "URL slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (Rule) => Rule.required() },
    { name: "summary", title: "Summary", type: "text", rows: 3, validation: (Rule) => Rule.max(240) },
    { name: "startDate", title: "Start date and time", type: "datetime" },
    { name: "venue", title: "Venue or delivery mode", type: "string" },
    { name: "registrationOpen", title: "Open for registration", type: "boolean", initialValue: false },
    { name: "feeNaira", title: "Fee in naira", type: "number", initialValue: 0, validation: (Rule) => Rule.required().min(0).integer() },
    { name: "currency", title: "Currency", type: "string", initialValue: "NGN", options: { list: [{ title: "Nigerian naira (NGN)", value: "NGN" }] }, validation: (Rule) => Rule.required() },
  ],
  preview: { select: { title: "title", subtitle: "startDate" } },
};

export const dclnSiteSettings = {
  name: "dclnSiteSettings",
  title: "DCLN website settings",
  type: "document",
  fields: [
    { name: "title", title: "Settings document", type: "string", initialValue: "Main website settings", readOnly: true },
    { name: "registrationNotice", title: "Registration note", type: "text", rows: 3 },
    { name: "contactEmail", title: "Public contact email", type: "string" },
    { name: "instagramUrl", title: "Instagram URL", type: "url" },
    { name: "linkedinUrl", title: "LinkedIn URL", type: "url" },
  ],
};

export const schemaTypes = [dclnEvent, dclnProgramme, dclnSiteSettings];
