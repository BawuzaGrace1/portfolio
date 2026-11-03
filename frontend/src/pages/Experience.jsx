import Page from '../components/Page'
import Reveal from '../components/Reveal'
import { site } from '../data/site'
import { timeline, hackathons, volunteering, certificates } from '../data/experience'
import { FaTrophy, FaHandsHelping, FaCertificate } from 'react-icons/fa'
export default function Experience() {
  return (
    <Page title={`Experience & Achievements | ${site.name}`} desc="Learning journey, hackathons, volunteering and certificates." eyebrow="Experience & Achievements" heading="My learning journey & achievements">
      <section className="container-xl">
        <ol className="timeline">
          {timeline.map((t, i) => (
            <Reveal as="li" key={t.org} delay={i * 80} className="tl-item">
              <span className="tl-dot" aria-hidden="true" />
              <div className="card-x"><h3>{t.org}</h3><p className="role">{t.role}</p><ul>{t.points.map((p) => <li key={p}>{p}</li>)}</ul></div>
            </Reveal>
          ))}
        </ol>
      </section>
      <section className="container-xl section-gap">
        <Reveal><h2 className="section-title"><FaTrophy /> Hackathons</h2><p className="muted">Teamwork, collaboration, problem-solving and hands-on development.</p></Reveal>
        <div className="row g-3">{hackathons.map((h, i) => <div className="col-6 col-lg-3" key={h}><Reveal delay={i * 70} className="h-100"><div className="card-x center hover-lift h-100"><h3>{h}</h3><p className="muted mb-0">Hackathon</p></div></Reveal></div>)}</div>
      </section>
      <section className="container-xl section-gap">
        <Reveal><h2 className="section-title"><FaHandsHelping /> Volunteering</h2>
          <div className="card-x"><h3>{volunteering.org}</h3><p className="role">{volunteering.role}</p><ul>{volunteering.points.map((p) => <li key={p}>{p}</li>)}</ul></div></Reveal>
      </section>
      <section className="container-xl section-gap">
        <Reveal><h2 className="section-title"><FaCertificate /> Certificates & Achievements</h2>
          <div className="card-x"><ul className="check-list">{certificates.map((c) => <li key={c}>{c}</li>)}</ul></div></Reveal>
      </section>
    </Page>
  )
}
