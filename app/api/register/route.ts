import { NextResponse } from "next/server";
import { z } from "zod";
import { getOffer } from "@/lib/cms";
import { sendConfirmationEmail, supabaseRest } from "@/lib/supabase-rest";

export const runtime = "edge";

const registrationSchema = z.object({
  idempotencyKey: z.string().uuid(),
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(30),
  registrationType: z.enum(["membership", "event", "institute"]),
  targetSlug: z.string().trim().max(120).optional().default(""),
  organisation: z.string().trim().max(140).optional().default(""),
  note: z.string().trim().max(800).optional().default(""),
  consent: z.literal(true),
});

type RegistrationRow = { id: string; status: string; payment_url?: string | null };

export async function POST(request: Request) {
  const parsed = registrationSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Check the form fields and consent before continuing." }, { status: 400 });
  const data = parsed.data;
  const offer = data.registrationType === "membership" || !data.targetSlug ? null : await getOffer(data.registrationType === "event" ? "event" : "institute", data.targetSlug);
  if (data.registrationType !== "membership" && data.targetSlug && !offer) {
    return NextResponse.json({ error: "That registration is not currently open. Please select an available option." }, { status: 422 });
  }

  const feeNaira = offer?.feeNaira || 0;
  const amountKobo = Math.round(feeNaira * 100);
  if (!Number.isFinite(amountKobo) || amountKobo < 0) return NextResponse.json({ error: "The registration fee is not configured correctly." }, { status: 422 });
  const requiresPayment = amountKobo > 0;
  if (requiresPayment && !process.env.PAYSTACK_SECRET_KEY) return NextResponse.json({ error: "Online payment is not ready yet. Please try again later." }, { status: 503 });

  try {
    const insert = await supabaseRest("registrations?on_conflict=idempotency_key", {
      method: "POST",
      headers: { Prefer: "resolution=ignore-duplicates,return=representation" },
      body: JSON.stringify({
        idempotency_key: data.idempotencyKey,
        full_name: data.fullName,
        email: data.email.toLowerCase(),
        phone: data.phone,
        organisation: data.organisation || null,
        registration_type: data.registrationType,
        target_slug: offer?.slug || null,
        target_title: offer?.title || (data.registrationType === "membership" ? "DCLN Membership" : data.registrationType === "event" ? "DCLN Events Updates" : "DCLN Institute Interest"),
        message: data.note || null,
        amount_kobo: amountKobo,
        currency: offer?.currency || "NGN",
        status: requiresPayment ? "created" : "confirmed",
        consent_at: new Date().toISOString(),
      }),
    });
    if (!insert.ok) throw new Error("REGISTRATION_SAVE_FAILED");
    let rows = (await insert.json()) as RegistrationRow[];
    let existingRequest = false;
    if (!rows.length) {
      existingRequest = true;
      const existing = await supabaseRest(`registrations?select=id,status,payment_url&idempotency_key=eq.${encodeURIComponent(data.idempotencyKey)}&limit=1`);
      if (!existing.ok) throw new Error("REGISTRATION_LOOKUP_FAILED");
      rows = (await existing.json()) as RegistrationRow[];
    }
    const registration = rows[0];
    if (!registration) throw new Error("REGISTRATION_SAVE_FAILED");

    if (existingRequest && registration.status === "confirmed") return NextResponse.json({ success: true, message: "Your registration has already been received." });

    if (requiresPayment) {
      if (registration.payment_url) return NextResponse.json({ checkoutUrl: registration.payment_url, paymentRequired: true });
      const reference = `DCLN-${data.idempotencyKey.replaceAll("-", "")}-${crypto.randomUUID().replaceAll("-", "")}`;
      const siteUrl = process.env.DCLN_SITE_URL?.replace(/\/$/, "");
      if (!siteUrl) return NextResponse.json({ error: "The payment return address is not configured yet." }, { status: 503 });
      const paymentResponse = await fetch("https://api.paystack.co/transaction/initialize", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email.toLowerCase(), amount: amountKobo, currency: offer?.currency || "NGN", reference,
          callback_url: `${siteUrl}/payment/callback`,
          metadata: { registration_id: registration.id, registration_type: data.registrationType, target_slug: offer?.slug || "" },
        }),
      });
      const payment = (await paymentResponse.json().catch(() => null)) as { status?: boolean; data?: { authorization_url?: string } } | null;
      const checkoutUrl = payment?.data?.authorization_url;
      if (!paymentResponse.ok || !payment?.status || !checkoutUrl) {
        await supabaseRest(`registrations?id=eq.${encodeURIComponent(registration.id)}`, { method: "PATCH", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ status: "payment_failed" }) });
        return NextResponse.json({ error: "We could not start the payment. Please try again." }, { status: 502 });
      }
      const savePayment = await supabaseRest(`registrations?id=eq.${encodeURIComponent(registration.id)}`, {
        method: "PATCH", headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ status: "pending_payment", paystack_reference: reference, payment_url: checkoutUrl }),
      });
      if (!savePayment.ok) return NextResponse.json({ error: "Your payment session was created but could not be attached to the registration. Contact DCLN before trying again." }, { status: 502 });
      return NextResponse.json({ checkoutUrl, paymentRequired: true });
    }

    const emailSent = await sendConfirmationEmail(data.email.toLowerCase(), "We received your DCLN registration", `Hello ${data.fullName},\n\nWe have received your ${data.registrationType === "membership" ? "membership interest" : "registration"} for ${offer?.title || "Doxa City Leadership Network"}. The DCLN team will follow up with next steps.\n\nDoxa City Leadership Network`);
    if (process.env.DCLN_NOTIFY_EMAIL) {
      await sendConfirmationEmail(process.env.DCLN_NOTIFY_EMAIL, "New DCLN registration", `${data.fullName} (${data.email}, ${data.phone}) submitted ${data.registrationType} interest for ${offer?.title || data.targetSlug || "DCLN"}. Organisation: ${data.organisation || "not provided"}. Note: ${data.note || "none"}.`);
    }
    return NextResponse.json({ success: true, emailSent, message: "Your registration has been received." });
  } catch (error) {
    const code = error instanceof Error ? error.message : "REGISTRATION_FAILED";
    const unavailable = code === "REGISTRATION_SERVICE_NOT_CONFIGURED";
    return NextResponse.json({ error: unavailable ? "Registration is not open online yet. Please contact DCLN for assistance." : "We could not save your registration just now. Please try again later." }, { status: unavailable ? 503 : 500 });
  }
}
