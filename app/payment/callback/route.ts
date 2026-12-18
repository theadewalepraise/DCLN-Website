import { NextResponse } from "next/server";
import { confirmPaidRegistration } from "@/lib/payments";

export const runtime = "edge";

export async function GET(request: Request) {
  const currentUrl = new URL(request.url);
  const siteUrl = process.env.DCLN_SITE_URL?.replace(/\/$/, "") || currentUrl.origin;
  const reference = currentUrl.searchParams.get("reference") || "";
  if (!reference.startsWith("DCLN-") || !process.env.PAYSTACK_SECRET_KEY) {
    return NextResponse.redirect(`${siteUrl}/payment/complete?status=pending`);
  }
  try {
    const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` }, cache: "no-store",
    });
    const result = (await response.json()) as { status?: boolean; data?: { reference?: string; status?: string; amount?: number; currency?: string } };
    const confirmed = response.ok && result.status && result.data?.reference === reference
      ? await confirmPaidRegistration(result.data)
      : false;
    return NextResponse.redirect(`${siteUrl}/payment/complete?status=${confirmed ? "success" : "pending"}`);
  } catch {
    return NextResponse.redirect(`${siteUrl}/payment/complete?status=pending`);
  }
}
