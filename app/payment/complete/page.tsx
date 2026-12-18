import Link from "next/link";
import FooterContacts from "@/app/components/footer-contacts";

type Search = Promise<{ status?: string }>;

export default async function PaymentComplete({ searchParams }: { searchParams: Search }) {
  const { status } = await searchParams;
  const confirmed = status === "success";
  return <div className="register-page" id="top"><header className="site-header"><a className="brand" href="/" aria-label="Doxa City Leadership Network home"><span className="brand-mark">D</span><span className="brand-name">DOXA CITY <small>LEADERSHIP NETWORK</small></span></a></header><main className="register-main"><p className="eyebrow"><span></span> PAYMENT UPDATE</p><h1>{confirmed ? <>You’re all<br /><em>set.</em></> : <>We’re checking<br /><em>your payment.</em></>}</h1><p className="register-intro">{confirmed ? "Your payment was confirmed. A confirmation email will be sent to the address used at registration." : "Paystack is still confirming this transaction. Please allow a little time for the confirmation email. If it does not arrive, contact DCLN with your payment reference."}</p><p style={{ marginTop: 28 }}><a className="button button-gold" href="/">Return to DCLN <span aria-hidden="true">↗</span></a></p></main><footer className="site-footer"><FooterContacts /><div className="footer-bottom"><span>© {new Date().getFullYear()} Doxa City Leadership Network</span><Link href="/register">Register</Link><Link href="/privacy">Privacy notice · draft</Link></div></footer></div>;
}
