import { getOffers } from "@/lib/cms";
import EventRow from "@/app/components/event-row";
import FooterContacts from "@/app/components/footer-contacts";
import { eventDayDifference, isEventVisibleOnHome } from "@/lib/event-dates";
import DclnLogo from "@/app/components/dcln-logo";

export const revalidate = 60;

const focusAreas = [
  { number: "01", title: "Faith & character", tag: "THE FOUNDATION", body: "Let conviction shape the way we serve, make decisions and steward responsibility." },
  { number: "02", title: "Leadership & growth", tag: "THE PRACTICE", body: "Build the wisdom, skill and courage to lead people and ideas with purpose." },
  { number: "03", title: "Work & contribution", tag: "THE IMPACT", body: "Bring excellence to everyday work and use influence in service of others." },
];

export default async function Home() {
  const renderedAt = Date.now();
  const events = (await getOffers("event")).filter((event) => isEventVisibleOnHome(event.startDate, new Date(renderedAt)));
  events.sort((a, b) => {
    const aDays = eventDayDifference(a.startDate, new Date(renderedAt));
    const bDays = eventDayDifference(b.startDate, new Date(renderedAt));
    const aHeld = aDays !== null && aDays < 0;
    const bHeld = bDays !== null && bDays < 0;
    if (aHeld !== bHeld) return aHeld ? 1 : -1;
    if (aDays === null) return bDays === null ? 0 : 1;
    if (bDays === null) return -1;
    return aHeld ? bDays - aDays : aDays - bDays;
  });
  const upcomingEvents = events.slice(0, 3);
  const instituteProgrammes = (await getOffers("institute")).slice(0, 2);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="/" aria-label="Doxa City Leadership Network home"><DclnLogo tone="white" /></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a><a href="#focus">Our focus</a><a href="/institute">Institute</a><a href="/impact">Past events &amp; impact</a><a href="#gatherings">Gatherings</a>
        </nav>
        <a className="header-action" href="/register">Join or register <span aria-hidden="true">↗</span></a>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-grid" data-parallax="background" aria-hidden="true"></div>
          <div className="hero-copy" data-reveal="left">
            <p className="eyebrow light"><span></span> FAITH · LEADERSHIP · EVERYDAY IMPACT</p>
            <h1>Lead from<br /><em>what matters.</em></h1>
            <p className="hero-lede">A community for people growing in faith, character and the capacity to make a meaningful difference wherever they lead.</p>
            <div className="hero-actions"><a className="button button-gold" href="#about">Discover DCLN</a><a className="quiet-link light-link" href="/register">Become part of the network <span aria-hidden="true">↗</span></a></div>
          </div>
          <div className="hero-emblem" data-reveal="scale" data-stagger aria-hidden="true"><div className="emblem-ring ring-a" data-reveal="scale"></div><div className="emblem-ring ring-b" data-reveal="scale"></div><div className="emblem-core emblem-core--logo" data-reveal="scale"><DclnLogo tone="white" variant="mark" /></div><span className="emblem-caption" data-reveal="up">FAITH<br />IN ACTION</span></div>
          <div className="hero-footer"><span>DOXA CITY LEADERSHIP NETWORK</span><span>01 / 04</span></div>
        </section>

        <section className="about-section section-shell" id="about">
          <div className="section-label"><p className="eyebrow"><span></span> THE NETWORK</p><span className="index-label">01 — ABOUT</span></div>
          <div className="about-content" data-reveal="up"><h2>Leadership is<br />a <em>way of life.</em></h2><div className="about-columns mission-vision-columns"><article className="mission-vision-card" data-reveal="left"><span>OUR VISION</span><p>To become a platform for raising and building men and women of resource, value and divine insight—spearheading a global shift and transformation in every sphere of influence.</p></article><article className="mission-vision-card" data-reveal="right"><span>OUR MISSION</span><p>Equipping men and women with a Kingdom mindset and divine principles, credible Kingdom character, values and abilities, to unearth the hidden gems in earthen vessels.</p></article></div></div>
        </section>

        <section className="name-section" aria-labelledby="name-heading" data-scroll-story data-story-steps="4" data-active-step="0">
          <div className="name-sticky">
            <div className="section-shell name-stage">
              <div className="name-heading" id="name-heading">
                <div><p className="eyebrow light"><span></span> DCLN, letter by letter</p><h2>Four letters.<br /><em>One shared calling.</em></h2></div>
                <div className="name-heading-aside"><p>DCLN is more than an initialism. Each letter points to a part of the community we are building.</p><a className="quiet-link light-link" href="/impact">See the impact we are building <span aria-hidden="true">↗</span></a></div>
              </div>
              <div className="name-panels" aria-live="polite">
                <article className="name-panel is-active" data-step="0" aria-label="Doxa">
                  <div className="name-panel-inner"><div className="name-panel-copy"><span className="name-panel-index">01 / DOXA</span><h3>Doxa</h3><p>A name at the heart of DCLN’s identity and purpose.</p></div>
                  <div className="name-panel-visual"><span className="name-panel-orbit"></span><span className="name-panel-medallion"><b className="name-panel-glyph">D</b><span className="name-panel-emblem" aria-hidden="true"><DclnLogo tone="white" variant="mark" /></span></span></div></div>
                </article>
                <article className="name-panel name-panel--reverse" data-step="1" aria-label="City">
                  <div className="name-panel-inner"><div className="name-panel-copy"><span className="name-panel-index">02 / CITY</span><h3>City</h3><p>Leadership carried into the communities where life unfolds.</p></div>
                  <div className="name-panel-visual"><span className="name-panel-orbit"></span><span className="name-panel-medallion"><b className="name-panel-glyph">C</b><span className="name-panel-emblem" aria-hidden="true"><DclnLogo tone="white" variant="mark" /></span></span></div></div>
                </article>
                <article className="name-panel" data-step="2" aria-label="Leadership">
                  <div className="name-panel-inner"><div className="name-panel-copy"><span className="name-panel-index">03 / LEADERSHIP</span><h3>Leadership</h3><p>Character, service and responsibility practised every day.</p></div>
                  <div className="name-panel-visual"><span className="name-panel-orbit"></span><span className="name-panel-medallion"><b className="name-panel-glyph">L</b><span className="name-panel-emblem" aria-hidden="true"><DclnLogo tone="white" variant="mark" /></span></span></div></div>
                </article>
                <article className="name-panel name-panel--reverse" data-step="3" aria-label="Network">
                  <div className="name-panel-inner"><div className="name-panel-copy"><span className="name-panel-index">04 / NETWORK</span><h3>Network</h3><p>A community learning, growing and making a difference together.</p></div>
                  <div className="name-panel-visual"><span className="name-panel-orbit"></span><span className="name-panel-medallion"><b className="name-panel-glyph">N</b><span className="name-panel-emblem" aria-hidden="true"><DclnLogo tone="white" variant="mark" /></span></span></div></div>
                </article>
              </div>
              <div className="name-progress" aria-hidden="true"><span className="is-active"></span><span></span><span></span><span></span></div>
              <p className="name-scroll-hint"><span></span> SCROLL TO UNFOLD THE NAME</p>
            </div>
          </div>
        </section>

        <section className="focus-section" id="focus">
          <div className="section-shell">
            <div className="focus-heading" data-reveal="up"><div><p className="eyebrow light"><span></span> WHAT WE CULTIVATE</p><h2>Growth that<br /><em>travels with you.</em></h2></div><p>We care about the whole leader: what grounds you, how you develop, and the contribution you make in your everyday world.</p></div>
            <div className="focus-grid" data-stagger>{focusAreas.map((item) => <article className="focus-card" data-reveal="up" key={item.number}><span className="card-index">{item.number} / DCLN</span><div className={`focus-symbol symbol-${item.number}`} aria-hidden="true"><i></i><i></i><i></i></div><h3>{item.title}</h3><p>{item.body}</p><span className="card-tag">{item.tag}</span></article>)}</div>
          </div>
        </section>

        <section className="institute-section" id="institute">
          <div className="institute-art" data-reveal="left" aria-hidden="true"><div className="art-monogram" data-parallax="fast">D<span>.</span></div><div className="art-side">LEARNING · LEADERSHIP · COMMUNITY</div></div>
          <div className="institute-content" data-reveal="right"><p className="eyebrow"><span></span> A NEW CHAPTER</p><span className="status-pill"><i></i> IN DEVELOPMENT</span><h2>A place to grow<br />leaders <em>with purpose.</em></h2><p className="large-copy">DCLN intends to establish an institute as part of its wider commitment to leadership development.</p><p>The institute’s name, programmes and launch plans will be shared as they are confirmed. This next step will create space for people to develop the character, insight and practical capacity to lead well.</p>{instituteProgrammes.length > 0 && <div className="programme-list" data-reveal="up"><span className="event-kicker">OPEN PROGRAMMES</span>{instituteProgrammes.map((programme) => <a key={programme._id} href={`/register?type=institute&target=${encodeURIComponent(programme.slug)}`}>{programme.title}<span>Register ↗</span></a>)}</div>}<div className="institute-home-actions"><a className="button button-gold" href="/institute">Explore the Institute <span aria-hidden="true">↗</span></a><a className="quiet-link" href="/register?type=institute">Register your interest <span aria-hidden="true">↗</span></a></div></div>
        </section>

        <section className="conference-section" id="conference">
          <div className="section-shell">
            <div className="conference-heading" data-reveal="up">
              <div><p className="eyebrow"><span></span> DCLN’S YEARLY GATHERING</p><h2>Legacy<br /><em>Conference.</em></h2></div>
              <p>A recurring DCLN conference celebrating leadership and impact within and beyond the four walls.</p>
            </div>
            <article className="conference-feature" data-reveal="up">
              <div className="conference-identity"><img src="/legacy-conference-logo.png" alt="Legacy Conference" /><span>AN ANNUAL DCLN CONFERENCE</span></div>
              <div className="conference-copy"><span className="archive-label"><i></i> 2026 PROGRAMME · ARCHIVE</span><h3>Leadership and Impact:<br /><em>Within and Beyond the Four Walls</em></h3><p>The 2026 programme celebrated the life and legacy of Myles Munroe.</p><div className="conference-meta"><span>14 November 2026</span><span>Redeemer’s University</span></div><a className="quiet-link" href="/legacy-conference/2026">View the 2026 programme <span aria-hidden="true">↗</span></a></div>
              <a className="conference-poster" href="/legacy-conference/2026" aria-label="View the archived 2026 Legacy Conference programme"><img src="/legacy-conference-2026-program.png" alt="Legacy Conference 2026 programme flyer" loading="lazy" /><span>PAST PROGRAMME</span></a>
            </article>
            <p className="conference-note">The 2026 conference has concluded. Details for the next annual gathering will be announced when confirmed. <a href="/impact">Explore past events and impact ↗</a></p>
          </div>
        </section>

        <section className="gatherings-section" id="gatherings">
          <div className="section-shell"><div className="gatherings-heading" data-reveal="up"><div><p className="eyebrow"><span></span> MEET · LEARN · GROW</p><h2>Good leadership<br />is <em>shared.</em></h2></div><p>Gatherings create space to learn from one another, strengthen community and bring purpose into practice.</p></div>
          {upcomingEvents.length > 0 ? <div className="event-list" data-stagger>{upcomingEvents.map((event) => <EventRow event={event} initialNow={renderedAt} key={event._id} />)}</div> : <div className="event-feature"><div className="event-art" data-reveal="scale" data-stagger aria-hidden="true"><span>DC</span><i data-reveal="scale"></i><i data-reveal="scale"></i></div><div className="event-copy"><span className="event-kicker">DCLN GATHERINGS &amp; EVENTS</span><h3>Make room for what’s next.</h3><p>Event announcements and registration details will appear here as they are confirmed.</p></div><div className="event-action"><span className="status-pill"><i></i> UPDATES COMING</span><a href="/register?type=event">Register for updates <span aria-hidden="true">↗</span></a></div></div>}
          </div>
        </section>

        <section className="principles-section section-shell" id="principles"><div className="principle-heading"><p className="eyebrow"><span></span> THE WAY WE LEAD</p><span className="index-label">02 — PRINCIPLES</span></div><div className="principle-content" data-reveal="up"><h2>Conviction in the heart.<br /><em>Excellence in the work.</em></h2><div className="principle-list" data-stagger><div data-reveal="right"><span>01</span><h3>Grounded in faith</h3><p>Let belief shape our decisions, service and responsibility.</p><b>✳</b></div><div data-reveal="right"><span>02</span><h3>Committed to growth</h3><p>Keep developing the wisdom and skill leadership requires.</p><b>✳</b></div><div data-reveal="right"><span>03</span><h3>Present in the world</h3><p>Bring purpose and excellence into work and community.</p><b>✳</b></div></div></div></section>

        <section className="connect-section" id="connect"><div className="connect-orbit" data-parallax="reverse" aria-hidden="true"></div><div className="section-shell connect-content" data-reveal="up"><p className="eyebrow light"><span></span> TAKE THE NEXT STEP</p><h2>Leadership grows<br />in <em>community.</em></h2><div className="connect-row"><p>Explore membership, DCLN gatherings or the planned institute. Join the network and stay connected as details take shape.</p><a className="button button-outline" href="/register">Join or register <span aria-hidden="true">↗</span></a></div></div></section>
      </main>

      <footer className="site-footer"><div className="footer-main"><a className="brand" href="/" aria-label="Doxa City Leadership Network home"><DclnLogo tone="white" /></a><p>Faithful leadership.<br />Everyday impact.</p><a className="back-top" href="#top">Back to top ↑</a></div><FooterContacts /><div className="footer-bottom"><span>© {new Date().getFullYear()} Doxa City Leadership Network</span><span>LEAD WITH PURPOSE.</span><a href="/privacy">Privacy notice · draft</a></div></footer>
    </>
  );
}
