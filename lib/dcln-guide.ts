import { eventDayDifference, eventDateKey, formatEventDate, isEventRegistrationActive } from "./event-dates";

export type ChatLink = { label: string; href: string };
export type GuideOffer = { _id: string; title: string; slug: string; summary?: string; startDate?: string; venue?: string; feeNaira: number; currency?: string };
export type GuideCatalogue = { events: GuideOffer[]; programmes: GuideOffer[]; eventStatus?: "ready" | "unconfigured" | "unavailable"; programmeStatus?: "ready" | "unconfigured" | "unavailable"; registrationReady?: boolean };
export type GuideTopic = "about" | "founder" | "membership" | "conference" | "event" | "institute" | "awards" | "contact" | "privacy";
export type GuideContext = { topic?: GuideTopic; year?: number; offerSlug?: string };
export type GuideReply = { text: string; links?: ChatLink[]; suggestions?: string[]; context: GuideContext };

const contact = { label: "Email DCLN", href: "mailto:doxacityleadershipnetwork@gmail.com" };
const call = { label: "Call DCLN", href: "tel:+2348024670669" };
const about = { label: "About DCLN", href: "/#about" };
const impact = { label: "Past events & impact", href: "/impact" };
const archive = { label: "Conference archive", href: "/impact#conference-archive" };
const institute = { label: "Institute overview", href: "/institute" };
const awards = { label: "DCLN Awards", href: "/impact#annual-awards" };
const gatherings = { label: "Upcoming gatherings", href: "/#gatherings" };
const register = (type = "membership", slug?: string): ChatLink => ({ label: slug ? "View registration details" : type === "membership" ? "Membership interest" : type === "institute" ? "Institute interest" : "Event updates", href: `/register?type=${type}${slug ? `&target=${encodeURIComponent(slug)}` : ""}` });
const vision = "To become a platform for raising and building men and women of resource, value and divine insight—spearheading a global shift and transformation in every sphere of influence.";
const mission = "Equipping men and women with a Kingdom mindset and divine principles, credible Kingdom character, values and abilities, to unearth the hidden gems in earthen vessels.";
const entries = {
  2024: { theme: "10th anniversary edition", date: "16 November 2024, 9:00 AM", venue: "Sapetro, Redeemer’s University", details: "DCLN’s first physical Legacy Conference gathering marked ten years since Dr Myles Munroe’s passing.", speakers: "The flyer lists Joshua Mike-Bamiloye, Pst. Kehinde Adeyinka, Pst. Oluseyi Alakija, Pst. Bolaji Olusemola, Pst. David Amoo (virtual session), Omatule Goodness, Omozuwa Amanda, David Amoo (Davida) and Yakubu Uriel (Luriex), with Adedokun Taiwo as DCLN Director and Paul Ajayi as host." },
  2025: { theme: "VUSI: The Awakening", date: "8 November 2025, 10:00 AM", venue: "Seap Holdings Hall, Redeemer’s University", details: "This edition continued the annual celebration of Dr Myles Munroe’s life and legacy. The flyer advertised free registration.", speakers: "The flyer lists Adedokun Taiwo, Ann Uramu, Pst. Bolaji Olusemola, Dr Bernard Fyanka, Eniola Motunrayo, Saka Oluwatomilola, Amanda Omozuwa and Kunle Kapture." },
  2026: { theme: "Leadership and Impact: Within and Beyond the Four Walls", date: "14 November 2026, 10:00 AM", venue: "Seap Holdings, Redeemer’s University", details: "This edition marked Legacy Conference’s fifth year anniversary and celebrated the life and legacy of Dr Myles Munroe.", speakers: "The flyer lists Adedokun Taiwo, Dr Bernard Fyanka, Pastor Ademola Adedeji, OGEA, Fowosere, Emmanuel Basanya, Eniola Motunrayo, Tomi, Sobodu Oluwafemi and Olaleye Excellent-John." },
} as const;

type Edition = keyof typeof entries;
const isEdition = (year?: number): year is Edition => year === 2024 || year === 2025 || year === 2026;
const commonTerms = ["dcln", "doxa", "conference", "legacy", "leadership", "network", "institute", "programme", "programmes", "registration", "register", "membership", "founder", "director", "mission", "vision", "awards", "award", "upcoming", "event", "events", "contact", "instagram", "payment", "admission", "scholarship", "vusi", "anniversary", "redeemer", "application", "eligibility"];

function editDistance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0]; row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const old = row[j]; row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1)); previous = old;
    }
  }
  return row[b.length];
}
function normalize(input: string) {
  return input.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim().split(" ").map(word => {
    if (word.length < 4 || commonTerms.includes(word)) return word;
    // Only repair a uniquely close domain-word typo. Do not guess names or ordinary words.
    const candidates = commonTerms.filter(term => {
      if (Math.abs(word.length - term.length) > 1) return false;
      if (editDistance(word, term) === 1) return true;
      return word.length === term.length && [...word].some((_, i) => i + 1 < word.length && word.slice(0, i) + word[i + 1] + word[i] + word.slice(i + 2) === term);
    });
    return candidates.length === 1 ? candidates[0] : word;
  }).join(" ");
}
const matches = (q: string, pattern: RegExp) => pattern.test(q);
const similarOffer = (q: string, offer: GuideOffer) => {
  const name = normalize(offer.title);
  return name.length > 3 && (` ${q} `.includes(` ${name} `) || (name.split(" ").length > 1 && name.split(" ").filter(x => x.length >= 4 && !["event", "conference", "programme", "dcln", "leadership", "institute", "annual"].includes(x)).some(x => q.split(" ").includes(x))));
};

export function guideAnswer(input: string, catalogue: GuideCatalogue | null, previous: GuideContext = {}): GuideReply {
  const q = normalize(input);
  const reply = (text: string, context: GuideContext = previous, links: ChatLink[] = [], suggestions: string[] = []): GuideReply => ({ text, context, links: [...new Map(links.map(link => [link.href, link])).values()], suggestions: suggestions.slice(0, 3) });
  const action = matches(q, /\b(register|registration|join|enrol|enroll|sign up|apply|application|attend|book|ticket|participate|get involved|become part|admission)\b/);
  const cost = matches(q, /\b(cost|costs|fee|fees|price|pay|payment|money|free|how much|charge|tuition|ticket price)\b/);
  const date = matches(q, /\b(when|date|time|schedule|day|how long|countdown|days left|how soon)\b/);
  const where = matches(q, /\b(where|venue|location|address|place|hosted)\b/);
  const next = matches(q, /\b(upcoming|coming up|next|future|open|soon|today|tomorrow|this year|next year|this month|next month)\b/);
  const past = matches(q, /\b(past|previous|last|archive|history|held|was|were|recap|happened|first physical|anniversary)\b/);
  const yearMatch = q.match(/\b(20\d{2})\b/);
  const explicitYear = yearMatch ? Number(yearMatch[1]) : undefined;
  const wantContact = matches(q, /\b(contact|phone|email|e mail|mail|instagram|linkedin|whatsapp|social media|call|reach|speak to|talk to|human|phone number|your number|dm)\b/);
  const wantFounder = matches(q, /\b(founder|director|founded|founding|adedokun|taiwo|owner|who started|who created|who runs|who leads|who is behind|set up by|who is in charge)\b/);
  const wantMission = matches(q, /\b(mission|purpose|aim|objective|objectives|goal|goals)\b/);
  const wantVision = matches(q, /\b(vision|aspiration)\b/);
  const wantAcronym = matches(q, /\b(stand for|stands for|full meaning|full name|what does dcln mean|acronym|abbreviation|what is the meaning)\b/);
  const wantSpeakers = matches(q, /\b(speakers|speaker|guests|guest|panelists|panellists|lineup|line up|who spoke|who attended|who is speaking|who are speaking)\b/);
  const isConference = matches(q, /\b(legacy|conference|conferences|vusi|awakening|myles|munroe|four walls|anniversary)\b/);
  const isInstitute = matches(q, /\b(institute|student portal|portal|school|course|courses|programme|programmes|program|programs|training|classes|class|learning pathway|admissions|admission|certificate|certificates|certification|scholarship|scholarships|graduate|enrolment|enrollment|learner|study)\b/);
  const isAwards = matches(q, /\b(award|awards|nomination|nominate|nominee|winner|winners|recognition|student society|student association|runsa|awardees)\b/);
  const isMembership = matches(q, /\b(member|members|membership|join the network|join dcln|get involved|become part|volunteer|volunteering|partner|partnership|sponsor|sponsorship|donate|donation)\b/);
  const isEvents = matches(q, /\b(event|events|gathering|gatherings|ticket|tickets|meeting|meetings|workshop|seminar)\b/);
  const isAbout = matches(q, /\b(dcln|doxa|network|organisation|organization|faith|christian|church|leadership|values|focus|what you do|what do you do|about you)\b/);
  const openEvents = (catalogue?.events || []).filter(event => isEventRegistrationActive(event.startDate));
  const programmeList = catalogue?.programmes || [];
  const explicitOffer = [...openEvents, ...programmeList].find(offer => similarOffer(q, offer));
  const registrationNote = catalogue?.registrationReady === false ? " Online submission is not enabled on this preview yet; contact DCLN to follow up." : "";
  const topic: GuideTopic | undefined = explicitOffer ? (openEvents.includes(explicitOffer) ? "event" : "institute") : isAwards ? "awards" : isConference || (isEdition(explicitYear) && !next && !/\b(institute|admission|course|portal)\b/.test(q)) ? "conference" : isInstitute ? "institute" : isMembership ? "membership" : isEvents ? "event" : wantFounder ? "founder" : isAbout ? "about" : undefined;
  // Keep topic and edition only for related follow-ups: a new explicit subject wins.
  const context = topic ? { topic, ...(topic === previous.topic && previous.year ? { year: previous.year } : {}) } : previous;
  const activeTopic = context.topic;
  const implicitEdition = !next && /\b(vusi|awakening)\b/.test(q) ? 2025 : !next && /\b(first physical|10th anniversary|ten years|10 years)\b/.test(q) ? 2024 : !next && /\b(fifth year|5th year|fifth anniversary|5th anniversary|four walls)\b/.test(q) ? 2026 : undefined;
  const contextYear = explicitYear ?? implicitEdition ?? ((activeTopic === "conference" || activeTopic === "event") && !next ? context.year : undefined);
  const followup = q.split(" ").length <= 9 && (action || cost || date || where || wantSpeakers || /^(and |what about|tell me more|more|why|how|is it|are they|can i|does it|do they|who)/.test(q));

  if (/^(hi|hello|hey|good morning|good afternoon|good evening|how far|how are you|sup|hi there)( there| dcln| guide)?$/.test(q)) return reply("Hello! Great to have you here. What would you like to know about DCLN? I can help with the network, Legacy Conference, awards, membership and the planned Institute.", previous, [], ["What does DCLN stand for?", "Who founded DCLN?", "Any upcoming events?"]);
  if (/^(thanks|thank you|thank you so much|thank u|thx|okay|ok|nice|great|cool|alright|awesome|that helps|bye|goodbye)( a lot)?$/.test(q)) return reply("You’re welcome! If you need anything else about DCLN, feel free to ask.", previous, [], ["How can I join?", "Tell me about Legacy Conference", "How can I contact DCLN?"]);
  if (/\b(are you (ai|human|a robot|a bot)|who are you|what can you (do|answer)|how do you work|chatbot|your name)\b/.test(q)) return reply("I’m Ask DCLN, a website guide that uses DCLN’s published information and keeps track of our conversation. I’m not a human or a generative AI service. I can help you find accurate details, but I’ll direct you to the team if I can’t confirm something.", previous, [contact], ["Who founded DCLN?", "What are DCLN’s initiatives?"]);
  if (/\b(registration failed|payment failed|did not receive|didnt receive|not received|unable to register|cant register|cannot register|registration error|payment error|refund|paid already|already paid|payment reference|confirmation email)\b/.test(q)) return reply("If a registration or payment did not complete, please contact DCLN with the event or programme name and any confirmation or payment reference by email. Don’t send payment-card details or passwords here. I can’t access personal registration records from this chat.", previous, [contact, { label: "Registration page", href: "/register" }]);
  if (wantContact) {
    if (/\b(whatsapp)\b/.test(q)) return reply("DCLN publishes two phone numbers: 0802 467 0669 and 0907 454 0659. I can’t confirm whether either is enabled for WhatsApp.", { topic: "contact" }, [call, { label: "Call second number", href: "tel:+2349074540659" }, contact]);
    if (/\b(linkedin)\b/.test(q)) return reply("The conference flyer names Doxa City Leadership Network on LinkedIn, but the website does not publish a verified profile link. You can reach the team on Instagram or by email instead.", { topic: "contact" }, [contact, { label: "Instagram", href: "https://www.instagram.com/dc_leadershipnetwork/" }]);
    return reply("Here’s how to reach DCLN:\nEmail: doxacityleadershipnetwork@gmail.com\nPhone: 0802 467 0669 or 0907 454 0659\nInstagram: @dc_leadershipnetwork", { topic: "contact" }, [contact, call, { label: "Call second number", href: "tel:+2349074540659" }, { label: "Instagram", href: "https://www.instagram.com/dc_leadershipnetwork/" }]);
  }
  if (/\b(privacy|personal data|data policy|personal information|delete my data|data protection|consent)\b/.test(q)) return reply("The draft privacy notice explains what registration details are collected and how DCLN intends to use them. The retention policy and privacy-request process are still being finalised. Chat questions stay in your browser; please don’t put private details in chat.", { topic: "privacy" }, [{ label: "Privacy notice", href: "/privacy" }, contact]);
  if (wantFounder && !wantSpeakers) return reply("DCLN’s Founder and Director is Adedokun Taiwo O. He also led the establishment of Legacy Conference, which began on 5 November 2022. The site does not yet publish a full founder biography or an exact founding date for DCLN itself.", { topic: "founder" }, [impact, contact], ["When did Legacy Conference start?", "What is DCLN’s vision?"]);
  if (wantAcronym) return reply("DCLN stands for Doxa City Leadership Network. Doxa reflects its identity, City points to communities, Leadership to character and responsibility, and Network to growing together.", { topic: "about" }, [about], ["What is the mission?", "Who founded DCLN?"]);

  if (activeTopic === "awards" && (topic || followup)) {
    const ctx = { topic: "awards" as const };
    if (/\b(winner|winners|awardees|recipient|recipients|won|last year)\b/.test(q)) return reply("The website does not yet list award winners or individual award editions. DCLN will add verified recipient details as they are confirmed.", ctx, [awards, contact]);
    if (/\b(nominate|nomination|nominee|apply|eligibility|eligible|criteria|register|registration)\b/.test(q) || date || where || cost) return reply("The awards run yearly in the student community, but the next nomination window, eligibility criteria, date, venue and any fees have not been confirmed on the website. Contact DCLN for the current arrangements.", ctx, [awards, contact]);
    return reply("DCLN Awards is an annual initiative recognising student-society excellence in conjunction with the Redeemer’s University Student Association. The published award flyer features three categories: Media Personnel, Innovation & Creativity, and Leadership Personality. Dates, nomination procedures and previous recipients are not yet published.", ctx, [awards], ["Who can be nominated?", "Who won the awards?"]);
  }

  if ((activeTopic === "conference" || activeTopic === "event" || (!topic && (explicitYear || implicitEdition))) && isEdition(contextYear) && !next && !explicitOffer) {
    const entry = entries[contextYear]; const ctx = { topic: "conference" as const, year: contextYear };
    const link = { label: `${contextYear} programme & flyer`, href: `/legacy-conference/${contextYear}` };
    if (wantSpeakers) return reply(`${entry.speakers} The flyer is available so you can check the full programme.`, ctx, [link], ["What was the theme?", "Where was it held?"]);
    if (cost) return reply(contextYear === 2025 ? "The 2025 Legacy Conference flyer states that registration was free. This event has ended." : `The ${contextYear} edition has ended. The website does not confirm its registration fee.`, ctx, [link]);
    if (action) return reply(`Legacy Conference ${contextYear} has already taken place, so registration for that edition is closed. You can follow DCLN for the next gathering.`, ctx, [link, gatherings, contact]);
    if (date || where) return reply(`Legacy Conference ${contextYear} (${entry.theme}) took place on ${entry.date} at ${entry.venue}.`, ctx, [link], ["Who spoke at it?", "What was the theme?"]);
    return reply(`Legacy Conference ${contextYear} — ${entry.theme}.\n${entry.details}\nHeld on ${entry.date} at ${entry.venue}.`, ctx, [link], ["Who spoke at it?", "Where was it held?", "When is the next conference?"]);
  }

  if ((isConference || activeTopic === "conference") && /\b(start|started|begin|began|launch|founded|established|2022|first edition|how old)\b/.test(q) && !next) return reply("Legacy Conference began on 5 November 2022 under DCLN Founder and Director, Adedokun Taiwo O. Its first physical gathering was in 2024, marking ten years since Dr Myles Munroe’s passing. The 2026 edition marked the conference’s fifth year anniversary.", { topic: "conference" }, [archive], ["Tell me about the 2024 edition", "What was VUSI?"]);
  if ((isConference || activeTopic === "conference") && /\b(how many|number of|how often|frequency)\b/.test(q)) return reply("Legacy Conference is held annually and began on 5 November 2022. The website currently has three physical editions in its archive: 2024, 2025 and 2026. The 2026 gathering marked the fifth year anniversary; the archive does not yet contain records of the earlier editions.", { topic: "conference" }, [archive], ["Tell me about 2024", "Tell me about 2025", "Tell me about 2026"]);
  if ((isConference || activeTopic === "conference") && past && !next && !explicitOffer && !/\b(myles|munroe)\b/.test(q)) return guideAnswer("Legacy Conference 2026", catalogue, { topic: "conference", year: 2026 });
  if (activeTopic === "event" && past && !next && !explicitOffer) return reply("You can explore DCLN’s past gatherings in the Legacy Conference archive. The 2024 edition was the first physical gathering, 2025 was VUSI: The Awakening, and 2026 was Leadership and Impact, marking the fifth year anniversary. The DCLN Awards initiative is also featured on the Impact page.", { topic: "conference" }, [archive, awards], ["Tell me about 2024", "Tell me about 2025", "Tell me about 2026"]);
  if (isConference && /\b(myles|munroe)\b/.test(q) && !next && !date && !cost && !action) return reply("Legacy Conference honours the life and legacy of the late Dr Myles Munroe. DCLN created the annual platform to encourage personal development, transformational leadership and networking. It is a DCLN initiative, not an event organised by Dr Munroe himself.", { topic: "conference" }, [archive]);

  if (activeTopic === "institute" && /\b(portal|log in|login|sign in|account|dashboard|credentials)\b/.test(q)) return reply("The DCLN Institute student portal is planned but not available for sign-in yet. It is intended to support applications, learning resources, assignments, progress, records, certificates and community support.", { topic: "institute" }, [{ label: "Student portal plan", href: "/institute#student-portal" }, register("institute")]);
  const isLiveEvent = activeTopic === "event" || (activeTopic === "conference" && (next || action || cost || date || where || wantSpeakers || explicitOffer)) || (!topic && !activeTopic && next);
  const isLiveProgramme = activeTopic === "institute" && (action || next || cost || date || where || /\b(programme|programmes|program|programs|course|courses|class|classes)\b/.test(q) || explicitOffer);
  if ((isLiveEvent || isLiveProgramme) && (topic || followup || next)) {
    const programme = isLiveProgramme && !isLiveEvent;
    const type = programme ? "institute" : "event";
    const ctx: GuideContext = { topic: programme ? "institute" : activeTopic === "conference" ? "conference" : "event" };
    const status = programme ? catalogue?.programmeStatus : catalogue?.eventStatus;
    let offers = programme ? programmeList : openEvents;
    if (activeTopic === "conference") offers = offers.filter(offer => /legacy|conference/i.test(offer.title));
    const currentYear = Number(eventDateKey(new Date().toISOString())?.slice(0, 4));
    const requestedYear = explicitYear ?? (/\bnext year\b/.test(q) ? currentYear + 1 : /\bthis year\b/.test(q) ? currentYear : undefined);
    if (requestedYear) offers = offers.filter(offer => eventDateKey(offer.startDate)?.startsWith(String(requestedYear)));
    if (/\btoday\b/.test(q) && !programme) offers = offers.filter(offer => eventDayDifference(offer.startDate) === 0);
    if (/\btomorrow\b/.test(q) && !programme) offers = offers.filter(offer => eventDayDifference(offer.startDate) === 1);
    const selected = explicitOffer && offers.includes(explicitOffer) ? explicitOffer : !next && !topic && previous.offerSlug ? offers.find(offer => offer.slug === previous.offerSlug) : offers.length === 1 ? offers[0] : undefined;
    if (selected) {
      ctx.offerSlug = selected.slug;
      const price = Number.isFinite(selected.feeNaira) ? selected.feeNaira > 0 ? `${selected.currency || "NGN"} ${selected.feeNaira.toLocaleString("en-NG")}` : "Free registration" : "Fee not confirmed";
      const description = `${selected.title}\n${formatEventDate(selected.startDate)}${selected.venue ? ` · ${selected.venue}` : " · Venue not confirmed"}\n${price}${selected.summary ? `\n${selected.summary}` : ""}`;
      return reply(`${description}${action ? `\nUse the registration page to select this ${programme ? "programme" : "event"}.${registrationNote}` : ""}`, ctx, [register(type, selected.slug), contact], ["How can I register?", "How much does it cost?"]);
    }
    if (offers.length > 0) return reply(`Here are the currently published ${programme ? "programmes" : "events"} open for registration:\n${offers.slice(0, 5).map(offer => `• ${offer.title} — ${formatEventDate(offer.startDate)}${offer.venue ? `, ${offer.venue}` : ""}${Number.isFinite(offer.feeNaira) ? offer.feeNaira > 0 ? ` · ${offer.currency || "NGN"} ${offer.feeNaira.toLocaleString("en-NG")}` : " · Free" : ""}`).join("\n")}\n${offers.length > 5 ? "More options are listed on the registration page. " : ""}Which one would you like details about?${registrationNote}`, ctx, [...offers.slice(0, 5).map(offer => ({ label: offer.title, href: register(type, offer.slug).href })), programme ? institute : gatherings]);
    const reason = !catalogue || status === "unavailable" ? "I couldn’t check the live listings just now, so I can’t confirm availability." : status === "unconfigured" ? "The live listings have not been connected to the website yet, so I can’t confirm availability." : `There are no ${activeTopic === "conference" ? "Legacy Conference editions" : programme ? "Institute programmes" : "events"} currently listed as open for registration${requestedYear ? ` for ${requestedYear}` : ""}.`;
    const info = activeTopic === "conference" ? "The 2026 Legacy Conference has concluded; the next edition’s date and venue will be announced when confirmed." : programme ? "The Institute is still in development, and official admissions, fees and course details have not been announced." : "Check the gatherings page or contact DCLN for future announcements.";
    return reply(`${reason} ${info}${registrationNote}`, ctx, [programme ? institute : gatherings, register(type), contact], programme ? ["Is the student portal open?", "How can I contact DCLN?"] : ["Tell me about the 2026 conference", "What is Legacy Conference?"]);
  }

  if (activeTopic === "conference" && (topic || followup)) return reply("Legacy Conference is DCLN’s annual leadership platform, honouring Dr Myles Munroe and encouraging personal development, transformational leadership and meaningful connection. It began on 5 November 2022. The first physical edition was in 2024; 2025 was VUSI: The Awakening, and 2026 marked the fifth year anniversary with Leadership and Impact.", { topic: "conference" }, [archive], ["When is the next conference?", "Tell me about the 2025 edition", "Who spoke in 2026?"]);

  if (activeTopic === "institute" && (topic || followup)) {
    const ctx = { topic: "institute" as const };
    if (/\b(portal|log in|login|sign in|account|dashboard|credentials)\b/.test(q)) return reply("The DCLN Institute student portal is planned but not available to sign in yet. It is intended to support applications, learning resources, assignments, progress, records, certificates and community support.", ctx, [{ label: "Student portal plan", href: "/institute#student-portal" }, register("institute")]);
    if (/\b(eligibility|eligible|requirements|qualification|age|scholarship|certificate|certification|degree|accreditation|duration)\b/.test(q)) return reply("Official Institute entry requirements, programme duration, qualifications, certification and scholarships are still being prepared. I can’t confirm admission criteria or qualifications yet.", ctx, [institute, contact]);
    return reply("The DCLN Institute is being developed as a new leadership learning platform, rooted in faith, character, insight, service and practical leadership. Its official name, programmes and launch date are not confirmed yet. You can explore the Institute plans and express your interest.", ctx, [institute, register("institute"), contact], ["How do I apply?", "What courses will it offer?", "Is the student portal open?"]);
  }
  if ((activeTopic === "membership" && (topic || followup)) || (action && !topic && !previous.topic) || (activeTopic === "about" && action)) {
    const ctx = { topic: "membership" as const };
    if (/\b(volunteer|volunteering|partner|partnership|sponsor|sponsorship|donate|donation)\b/.test(q)) return reply("If you’d like to volunteer, partner, sponsor or support DCLN, contact the team directly with a brief description of how you’d like to contribute. No separate volunteer or partnership application is published yet.", ctx, [contact, call]);
    if (/\b(eligible|eligibility|requirements|who can join|who can become|minimum age|qualification)\b/.test(q)) return reply("The website does not list formal membership eligibility requirements yet. The website provides a membership-interest form for enquiries about joining, and DCLN can confirm the next steps." + registrationNote, ctx, [register(), contact]);
    if (cost) return reply("The site does not publish a membership fee. It provides a membership-interest form, which is not the same as a confirmed membership application or payment. Contact DCLN for details.", ctx, [register(), contact]);
    return reply(`You can express interest in joining DCLN by opening the registration page, selecting DCLN membership, filling in your contact details and providing consent. The DCLN team can follow up on next steps.${registrationNote}`, ctx, [register(), contact], ["Does membership cost anything?", "How can I volunteer?"]);
  }
  if (/\b(payment|paid|paystack|refund|receipt|transfer|transaction|confirmation|confirm registration|registration failed)\b/.test(q) && !topic) return reply("Where a programme has a confirmed fee, the registration form displays it and can redirect you to Paystack when online payments are enabled. If you have already paid or had an error, contact DCLN with your payment reference through email (not in this chat). Never share card details or passwords here.", previous, [contact, { label: "Registration page", href: "/register" }]);
  if (where && (isAbout || activeTopic === "about" || !activeTopic)) return reply("DCLN’s published Legacy Conference flyers list Redeemer’s University as the event venue. The website has not confirmed a permanent DCLN office address. Contact the team for the exact location you need.", { topic: "about" }, [contact, archive]);
  if (/\b(when (was|did) dcln|how old is dcln|dcln founded|dcln start|dcln begin)\b/.test(q)) return reply("The site identifies Adedokun Taiwo O. as DCLN’s Founder and Director, but does not confirm the network’s founding date. Legacy Conference began on 5 November 2022.", { topic: "about" }, [impact, contact]);
  if (wantMission || wantVision) return reply(wantMission && wantVision ? `Vision: ${vision}\n\nMission: ${mission}` : wantMission ? `DCLN’s mission: ${mission}` : `DCLN’s vision: ${vision}`, { topic: "about" }, [about], [wantMission && !wantVision ? "What is the vision?" : "What is the mission?", "What initiatives does DCLN run?"]);
  if (/\b(christian|church|religious|faith based|kingdom|religion|belief)\b/.test(q)) return reply("DCLN is a faith-centred leadership network. Its mission emphasises Kingdom principles, character, values and the development of men and women who can make a positive difference. The site does not describe DCLN as a church.", { topic: "about" }, [about, { label: "Our focus", href: "/#focus" }]);
  if (/\b(initiative|initiatives|activities|what do(es)? (dcln|you) do|impact|projects|focus|values|what is offered|what do(es)? (dcln|you) offer)\b/.test(q)) return reply("DCLN focuses on faith and character, leadership and growth, and work and contribution. Its established initiatives include Legacy Conference and DCLN Awards. A leadership development Institute is also being planned.", { topic: "about" }, [impact, institute, { label: "Our focus", href: "/#focus" }], ["Tell me about DCLN Awards", "Tell me about Legacy Conference", "What is the Institute?"]);
  if (isAbout && /\b(what|who|about|explain|describe|meaning|purpose|tell me|dcln|doxa)\b/.test(q) && !date && !cost && !action && !wantSpeakers) return reply("Doxa City Leadership Network (DCLN) is a faith-centred community for people growing in character, leadership and the capacity to make a meaningful difference. It brings people together through leadership initiatives such as Legacy Conference and annual DCLN Awards, and is developing an Institute.", { topic: "about" }, [about, impact, institute], ["What is DCLN’s mission?", "Who founded DCLN?", "How can I join DCLN?"]);
  if ((cost || date || where || action || wantSpeakers) && !topic) return reply("Which one do you mean — membership, Legacy Conference, DCLN Awards or the Institute? Tell me which, and I can give you the specific details we have.", previous, [], ["Next Legacy Conference", "Institute admissions", "DCLN membership"]);
  return reply("I’m not sure what you mean, and I don’t want to give you an incorrect answer. Could you rephrase it, or choose one of the topics below? If it’s specific to your situation, the DCLN team can help directly.", previous, [contact], ["What is DCLN?", "Any upcoming events?", "How do I join DCLN?"]);
}
