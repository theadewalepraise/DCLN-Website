import { NextResponse } from "next/server";
import { confirmPaidRegistration, verifyPaystackSignature } from "@/lib/payments";

export const runtime = "edge";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-paystack-signature") || "";
  if (!(await verifyPaystackSignature(rawBody, signature))) return NextResponse.json({ error: "Invalid signature." }, { status: 401 });

  try {
    const event = JSON.parse(rawBody) as { event?: string; data?: { reference?: string; amount?: number; currency?: string; status?: string } };
    if (event.event === "charge.success" && event.data) await confirmPaidRegistration(event.data);
    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Webhook processing failed." }, { status: 500 });
  }
}
