import Image from 'next/image';
import Reveal from '../components/Reveal';
import Spotlight from '../components/Spotlight';
import {
  SITE, MERGED_PRS_URL, experience, projects, certifications, writing, skills,
} from './data';
import { getMergedPrs, buildStats } from './github';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  url: SITE.url,
  image: `${SITE.url}/parijat.jpg`,
  email: SITE.email,
  jobTitle: 'Founding Engineer',
  worksFor: { '@type': 'Organization', name: 'Inferred' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Dr. Sudhir Chandra Sur Institute of Technology & Sports Complex' },
  address: { '@type': 'PostalAddress', addressLocality: 'Kolkata', addressCountry: 'IN' },
  sameAs: [SITE.github, SITE.linkedin],
  knowsAbout: ['Backend development', 'Python', 'Java', 'Node.js', 'Open source', 'Cloud computing', 'Machine learning'],
};

function Heading({ n, children, id }) {
  return (
    <Reveal as="div" className="sec-head">
      <span className="mono sec-n">{n}</span>
      <h2 id={id}>{children}</h2>
    </Reveal>
  );
}

export const revalidate = 86400;

export default async function Home() {
  const gh = await getMergedPrs();
  const statCards = buildStats(gh.prCount, gh.repoCount);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#main">Skip to content</a>
      <Spotlight />

      <header className="nav">
        <a href="#top" className="brand mono">pb<span>/</span><span className="sr"> Parijat Biswas, home</span></a>
        <nav aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#open-source">Open source</a>
          <a href="#projects">Projects</a>
          <a href="#credentials">Credentials</a>
          <a href="#contact" className="nav-cta">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section id="top" className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="mono eyebrow"><span className="dot" aria-hidden="true" /> Kolkata, India</p>
            <h1 id="hero-title">
              <span className="line">Parijat</span>
              <span className="line">Biswas<span className="accent">.</span></span>
            </h1>
            <p className="lede">{SITE.tagline}</p>
            <div className="actions">
              <a className="btn primary" href="#contact">Get in touch</a>
              <a className="btn" href="/Parijat-Biswas-Resume.pdf">Resume (PDF)</a>
            </div>
          </div>
          <div className="hero-photo">
            <div className="ring" aria-hidden="true" />
            <Image
              src="/parijat.jpg"
              alt="Portrait of Parijat Biswas wearing glasses, a purple shirt and a patterned tie"
              width={540}
              height={540}
              priority
              sizes="(max-width: 800px) 70vw, 380px"
            />
            <p className="mono badge">Open to internships and entry-level roles</p>
          </div>
        </section>

        <section className="stats" aria-label="Highlights">
          {statCards.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="stat">
              <p className="stat-v">{s.value}</p>
              <p className="stat-l">{s.label}</p>
              <p className="stat-n">{s.note}</p>
            </Reveal>
          ))}
        </section>

        <section id="work" className="section" aria-labelledby="work-h">
          <Heading n="01" id="work-h">Where I work</Heading>
          <ol className="timeline">
            {experience.map((e, i) => (
              <Reveal as="li" key={e.role + e.org} delay={i * 80}>
                <p className="mono when">{e.period}</p>
                <div>
                  <h3>{e.role}, <span>{e.org}</span></h3>
                  <p>{e.text}</p>
                </div>
              </Reveal>
            ))}
            <Reveal as="li" delay={240}>
              <p className="mono when">2024 to 2028</p>
              <div>
                <h3>B.Tech, Computer Science</h3>
                <p>Dr. Sudhir Chandra Sur Institute of Technology and Sports Complex. Coursework in data structures, algorithms, web development, AI and cloud computing.</p>
              </div>
            </Reveal>
          </ol>
        </section>

        <section id="open-source" className="section" aria-labelledby="oss-h">
          <Heading n="02" id="oss-h">Open source</Heading>
          <Reveal as="p" className="intro">
            I look for real bugs in libraries people depend on and send small, clean fixes. My latest merged pull requests:
          </Reveal>
          <ul className="oss">
            {gh.cards.map((o, i) => (
              <Reveal as="li" key={o.href} delay={(i % 2) * 60}>
                <a className="mono" href={o.href} rel="noopener noreferrer">{o.repo} #{o.pr}</a>
                <h3>{o.title}</h3>
                {o.merged ? <p>Merged {new Date(o.merged).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })}</p> : <p>{o.note}</p>}
              </Reveal>
            ))}
          </ul>
          <Reveal as="p" className="more">
            <a href={MERGED_PRS_URL} rel="noopener noreferrer">
              See every merged pull request on GitHub <span aria-hidden="true">&rarr;</span>
            </a>
          </Reveal>
        </section>

        <section id="projects" className="section" aria-labelledby="proj-h">
          <Heading n="03" id="proj-h">Projects</Heading>
          <div className="cards">
            {projects.map((p, i) => (
              <Reveal as="article" key={p.title} delay={(i % 3) * 70} className="card">
                <p className="mono kind">{p.kind}</p>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <a href={p.href} rel="noopener noreferrer">View on GitHub<span className="sr">, {p.title}</span> <span aria-hidden="true">&rarr;</span></a>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="blog" className="section" aria-labelledby="write-h">
          <Heading n="04" id="write-h">Blog</Heading>
          <div className="posts">
            {writing.map((w, i) => (
              <Reveal as="article" key={w.title} delay={i * 80} className="post">
                <p className="mono kind">{w.tag}</p>
                <h3><a href={w.href} rel="noopener noreferrer">{w.title}</a></h3>
                <p>{w.text}</p>
                <a className="read" href={w.href} rel="noopener noreferrer">Read on {w.tag === 'Medium' ? 'Medium' : 'LinkedIn'} <span aria-hidden="true">&rarr;</span></a>
              </Reveal>
            ))}
          </div>
          <Reveal as="p" className="more">
            <a href={`${SITE.linkedin}recent-activity/all/`} rel="noopener noreferrer">
              Read these and more on LinkedIn <span aria-hidden="true">&rarr;</span>
            </a>
          </Reveal>
        </section>

        <section id="credentials" className="section" aria-labelledby="cred-h">
          <Heading n="05" id="cred-h">Credentials and skills</Heading>
          <ul className="certs">
            {certifications.map((c, i) => (
              <Reveal as="li" key={c.name} delay={(i % 3) * 50}>
                <p className="c-name"><a href={c.href} rel="noopener noreferrer">{c.name}<span className="sr">, view credential</span></a></p>
                <p className="c-by">{c.by}</p>
                <p className="mono c-when">{c.when}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="skills">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <h3 className="mono">{group}</h3>
                <ul>{items.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </Reveal>
        </section>

        <section id="contact" className="section contact" aria-labelledby="contact-h">
          <Reveal>
            <h2 id="contact-h" className="big">Have a role, a bug, or an idea?</h2>
            <p className="intro">I am looking for internships and entry-level roles in backend, cloud and AI. Email is the fastest way to reach me.</p>
            <a className="mail mono" href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <div className="actions">
              <a className="btn" href={SITE.github} rel="noopener noreferrer">GitHub</a>
              <a className="btn" href={SITE.linkedin} rel="noopener noreferrer">LinkedIn</a>
              <a className="btn" href="/Parijat-Biswas-Resume.pdf">Resume (PDF)</a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <p className="mono">&copy; 2026 Parijat Biswas. Built with Next.js.</p>
      </footer>
    </>
  );
}
