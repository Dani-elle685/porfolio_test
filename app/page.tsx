import content from "./content.json";
import Navigation from "./navigation";
import Image from "next/image";
import heroTools from "../public/images/data-science-tools.png";

type Card = { title: string; description: string };
function Cards({ items, large = false }: Readonly<{ items: Card[]; large?: boolean }>) {
  return <div className={`cards ${large ? "large-cards" : ""}`}>{items.map((item, i) => <article className={`card accent-${i % 4}`} key={item.title}><span className="card-icon" aria-hidden="true">{["◈", "◎", "◇", "▥"][i % 4]}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>;
}
function Heading({ label, title, children }: Readonly<{ label: string; title: string; children?: React.ReactNode }>) {
  return <div className="section-heading"><span className="eyebrow">{label}</span><h2>{title}</h2>{children}</div>;
}
function Paragraphs({ items }: Readonly<{ items: string[] }>) { return <>{items.map(p => <p key={p}>{p}</p>)}</>; }
function Tags({ items }: Readonly<{ items: string[] }>) { return <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>; }
export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="masthead container"><a className="wordmark" href="#profile"><span className="monogram">JO<span>.</span></span><span>Jerusha Otieno<small>{content.tagline}</small></span></a><a className="header-link" href="#work-with-me">Work with me ↗</a></header>
    <Navigation />
    <main id="main">
      <section id="profile" className="hero hero-tools container">
        <div className="hero-layout">
          <div className="hero-copy">
            <span className="eyebrow">{content.roles}</span>
            <h1>Data. Evidence.<br /><span>People. Impact.</span></h1>
            <p className="hero-intro">{content.intro}</p>
            <div className="actions">
              <a className="button" href="#research">Explore my work ↗</a>
              <a className="text-link" href="#work-with-me">Work with me →</a>
            </div>
          </div>
          <div className="hero-visual">
            <Image
              src={heroTools}
              alt="Data science tools illustrated in green and navy: a coding laptop, analytics dashboard, spreadsheet, database, and notebook."
              sizes="(max-width: 800px) calc(100vw - 36px), (max-width: 1280px) 46vw, 620px"
              loading="eager"
              fetchPriority="high"
              placeholder="blur"
            />
          </div>
        </div>
        <div className="hero-bottom">{content.intersections.map(item => <span key={item.title}>{item.title}</span>)}</div>
      </section>
      <section className="impact-band"><div className="container impact"><span className="eyebrow">Impact at a glance</span>{content.impact.map(item => <div key={item.title}><strong>{item.title}</strong><span>{item.description}</span></div>)}</div></section>
      <section className="section container"><div className="profile-layout"><div><span className="eyebrow">Profile</span><h2>Working at<br />the intersection of</h2><div className="profile-mark" aria-hidden="true">Data.<br /><span>People.</span></div></div><div className="prose"><Paragraphs items={content.profile} /></div></div><Cards items={content.intersections} /></section>
      <section id="research" className="section tinted"><div className="container"><Heading label="Research" title={content.research.title}><Paragraphs items={content.research.intro} /></Heading><h3 className="group-title">Research Interests</h3><Cards items={content.research.interests} /><div className="capabilities"><h3>Research & Data Capabilities</h3><Tags items={content.research.capabilities} /></div><div className="subsection"><h3 className="group-title">Selected Research & Research Experience</h3><p className="center-copy">{content.research.experienceIntro}</p><Cards items={content.research.experience} /></div><details className="outputs" id="research-outputs"><summary>{content.actions.publications}</summary><h3>Publications &amp; Research Outputs</h3><p>{content.research.outputsIntro}</p><Cards items={content.research.outputs} /></details></div></section>
      <section id="data-training" className="section container"><Heading label="Data & Training" title={content.training.title}><p>{content.training.intro}</p></Heading><h3 className="group-title">Data Science</h3><Cards items={content.training.services} /><div className="teaching subsection"><div><span className="eyebrow">Teaching & Training</span><h3 className="feature-title">Learning & Capacity Building</h3><Paragraphs items={content.training.teaching} /></div><div className="training-areas"><h3>Training Areas</h3><ul>{content.training.areas.map((area,i) => <li key={area}><span>{String(i+1).padStart(2,"0")}</span>{area}</li>)}</ul></div></div><h3 className="group-title">Training & Capacity Building</h3><Cards items={content.trainingFormats} large /><p className="source-summary">{content.trainingSummary}</p></section>
      <section id="speaking" className="section tinted"><div className="container"><Heading label="Speaking" title={content.speaking.title}><p>{content.speaking.intro}</p></Heading><h3 className="group-title">Speaking Areas</h3><Tags items={content.speaking.areas} /><h3 className="group-title spaced">Speaking & Engagements</h3><Cards items={content.speakingFormats} large /><p className="source-summary">{content.speakingSummary}</p><div className="actions"><a className="text-link" href="#work-with-me">{content.actions.speaking}</a></div></div></section>
      <section id="recognition" className="section container"><Heading label="Recognition" title="Recognition"><p>{content.recognition.intro}</p></Heading><div className="recognition-list">{content.recognition.categories.map(item => <div key={item}><span aria-hidden="true">✧</span><h3>{item}</h3></div>)}</div></section>
      <section id="writing" className="section writing-section"><div className="container writing-layout"><span className="quote-mark" aria-hidden="true">“</span><div><span className="eyebrow">Writing</span><h2>{content.writing.title}</h2><Paragraphs items={content.writing.intro} /></div></div></section>
      <section id="career-coaching" className="section container"><Heading label="Career Coaching" title={content.coaching.title}><Paragraphs items={content.coaching.intro} /></Heading><h3 className="group-title">How I Can Help</h3><Cards items={content.coaching.services} large /><div className="coaching-impact"><strong>300+<span>Young People Supported</span></strong><p>{content.coaching.impact}</p><a className="text-link" href="#work-with-me">{content.actions.coaching}</a></div></section>
      <section id="work-with-me" className="section tinted"><div className="container"><Heading label="Work With Me" title={content.work.title}><p>{content.work.intro}</p></Heading><h3 className="group-title">For Organisations & Research Teams</h3><Cards items={content.work.organisations} large /><p className="pending-action" aria-disabled="true" title="Contact destination was not supplied">{content.actions.collaboration}</p><div className="individuals"><h3>For Individuals</h3><Tags items={content.work.individuals} /><p className="pending-action" aria-disabled="true" title="Booking destination was not supplied">{content.actions.session}</p></div></div></section>
    </main>
    <footer className="container footer"><div className="wordmark"><span className="monogram">JO<span>.</span></span><span>Jerusha Otieno<small>{content.roles}</small></span></div><div><p>{content.tagline}</p><ul className="footer-links" aria-label="Professional profiles and contact">{content.footerLinks.map(link => <li key={link.label}>{link.href ? <a href={link.href}>{link.label}</a> : <span title="Contact destination was not supplied">{link.label}</span>}</li>)}</ul><a href="#profile">Back to top ↑</a></div></footer>
  </>;
}
