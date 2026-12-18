"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Offer = { _id: string; title: string; slug: string; feeNaira: number; currency: string; startDate?: string; venue?: string };
type Opportunities = { events: Offer[]; programmes: Offer[] };
type RegistrationType = "membership" | "event" | "institute";

export default function RegistrationForm({ initialType, initialTarget }: { initialType: RegistrationType; initialTarget: string }) {
  const [type, setType] = useState<RegistrationType>(initialType);
  const [opportunities, setOpportunities] = useState<Opportunities>({ events: [], programmes: [] });
  const [target, setTarget] = useState(initialTarget);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [requestKey, setRequestKey] = useState("");

  useEffect(() => {
    setRequestKey(crypto.randomUUID());
  }, []);

  useEffect(() => {
    let active = true;
    const refreshOpportunities = async () => {
      try {
        const response = await fetch("/api/opportunities", { cache: "no-store" });
        if (!response.ok) return;
        const data = (await response.json()) as Opportunities;
        if (!active) return;
        setOpportunities(data);
        const available = type === "event" ? data.events : type === "institute" ? data.programmes : [];
        setTarget((current) => available.some((offer) => offer.slug === current) ? current : "");
      } catch {
        // Keep the last successfully loaded list if the network is temporarily unavailable.
      }
    };
    void refreshOpportunities();
    const refreshInterval = window.setInterval(refreshOpportunities, 60_000);
    return () => {
      active = false;
      window.clearInterval(refreshInterval);
    };
  }, [type]);

  const options = useMemo(() => type === "event" ? opportunities.events : type === "institute" ? opportunities.programmes : [], [type, opportunities]);
  const selected = options.find((offer) => offer.slug === target);
  const interestOnlyLabel = type === "membership" ? "DCLN membership interest" : type === "event" ? "Upcoming event updates" : "Institute updates and interest";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!requestKey) return;
    const formElement = event.currentTarget;
    setBusy(true);
    setMessage("");
    const form = new FormData(formElement);
    const payload = {
      idempotencyKey: requestKey,
      fullName: String(form.get("fullName") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      organisation: String(form.get("organisation") || ""),
      registrationType: type,
      targetSlug: target,
      note: String(form.get("note") || ""),
      consent: form.get("consent") === "on",
    };
    try {
      const response = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = (await response.json()) as { error?: string; checkoutUrl?: string; message?: string };
      if (!response.ok) throw new Error(data.error || "We could not process your registration.");
      if (data.checkoutUrl) { window.location.assign(data.checkoutUrl); return; }
      setMessage(data.message || "Your registration has been received.");
      setRequestKey(crypto.randomUUID());
      formElement.reset();
      setType("membership");
      setTarget("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "We could not process your registration.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="register-card" onSubmit={submit}>
      <div className="register-grid">
        <div className="form-field full"><label htmlFor="registrationType">What would you like to connect about?</label><select id="registrationType" value={type} onChange={(event) => { setType(event.target.value as RegistrationType); setTarget(""); }}><option value="membership">DCLN membership</option><option value="event">Gatherings and events</option><option value="institute">The planned institute</option></select></div>
        {type !== "membership" && <div className="form-field full"><label htmlFor="target">Choose an open {type === "event" ? "event" : "programme"} <span className="optional">(optional)</span></label><select id="target" value={target} onChange={(event) => setTarget(event.target.value)}><option value="">{interestOnlyLabel}</option>{options.map((offer) => <option value={offer.slug} key={offer._id}>{offer.title}{offer.feeNaira > 0 ? ` · ${offer.currency || "NGN"} ${offer.feeNaira.toLocaleString("en-NG")}` : " · Free"}</option>)}</select>{options.length === 0 && <span className="form-note">No {type === "event" ? "events" : "institute programmes"} are open for registration yet. You can register interest and receive updates.</span>}</div>}
        <div className="form-field"><label htmlFor="fullName">Full name</label><input id="fullName" name="fullName" autoComplete="name" required minLength={2} maxLength={120} /></div>
        <div className="form-field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
        <div className="form-field"><label htmlFor="phone">Phone number</label><input id="phone" name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={30} /></div>
        <div className="form-field"><label htmlFor="organisation">Organisation <span className="optional">(optional)</span></label><input id="organisation" name="organisation" autoComplete="organization" maxLength={140} /></div>
        {selected && <div className="offer-summary full"><strong>{selected.title}</strong><span>{selected.startDate ? new Date(selected.startDate).toLocaleDateString("en-NG", { dateStyle: "long", timeZone: "Africa/Lagos" }) : "Date to be confirmed"}{selected.venue ? ` · ${selected.venue}` : ""}</span><b>{selected.feeNaira > 0 ? `${selected.currency || "NGN"} ${selected.feeNaira.toLocaleString("en-NG")}` : "Free registration"}</b></div>}
        <div className="form-field full"><label htmlFor="note">Anything you would like us to know? <span className="optional">(optional)</span></label><textarea id="note" name="note" maxLength={800} /></div>
        <label className="consent-row full"><input type="checkbox" name="consent" required /><span>I agree that DCLN may use these details to respond to this request and send relevant registration information. I have read the <a href="/privacy">draft privacy notice</a>.</span></label>
        <div className="form-field full"><p className="form-state" role="status" aria-live="polite">{message}</p><button className="button button-gold form-submit" type="submit" disabled={busy}>{busy ? "Sending…" : selected?.feeNaira ? "Continue to secure payment" : "Submit registration"}<span aria-hidden="true">↗</span></button></div>
      </div>
    </form>
  );
}
