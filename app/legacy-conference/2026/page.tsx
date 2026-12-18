import Link from "next/link";
import DclnLogo from "@/app/components/dcln-logo";
import FooterContacts from "@/app/components/footer-contacts";

export const metadata = {
  title: "Legacy Conference 2026 | Doxa City Leadership Network",
  description: "The 2026 Legacy Conference 5th year anniversary programme: Leadership and Impact, Within and Beyond the Four Walls.",
};

export default function LegacyConferenceArchivePage() {
  return (
    <main className="conference-archive-page" id="top">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Doxa City Leadership Network home"><DclnLogo tone="white" /></a>
        <a className="header-action" href="/#conference">Back to DCLN <span aria-hidden="true">↗</span></a>
      </header>
      <section className="archive-main">
        <div className="archive-intro">
          <a className="quiet-link" href="/#conference">← Legacy Conference</a>
          <p className="eyebrow"><span></span> PAST PROGRAMME · 2026</p>
          <h1>Leadership and Impact:<br /><em>Within and Beyond the Four Walls</em></h1>
          <p className="large-copy">The 2026 edition marked Legacy Conference’s 5th year anniversary. Under the theme “Leadership and Impact: Within and Beyond the Four Walls,” it celebrated the life and legacy of Dr Myles Munroe and explored leadership’s influence across spheres of life.</p>
          <div className="conference-meta"><span>14 November 2026</span><span>Redeemer’s University</span></div>
        </div>
        <figure className="archive-poster">
          <img src="/legacy-conference-2026-program.png" alt="Full programme flyer for DCLN Legacy Conference 2026" />
          <figcaption>2026 programme flyer · archived for reference</figcaption>
        </figure>
        <div className="archive-outro"><img src="/legacy-conference-logo.png" alt="Legacy Conference" /><p>The Legacy Conference is a recurring yearly gathering of Doxa City Leadership Network. Information about the next conference will be shared when confirmed.</p><Link className="button" href="/register?type=event">Stay connected with DCLN <span aria-hidden="true">↗</span></Link></div>
      </section>
      <footer className="site-footer"><div className="footer-main"><a className="brand" href="/" aria-label="Doxa City Leadership Network home"><DclnLogo tone="white" /></a><p>Faithful leadership.<br />Everyday impact.</p><a className="back-top" href="/impact#top">Past events &amp; impact ↑</a></div><FooterContacts /><div className="footer-bottom"><span>© {new Date().getFullYear()} Doxa City Leadership Network</span><a href="/">Back to home</a><a href="/privacy">Privacy notice · draft</a></div></footer>
    </main>
  );
}
