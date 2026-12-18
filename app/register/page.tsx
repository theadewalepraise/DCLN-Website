import Link from "next/link";
import RegistrationForm from "./registration-form";
import DclnLogo from "@/app/components/dcln-logo";
import FooterContacts from "@/app/components/footer-contacts";

type Search = Promise<{ type?: string; target?: string }>;

export default async function RegisterPage({ searchParams }: { searchParams: Search }) {
  const params = await searchParams;
  const initialType = params.type === "event" || params.type === "institute" ? params.type : "membership";
  return (
    <div className="register-page" id="top">
      <header className="site-header"><a className="brand" href="/" aria-label="Doxa City Leadership Network home"><DclnLogo tone="white" /></a><a className="header-action" href="/">Back to DCLN <span aria-hidden="true">↗</span></a></header>
      <main className="register-main"><p className="eyebrow"><span></span> CONNECT WITH DCLN</p><h1>Take your<br /><em>next step.</em></h1><p className="register-intro">Register your interest in DCLN membership, upcoming gatherings or the planned institute. If an event or programme is open, you can register and complete any required payment here.</p><RegistrationForm initialType={initialType} initialTarget={params.target || ""} /><p className="register-footer">Your information is used to respond to your registration. <Link href="/privacy">Read the draft privacy notice</Link>.</p></main>
      <footer className="site-footer"><div className="footer-main"><a className="brand" href="/" aria-label="Doxa City Leadership Network home"><DclnLogo tone="white" /></a><p>Faithful leadership.<br />Everyday impact.</p><a className="back-top" href="/">Back to home ↑</a></div><FooterContacts /><div className="footer-bottom"><span>© {new Date().getFullYear()} Doxa City Leadership Network</span><Link href="/privacy">Privacy notice · draft</Link></div></footer>
    </div>
  );
}
