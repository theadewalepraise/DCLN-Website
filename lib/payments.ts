import { sendConfirmationEmail, supabaseRest } from "@/lib/supabase-rest";

type PaystackReference = { reference?: string; amount?: number; currency?: string; status?: string };
type StoredRegistration = { id: string; email: string; full_name: string; target_title: string; amount_kobo: number; currency: string; status: string };

export async function confirmPaidRegistration(data: PaystackReference) {
  const reference = data.reference;
  if (!reference || data.status !== "success" || !Number.isInteger(data.amount) || !data.currency) return false;
  const found = await supabaseRest(`registrations?select=id,email,full_name,target_title,amount_kobo,currency,status&paystack_reference=eq.${encodeURIComponent(reference)}&limit=1`);
  if (!found.ok) throw new Error("REGISTRATION_LOOKUP_FAILED");
  const [registration] = (await found.json()) as StoredRegistration[];
  if (!registration || registration.amount_kobo !== data.amount || registration.currency !== data.currency) return false;
  if (registration.status === "confirmed") return true;

  const updated = await supabaseRest(`registrations?id=eq.${encodeURIComponent(registration.id)}&status=in.(pending_payment,created)`, {
    method: "PATCH",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({ status: "confirmed", paid_at: new Date().toISOString() }),
  });
  if (!updated.ok) throw new Error("REGISTRATION_UPDATE_FAILED");
  const rows = (await updated.json()) as StoredRegistration[];
  if (rows.length) {
    await sendConfirmationEmail(
      registration.email,
      "Your DCLN payment is confirmed",
      `Hello ${registration.full_name},\n\nYour payment for ${registration.target_title} was confirmed. The DCLN team will share any further details by email.\n\nDoxa City Leadership Network`,
    );
    if (process.env.DCLN_NOTIFY_EMAIL) {
      await sendConfirmationEmail(process.env.DCLN_NOTIFY_EMAIL, "Paid DCLN registration confirmed", `${registration.full_name} (${registration.email}) completed payment for ${registration.target_title}. Reference: ${reference}.`);
    }
  }
  return true;
}

export async function verifyPaystackSignature(rawBody: string, signature: string) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret || !/^[a-f\d]{128}$/i.test(signature)) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-512" }, false, ["verify"]);
  const supplied = Uint8Array.from(signature.match(/.{2}/g) || [], (part) => Number.parseInt(part, 16));
  return crypto.subtle.verify("HMAC", key, supplied, new TextEncoder().encode(rawBody));
}
