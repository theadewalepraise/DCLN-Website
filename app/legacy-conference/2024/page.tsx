import Link from "next/link";
import DclnLogo from "@/app/components/dcln-logo";
import FooterContacts from "@/app/components/footer-contacts";

export const metadata = {
  title: "Legacy Conference 2024 | Doxa City Leadership Network",
  description: "The archive of DCLN's first physical Legacy Conference gathering in 2024, marking ten years since Dr Myles Munroe's passing.",
};

export default function LegacyConference2024Page() {
  return (
    <main className="conference-archive-page" id="top">
      <header className="site-header"><a className="brand" href="/" aria-label="Doxa City Leadership Network home"><DclnLogo tone="white" /></a><a className="header-action" href="/impact">Past events &amp; impact <span aria-hidden="true">↗</span></a></header>
      <section className="archive-main">
        <div className="archive-intro"><a className="quiet-link" href="/impact">← Past events &amp; impact</a><p className="eyebrow"><span></span> PAST PROGRAMME · 2024</p><h1>Legacy Conference:<br /><em>10th Anniversary</em></h1><p className="large-copy">DCLN’s first physical Legacy Conference gathering marked ten years since the passing of Dr Myles Munroe, celebrating his life and legacy.</p><div className="conference-meta"><span>16 November 2024 · 9:00 AM</span><span>Redeemer’s University · Sapetro</span></div></div>
        <figure className="archive-poster"><img src="/legacy-conference-2024-anniversary.jpg" alt="Legacy Conference 2024 10th anniversary event flyer" /><figcaption>Legacy Conference · 10th anniversary edition</figcaption></figure>
        <div className="archive-outro"><img src="/legacy-conference-logo.png" alt="Legacy Conference" /><p>The Legacy Conference began on 5 November 2022 as a DCLN leadership platform. Explore the full Past Events &amp; Impact archive for other editions and annual recognition.</p><Link className="button" href="/impact">Explore past events <span aria-hidden="true">↗</span></Link></div>
      </section>
      <footer className="site-footer"><div className="footer-main"><a className="brand" href="/" aria-label="Doxa City Leadership Network home"><DclnLogo tone="white" /></a><p>Faithful leadership.<br />Everyday impact.</p><a className="back-top" href="#top">Back to top ↑</a></div><FooterContacts /><div className="footer-bottom"><span>© {new Date().getFullYear()} Doxa City Leadership Network</span><span>LEAD WITH PURPOSE.</span><a href="/privacy">Privacy notice · draft</a></div></footer>
    </main>
  );
}
