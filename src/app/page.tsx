import Ride, { Strip } from "@/components/Ride";
import Route from "@/components/Route";
import Cyclist from "@/components/Cyclist";
import Live from "@/components/Live";
import CopyEmail from "@/components/CopyEmail";
import NavLinks from "@/components/NavLinks";
import CoverLink from "@/components/CoverLink";
import { covers } from "@/components/covers";
import {
  about, achievements, experience, inProgress, leadership, moreProjects,
  profile, projects, research, skillGroups, stayFor, voco, type Experience,
} from "@/content";

/* The page reads as one ride: each chapter is a stop on the road, in the order it happened. */
const route = [
  { id: "campus", label: "Campus" },
  { id: "client", label: "First client" },
  { id: "databrix", label: "Data Brix" },
  { id: "hackathons", label: "Hackathons & builds" },
  { id: "monkstack", label: "Monkstack" },
  { id: "voco", label: "Voco" },
  { id: "about", label: "About" },
  { id: "contact", label: "Say hello" },
];

const look: Record<string, { tone: string; tag: string }> = {
  MediTrack: { tone: "mint", tag: "2025" },
  PlantarIQ: { tone: "lilac", tag: "Winner" },
  SANCHAR: { tone: "blue", tag: "SIH 2026" },
  "UPI Fraud Investigation Agents": { tone: "teal", tag: "Hackathon" },
  "BIS standards RAG engine": { tone: "butter", tag: "Retrieval" },
  Melo: { tone: "pink", tag: "Paused" },
};
const project = (title: string) => ({ ...projects.find((p) => p.title === title)!, ...look[title] });
const monkstack = experience.find((e) => e.company === "Monkstack Solutions")!;
const databrix = experience.find((e) => e.company === "Data Brix")!;

function Out({ href, children, label }: { href: string; children: React.ReactNode; label?: string }) {
  return (
    <a className="out" href={href} target="_blank" rel="noreferrer" aria-label={label}>
      {children}
      <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9l6-6M4.5 3H9v4.5" /></svg>
    </a>
  );
}

/* A small bicycle wheel, the same one that rolls down the route; it rolls as you scroll. */
const Mark = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className="mark">
    <circle cx="16" cy="16" r="13" fill="#fbf6ea" stroke="#5b5f66" strokeWidth="2.6" />
    <path d="M16 4.5v23M4.5 16h23M7.9 7.9l16.2 16.2M24.1 7.9L7.9 24.1" stroke="#c8ccd2" strokeWidth="1.2" />
    <circle cx="16" cy="16" r="3.4" fill="#6fb8a3" />
  </svg>
);

function Head({ n, title, note, id }: { n: string; title: string; note: string; id?: string }) {
  return (
    <header className="sec-head">
      <span className="sec-n">{n}</span>
      <h2 id={id}>{title}</h2>
      <p>{note}</p>
    </header>
  );
}

/* The headline, word by word, so it can rise in one word after another. */
function Headline() {
  let i = 0;
  const words = (t: string) => t.split(" ").map((w) => <span key={i} className="w" style={{ "--i": i++ } as React.CSSProperties}>{w}&nbsp;</span>);
  return (
    <h1>
      <span className="sr">I start from the user’s problem and stay for the research, the PRD, the build and the pilot.</span>
      <span aria-hidden="true">
        {words("I start from the user’s")}
        <span className="scribble">problem</span>{" "}
        {words("and stay for")}
        <span className="w turn" style={{ "--i": i++ } as React.CSSProperties}>
          {stayFor.map((p, k) => (
            <em key={p}>
              {[...p].map((c, j) => (
                <span key={j} style={{ "--i": j, "--d": `${k * 3.2}s` } as React.CSSProperties}>{c === " " ? " " : c}</span>
              ))}
            </em>
          ))}
        </span>
      </span>
    </h1>
  );
}

function Card({ title, wide = false }: { title: string; wide?: boolean }) {
  const p = project(title);
  const Cover = covers[p.title];
  return (
    <Live as="article" className={`job ${wide ? "job-wide" : ""}`}>
      {p.github ? (
        <CoverLink href={p.github} label={`${p.title} code on GitHub`} tone={p.tone}><Cover /></CoverLink>
      ) : (
        <div className={`cover tone-${p.tone}`} aria-hidden="true"><Cover /></div>
      )}
      <div className="job-head">
        <span className={`tile tile-${p.tone}`} aria-hidden="true">{p.title[0]}</span>
        <h3>{p.title}</h3>
        {p.stack && <ul className="chips">{p.stack.slice(0, 3).map((t) => <li key={t}>{t}</li>)}</ul>}
        <p className="job-when">{p.tag}</p>
      </div>
      <p className="job-ctx">{p.context}</p>
      <p className="job-sum">{p.summary}</p>
      {p.metrics && !wide && <p className="job-num">{p.metrics.map((m) => <span key={m.label}><b>{m.value}</b> {m.label}</span>)}</p>}
      {(p.status || p.github) && (
        <p className="job-foot">
          {p.status && <span>{p.status}</span>}
          {p.github && <Out href={p.github} label={`${p.title} code on GitHub`}>Code</Out>}
        </p>
      )}
    </Live>
  );
}

function Role({ e }: { e: Experience }) {
  return (
    <Live className="role">
      <div className="role-top">
        <span className="tile tile-ink" aria-hidden="true">{e.company[0]}</span>
        <div><h3>{e.role}</h3>{e.note && <p className="fine">{e.note}</p>}</div>
        <p className="job-when">{e.period}{e.location ? `, ${e.location}` : ""}</p>
      </div>
      <ul className="steps">{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
    </Live>
  );
}

export default function Page() {
  const [aml, ...papers] = research;
  return (
    <>
      <header className="nav">
        <a href="#top" className="brand"><Mark />Vedant Yadav</a>
        <NavLinks items={[{ id: "campus", label: "Journey" }, { id: "about", label: "About" }, { id: "contact", label: "Contact" }]} />
      </header>

      <div className="layout" id="top">
        <aside className="side">
          <div className="slot" />
          <div className="intro">
            <p className="hi">Hi! I’m Vedant,</p>
            <Headline />
          </div>
          <div className="extras">
            <Route stops={route} />
          </div>
        </aside>

        <Ride />
        <a className="cue" href="#campus">
          Ride along
          <svg viewBox="0 0 24 14" aria-hidden="true"><path d="M3 3l9 6 9-6M6 9l6 4 6-4" /></svg>
        </a>

        <main>
          <section id="campus" aria-labelledby="campus-h">
            <Head n="01" id="campus-h" title="Campus" note={`${about.education.school} · ${about.education.degree} · ${about.education.detail}`} />
            <Live className="paper paper-lead">
              <p className="chip">{aml.badge}</p>
              <h3>{aml.title}</h3>
              {aml.points.map((x) => <p key={x}>{x}</p>)}
              {aml.metrics && <dl>{aml.metrics.map((m) => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}</dl>}
              {aml.github && <Out href={aml.github} label={`${aml.title} code on GitHub`}>Code</Out>}
            </Live>
            <div className="duo">
              {papers.map((r) => (
                <Live key={r.title} className="paper">
                  <p className="chip">{r.badge}</p>
                  <h3>{r.title}</h3>
                  {r.points.map((x) => <p key={x}>{x}</p>)}
                </Live>
              ))}
            </div>
            <Live className="notes">
              <div><h3>Community</h3><ul>{leadership.map((l) => <li key={l}>{l}</li>)}</ul></div>
              <div><h3>Certificate</h3><ul><li>{achievements[3].title}. {achievements[3].description}</li></ul></div>
            </Live>
          </section>

          <section id="client" aria-labelledby="client-h">
            <Head n="02" id="client-h" title="First client" note="Paid work, built and maintained for a year" />
            <Card title="MediTrack" wide />
          </section>

          <section id="databrix" aria-labelledby="databrix-h">
            <Head n="03" id="databrix-h" title="Data Brix" note="My first job title" />
            <Role e={databrix} />
          </section>

          <section id="hackathons" aria-labelledby="hack-h">
            <Head n="04" id="hack-h" title="Hackathons & builds" note="Two wins, an SIH entry and things built on the side" />
            <div className="work">
              <Card title="PlantarIQ" wide />
              <Card title="SANCHAR" />
              <Card title="UPI Fraud Investigation Agents" />
              <Card title="BIS standards RAG engine" />
              <Card title="Melo" />
            </div>
            <Live as="div" className="wins">
              {achievements.slice(0, 3).map((a) => <p key={a.title}><b>{a.title}</b>{a.description}</p>)}
            </Live>
            <h3 className="sub">Smaller builds</h3>
            <ul className="rows">
              {moreProjects.map((m) => (
                <Live as="li" key={m.name}>
                  <h4>{m.github ? <Out href={m.github} label={`${m.name} code on GitHub`}>{m.name}</Out> : m.name}</h4>
                  <p>{m.what}</p>
                  <p className="fine">{m.detail}</p>
                </Live>
              ))}
            </ul>
          </section>

          <section id="monkstack" aria-labelledby="monk-h">
            <Head n="05" id="monk-h" title="Monkstack" note="Where product became the job" />
            <Role e={monkstack} />
          </section>

          <section id="voco" aria-labelledby="voco-h" className="voco">
            <Head n="06" id="voco-h" title="Voco" note="Now: my own startup, in its early days" />
            <Live className="voco-in">
              <div className="voco-copy">
                <p className="voco-tag">{voco.tagline}</p>
                <p>{voco.description}</p>
                <ul className="chips"><li>{voco.role}</li><li>{voco.stage}</li><li>Confidential</li></ul>
              </div>
              <figure className="flow">
                <div className="flow-q"><i /><i /><i /><i /><i /><i /><i /><span>{voco.flow[0]}</span></div>
                <div className="flow-q"><b /><b /><b /><span>{voco.flow[1]}</span></div>
                <div className="flow-q"><u /><u /><u /><span>{voco.flow[2]}</span></div>
                <figcaption>Illustration of the idea, not the product. {voco.note}</figcaption>
              </figure>
              <p className="voco-disc"><b>{voco.discovery.label}</b>{voco.discovery.body}</p>
            </Live>
          </section>

          <section id="about" aria-labelledby="about-h">
            <Head n="07" id="about-h" title="About" note="And where the road goes next" />
            <p className="lead">{about.statement}</p>
            <div className="facts">
              <div><h3>Looking for</h3><p>{about.lookingFor}</p></div>
              <div><h3>Off the clock</h3><ul className="chips">{about.interestTags.map((t) => <li key={t}>{t}</li>)}</ul></div>
            </div>
            <dl className="skills">
              {skillGroups.map((g) => <div key={g.label}><dt>{g.label}</dt><dd><ul className="chips">{g.skills.map((s) => <li key={s}>{s}</li>)}</ul></dd></div>)}
            </dl>
            <h3 className="sub">Still on the road</h3>
            <ul className="plain">
              {inProgress.map((x) => (
                <li key={x.title}><i className="dot" aria-hidden="true" />{x.title}{x.github && <>. <Out href={x.github} label="Fruit Ninja-style game code on GitHub">Code</Out></>}</li>
              ))}
            </ul>
          </section>
        </main>
      </div>

      <footer id="contact">
        <div className="foot-in">
          <h2>Thanks for riding along, let’s keep in touch!</h2>
          <p>{profile.signOff}</p>
          <div className="foot-links">
            <a className="contact" href={`mailto:${profile.email}`}>
              <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="11" rx="2" /><path d="M3 5.5l7 5.5 7-5.5" /></svg>
              {profile.email}
            </a>
            <CopyEmail email={profile.email} />
            <a className="contact" href={profile.github} target="_blank" rel="noreferrer">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 16c-3.5 1-3.5-1.8-5-2.2M12.5 18v-2.6c0-.8.1-1.4-.4-1.9 2.2-.3 4.4-1 4.4-4.8a3.7 3.7 0 0 0-1-2.6 3.5 3.5 0 0 0-.1-2.6s-.8-.3-2.7 1a9.3 9.3 0 0 0-4.9 0C5.9 3.2 5.1 3.5 5.1 3.5a3.5 3.5 0 0 0-.1 2.6 3.7 3.7 0 0 0-1 2.6c0 3.8 2.2 4.5 4.4 4.8-.5.5-.5 1-.4 1.9V18" /></svg>
              GitHub ↗
            </a>
          </div>
        </div>
        <Live className="foot-ride" aria-hidden="true">
          <svg className="foot-sun" viewBox="0 0 100 100"><circle cx="50" cy="50" r="17" /><g className="rays">{Array.from({ length: 10 }, (_, k) => <path key={k} d="M50 20V10" transform={`rotate(${k * 36} 50 50)`} />)}</g></svg>
          <div className="cloudband"><Strip art="clouds" kind="clouds" sketchOnly /></div>
          {(["far", "mid", "near"] as const).map((k) => (
            <div key={k} className={`depth depth-${k}`}><Strip art={k === "far" ? "pune-far" : `campus-${k}`} kind={k} sketchOnly /></div>
          ))}
          <div className="depth depth-road"><Strip art="road" kind="road" sketchOnly /></div>
          <Cyclist />
        </Live>
      </footer>
    </>
  );
}
