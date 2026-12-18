import Link from "next/link";
import DclnLogo from "@/app/components/dcln-logo";
import FooterContacts from "@/app/components/footer-contacts";

export const metadata = {
  title: "Legacy Conference 2025 | Doxa City Leadership Network",
  description: "The archived programme and promotional artwork for Legacy Conference 2025: VUSI — The Awakening.",
};

export default function LegacyConference2025Page() {
  return (
    <main className="conference-archive-page" id="top">
      <header className="site-header"><a className="brand" href="/" aria-label="Doxa City Leadership Network home"><DclnLogo tone="white" /></a><a className="header-action" href="/impact">Past events &amp; impact <span aria-hidden="true">↗</span></a></header>
      <section className="archive-main">
        <div className="archive-intro"><a className="quiet-link" href="/impact">← Past events &amp; impact</a><p className="eyebrow"><span></span> PAST PROGRAMME · 2025</p><h1>VUSI:<br /><em>The Awakening</em></h1><p className="large-copy">The 2025 Legacy Conference, themed “VUSI: The Awakening,” continued the yearly platform’s celebration of Dr Myles Munroe’s life and legacy through leadership and impact.</p><div className="conference-meta"><span>8 November 2025 · 10:00 AM</span><span>Seap Holdings Hall · Redeemer’s University</span></div></div>
        <figure className="archive-poster"><img src="/legacy-conference-2025-vusi.jpg" alt="Legacy Conference 2025 event flyer for VUSI: The Awakening" /><figcaption>Legacy Conference 2025 · VUSI: The Awakening</figcaption></figure>
        <figure className="archive-poster archive-poster-secondary"><img src="/legacy-conference-2025-poster.jpg" alt="Alternate promotional artwork for Legacy Conference 2025" /><figcaption>Additional 2025 conference artwork</figcaption></figure>
        <div className="archive-outro"><img src="/legacy-conference-logo.png" alt="Legacy Conference" /><p>The Legacy Conference began in 2022 and is a recurring yearly DCLN gathering. Details for the next edition will be announced when confirmed.</p><Link className="button" href="/impact">Explore past events <span aria-hidden="true">↗</span></Link></div>
      </section>
      <footer className="site-footer"><div className="footer-main"><a className="brand" href="/" aria-label="Doxa City Leadership Network home"><DclnLogo tone="white" /></a><p>Faithful leadership.<br />Everyday impact.</p><a className="back-top" href="#top">Back to top ↑</a></div><FooterContacts /><div className="footer-bottom"><span>© {new Date().getFullYear()} Doxa City Leadership Network</span><span>LEAD WITH PURPOSE.</span><a href="/privacy">Privacy notice · draft</a></div></footer>
    </main>
  );
}
