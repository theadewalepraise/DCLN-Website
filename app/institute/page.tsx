import DclnLogo from "@/app/components/dcln-logo";
import FooterContacts from "@/app/components/footer-contacts";
import { getOffers } from "@/lib/cms";

export const metadata = {
  title: "DCLN Institute | Doxa City Leadership Network",
  description: "Learn about DCLN’s planned institute for leadership development, and register your interest as programme details are prepared.",
};

const portalAreas = [
  { number: "01", title: "Applications & enrolment", body: "A clear route to submit an application, review requirements and follow enrolment updates." },
  { number: "02", title: "Learning space", body: "A home for course materials, session details, assignments and learning resources." },
  { number: "03", title: "Progress & records", body: "A personal view of learning progress, programme milestones and certificates when available." },
  { number: "04", title: "Community & support", body: "Announcements, useful contacts and ways for learners to stay connected." },
];

const instituteSections = [
  { index: "01", name: "Institute overview", detail: "Purpose, values and learning approach" },
  { index: "02", name: "Programmes", detail: "Courses, format, duration and outcomes" },
  { index: "03", name: "Admissions", detail: "Eligibility, application steps and important dates" },
  { index: "04", name: "Student portal", detail: "Enrolment, learning, progress and learner support" },
];

export default async function InstitutePage() {
  const programmes = await getOffers("institute");

  return (
    <main className="institute-page" id="top">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Doxa City Leadership Network home"><DclnLogo tone="white" /></a>
        <nav aria-label="Institute navigation"><a href="/#about">About DCLN</a><a href="#programmes">Programmes</a><a href="#student-portal">Student portal</a><a href="/impact">Impact</a></nav>
        <a className="header-action" href="/register?type=institute">Register interest <span aria-hidden="true">↗</span></a>
      </header>

      <section className="institute-page-hero">
        <div className="institute-page-grid" aria-hidden="true"></div>
        <div className="institute-page-copy" data-reveal="left">
          <p className="eyebrow light"><span></span> A NEW CHAPTER FOR DCLN</p>
          <span className="institute-page-status"><i></i> IN DEVELOPMENT</span>
          <h1>A place to grow<br /><em>leaders with purpose.</em></h1>
          <p>DCLN intends to establish an institute as part of its wider commitment to leadership development. The institute will create space to grow in character, insight and the practical capacity to lead well.</p>
          <div className="institute-page-actions"><a className="button button-gold" href="#vision">Discover the vision <span aria-hidden="true">↓</span></a><a className="quiet-link light-link" href="/register?type=institute">Register your interest <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="institute-page-emblem" data-reveal="scale" aria-hidden="true">
          <span className="institute-page-orbit orbit-one"></span><span className="institute-page-orbit orbit-two"></span><span className="institute-page-orbit orbit-three"></span>
          <div className="institute-page-mark"><DclnLogo tone="white" variant="mark" /></div>
          <span className="institute-page-emblem-label">FAITH · LEARNING · LEADERSHIP</span>
        </div>
        <div className="institute-page-hero-footer"><span>DOXA CITY LEADERSHIP NETWORK</span><span>THE INSTITUTE</span></div>
      </section>

      <section className="institute-purpose-section" id="vision">
        <div className="section-shell institute-purpose-layout">
          <div className="institute-purpose-heading" data-reveal="up"><p className="eyebrow"><span></span> ROOTED IN THE NETWORK</p><h2>Leadership<br />with <em>substance.</em></h2><p>The institute is planned as an extension of DCLN’s mission: to equip people with a Kingdom mindset, character, values and abilities that help them serve and lead across their spheres of influence.</p></div>
          <div className="institute-purpose-cards" data-stagger>
            <article className="institute-purpose-card" data-reveal="right"><span>01 / OUR FOUNDATION</span><h3>Faith &amp; character</h3><p>Learning that connects conviction, personal growth and the way leadership is practised.</p></article>
            <article className="institute-purpose-card" data-reveal="right"><span>02 / OUR INTENTION</span><h3>Insight &amp; ability</h3><p>Developing the capacity to lead responsibly and contribute meaningfully in everyday life.</p></article>
            <article className="institute-purpose-card" data-reveal="right"><span>03 / OUR OUTLOOK</span><h3>Influence &amp; service</h3><p>Preparing people to make a positive difference in the communities and spheres where they serve.</p></article>
          </div>
        </div>
      </section>

      <section className="institute-programmes-section" id="programmes">
        <div className="section-shell">
          <div className="institute-section-heading" data-reveal="up"><div><p className="eyebrow light"><span></span> LEARNING PATHWAYS</p><h2>Programmes<br /><em>taking shape.</em></h2></div><p>The institute’s name, programme list, format and admissions details will be shared as DCLN confirms them.</p></div>
          {programmes.length > 0 ? (
            <div className="institute-programme-grid" data-stagger>{programmes.map((programme, index) => <article className="institute-programme-card" data-reveal="up" key={programme._id}><span>{String(index + 1).padStart(2, "0")} / OPEN PROGRAMME</span><h3>{programme.title}</h3><p>{programme.summary || "Programme information and registration details are available here."}</p>{programme.startDate && <small>{new Date(programme.startDate).toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" })}{programme.venue ? ` · ${programme.venue}` : ""}</small>}<a className="quiet-link" href={`/register?type=institute&target=${encodeURIComponent(programme.slug)}`}>View registration details <span aria-hidden="true">↗</span></a></article>)}</div>
          ) : (
            <div className="institute-coming-soon" data-reveal="up"><span className="institute-coming-mark" aria-hidden="true"><i></i><i></i><b>+</b></span><div><span className="archive-label"><i></i> PROGRAMMES WILL BE ANNOUNCED</span><h3>The learning pathways are being prepared.</h3><p>When programmes open, this section will show their descriptions, duration, delivery format, eligibility, fees and registration steps.</p></div><a className="quiet-link light-link" href="/register?type=institute">Get institute updates <span aria-hidden="true">↗</span></a></div>
          )}
          <div className="institute-content-map" aria-label="Planned institute website sections">{instituteSections.map((section) => <div key={section.index}><span>{section.index}</span><div><strong>{section.name}</strong><small>{section.detail}</small></div><b aria-hidden="true">↗</b></div>)}</div>
        </div>
      </section>

      <section className="student-portal-section" id="student-portal">
        <div className="section-shell student-portal-layout">
          <div className="student-portal-visual" data-reveal="left" aria-hidden="true">
            <div className="portal-window"><div className="portal-window-top"><span></span><span></span><span></span><b>DCLN LEARNER SPACE</b></div><div className="portal-window-content"><p>YOUR LEARNING JOURNEY</p><strong>Grow with purpose.</strong><div className="portal-progress"><i></i></div><span>LEARN · PRACTISE · CONTRIBUTE</span></div><div className="portal-window-ring portal-ring-a"></div><div className="portal-window-ring portal-ring-b"></div></div>
            <span className="portal-visual-caption">A future home for institute learners</span>
          </div>
          <div className="student-portal-copy" data-reveal="right"><p className="eyebrow"><span></span> DESIGNED TO GROW WITH THE INSTITUTE</p><span className="portal-coming-pill"><i></i> FUTURE PORTAL · NOT OPEN YET</span><h2>A student portal<br />that supports the<br /><em>whole journey.</em></h2><p>As programmes take shape, a dedicated learner portal can bring the practical parts of study together in one place. The portal is a future part of the institute plan; it is not available for sign-in yet.</p><a className="quiet-link" href="/register?type=institute">Register interest for updates <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="section-shell portal-feature-grid" data-stagger>{portalAreas.map((area) => <article className="portal-feature" data-reveal="up" key={area.number}><span>{area.number} / PLANNED PORTAL AREA</span><h3>{area.title}</h3><p>{area.body}</p></article>)}</div>
      </section>

      <section className="institute-admissions-section">
        <div className="section-shell institute-admissions-panel" data-reveal="up"><div><p className="eyebrow light"><span></span> STAY IN THE LOOP</p><h2>Be part of<br /><em>what’s next.</em></h2><p>Share your interest in the planned institute. DCLN can use the registration form to keep you informed as programme and admissions information is confirmed.</p></div><a className="button button-gold" href="/register?type=institute">Register your interest <span aria-hidden="true">↗</span></a><div className="admissions-orbit" aria-hidden="true"><i></i><i></i><b>+</b></div></div>
      </section>

      <footer className="site-footer"><div className="footer-main"><a className="brand" href="/" aria-label="Doxa City Leadership Network home"><DclnLogo tone="white" /></a><p>Faithful leadership.<br />Everyday impact.</p><a className="back-top" href="#top">Back to top ↑</a></div><FooterContacts /><div className="footer-bottom"><span>© {new Date().getFullYear()} Doxa City Leadership Network</span><span>LEAD WITH PURPOSE.</span><a href="/privacy">Privacy notice · draft</a></div></footer>
    </main>
  );
}
