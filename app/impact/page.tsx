import Link from "next/link";
import DclnLogo from "@/app/components/dcln-logo";
import FooterContacts from "@/app/components/footer-contacts";

export const metadata = {
  title: "Past Events & Impact | Doxa City Leadership Network",
  description: "Explore the DCLN Awards, Legacy Conference archive and the stories of leadership in action.",
};

export default function ImpactPage() {
  return (
    <main className="impact-page" id="top">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Doxa City Leadership Network home"><DclnLogo tone="white" /></a>
        <nav aria-label="Impact navigation"><a href="/#about">About</a><a href="/institute">Institute</a><a href="/#gatherings">Gatherings</a></nav>
        <Link className="header-action" href="/register">Connect with DCLN <span aria-hidden="true">↗</span></Link>
      </header>
      <section className="impact-hero">
        <div className="impact-orbit impact-orbit-one" aria-hidden="true"></div><div className="impact-orbit impact-orbit-two" aria-hidden="true"></div>
        <div className="impact-hero-copy" data-reveal="up">
          <p className="eyebrow light"><span></span> THE STORY CONTINUES</p>
          <h1>Initiatives that<br /><em>leave a legacy.</em></h1>
          <p>Discover the leadership platforms DCLN builds, the people they bring together, and the impact carried forward through each gathering.</p>
          <a className="button button-gold" href="#initiatives">Explore DCLN initiatives <span aria-hidden="true">↓</span></a>
        </div>
        <div className="impact-hero-seal" data-reveal="scale" aria-hidden="true"><span><DclnLogo tone="white" variant="mark" /></span><i></i><b>LEADERSHIP<br />IN ACTION</b></div>
      </section>
      <div className="impact-content">
        <section className="initiatives-section" id="initiatives" aria-labelledby="initiatives-title">
          <div className="section-shell">
            <div className="impact-section-heading" data-reveal="up"><div><p className="eyebrow"><span></span> THE WORK BEHIND THE GATHERINGS</p><h2 id="initiatives-title">DCLN<br /><em>initiatives.</em></h2></div><p>Each initiative gives leadership a place to grow, be recognised and make a difference.</p></div>
            <article className="initiative-feature conference-initiative" data-reveal="up" aria-labelledby="legacy-initiative-title">
              <div className="initiative-copy"><img className="legacy-initiative-logo" src="/legacy-conference-logo.png" alt="Legacy Conference logo" /><span className="archive-label"><i></i> ANNUAL LEADERSHIP PLATFORM · STARTED 2022</span><h3 id="legacy-initiative-title">Legacy<br /><em>Conference.</em></h3><p>Organised by Doxa City Leadership Network, Legacy Conference is a yearly leadership platform that celebrates the life and legacy of Dr Myles Munroe. It creates space for personal development, transformational leadership and meaningful connection—equipping people of faith and strong values to make a difference across their spheres of influence.</p><p>The conference began on 5 November 2022 under the leadership of <strong>DCLN Founder and Director, Adedokun Taiwo O.</strong></p><a className="quiet-link" href="#conference-archive">Explore the conference editions <span aria-hidden="true">↓</span></a></div>
              <figure className="initiative-reference"><img src="/legacy-conference-history-reference.png" alt="DCLN's Legacy Conference overview describing its leadership purpose and history" loading="lazy" /><figcaption>Legacy Conference · purpose and history</figcaption></figure>
            </article>
            <article className="initiative-feature awards-initiative" id="annual-awards" data-reveal="up" aria-labelledby="awards-initiative-title">
              <figure className="initiative-reference award-initiative-art"><img src="/dcln-awards-poster.jpg" alt="DCLN Awards poster" loading="lazy" /><figcaption>DCLN Awards · annual student-society recognition</figcaption></figure>
              <div className="initiative-copy"><span className="archive-label"><i></i> YEARLY · STUDENT SOCIETY</span><h3 id="awards-initiative-title">DCLN<br /><em>Awards.</em></h3><p>The DCLN Awards are a yearly initiative recognising a student society. This space introduces the initiative; its award editions and impact stories can be added as their details are confirmed.</p><a className="quiet-link" href="#conference-archive">Continue to past events <span aria-hidden="true">↓</span></a></div>
            </article>
          </div>
        </section>
        <section className="latest-event-section" aria-labelledby="latest-event-title">
          <div className="section-shell">
            <p className="eyebrow" data-reveal="up"><span></span> LATEST PAST EVENT</p>
            <article className="latest-event-feature" data-reveal="up">
              <div className="latest-event-copy"><span className="archive-label"><i></i> 2026 · 5TH YEAR ANNIVERSARY</span><h2 id="latest-event-title">Leadership and Impact:<br /><em>Within and Beyond the Four Walls</em></h2><p>The latest past event marked Legacy Conference’s 5th year anniversary. It was held at Redeemer’s University on 14 November.</p><a className="quiet-link" href="/legacy-conference/2026">Open the 2026 event archive <span aria-hidden="true">↗</span></a></div>
              <a className="latest-event-poster" href="/legacy-conference/2026" aria-label="Open the 2026 Legacy Conference archive"><img src="/legacy-conference-2026-program.png" alt="Legacy Conference 2026 programme flyer" /><span>VIEW 2026 PROGRAMME <b aria-hidden="true">↗</b></span></a>
            </article>
          </div>
        </section>
        <section className="impact-archive-section" id="conference-archive">
          <div className="section-shell">
            <div className="impact-section-heading" data-reveal="up"><div><p className="eyebrow"><span></span> LEGACY CONFERENCE · THE ARCHIVE</p><h2>Three editions.<br /><em>One living legacy.</em></h2></div><p>Explore the gatherings in year order and see how each edition gave the conference a new expression.</p></div>
            <div className="impact-card-grid" data-stagger>
              <a className="impact-card conference-impact-card" href="/legacy-conference/2024" data-reveal="up"><span className="impact-card-number">01 / FIRST PHYSICAL GATHERING</span><img src="/legacy-conference-2024-anniversary.jpg" alt="Legacy Conference 2024 flyer celebrating ten years since Dr Myles Munroe's passing" loading="lazy" /><span className="impact-card-year">16 NOVEMBER 2024</span><h3>10 years of legacy.</h3><p>The first physical gathering marked ten years since the passing of Dr Myles Munroe.</p><span className="impact-card-link">View 2024 archive <b aria-hidden="true">↗</b></span></a>
              <a className="impact-card conference-impact-card" href="/legacy-conference/2025" data-reveal="up"><span className="impact-card-number">02 / CONFERENCE</span><img src="/legacy-conference-2025-vusi.jpg" alt="Legacy Conference 2025: VUSI — The Awakening" loading="lazy" /><span className="impact-card-year">8 NOVEMBER 2025</span><h3>VUSI: The Awakening</h3><p>The 2025 edition carried the Legacy Conference forward with a new theme.</p><span className="impact-card-link">View 2025 archive <b aria-hidden="true">↗</b></span></a>
              <a className="impact-card conference-impact-card latest-archive-card" href="/legacy-conference/2026" data-reveal="up"><span className="impact-card-number">03 / LATEST PAST EVENT</span><img src="/legacy-conference-2026-program.png" alt="Legacy Conference 2026: Leadership and Impact — Within and Beyond the Four Walls" loading="lazy" /><span className="impact-card-year">14 NOVEMBER 2026 · 5TH YEAR ANNIVERSARY</span><h3>Leadership and Impact.</h3><p>Within and Beyond the Four Walls · Redeemer’s University</p><span className="impact-card-link">View 2026 archive <b aria-hidden="true">↗</b></span></a>
            </div>
          </div>
        </section>
        <section className="impact-cta"><div className="section-shell" data-reveal="up"><p className="eyebrow light"><span></span> HELP THE STORY GROW</p><h2>Leadership leaves<br /><em>a living legacy.</em></h2><div><p>Join the network and be part of what DCLN builds next.</p><Link className="button button-outline" href="/register">Join or register <span aria-hidden="true">↗</span></Link></div></div></section>
      </div>
      <footer className="site-footer"><div className="footer-main"><a className="brand" href="/" aria-label="Doxa City Leadership Network home"><DclnLogo tone="white" /></a><p>Faithful leadership.<br />Everyday impact.</p><a className="back-top" href="#top">Back to top ↑</a></div><FooterContacts /><div className="footer-bottom"><span>© {new Date().getFullYear()} Doxa City Leadership Network</span><span>LEAD WITH PURPOSE.</span><a href="/privacy">Privacy notice · draft</a></div></footer>
    </main>
  );
}
