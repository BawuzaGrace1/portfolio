import Page from '../components/Page'
import Reveal from '../components/Reveal'
import { site } from '../data/site'
import { timeline, hackathons, volunteering, certificates, mentorQuote } from '../data/experience'
import { FaTrophy, FaHandsHelping, FaCertificate, FaQuoteLeft } from 'react-icons/fa'

export default function Experience() {
  return (
    <Page title={`Experience & Achievements | ${site.name}`} desc="Learning journey, hackathon results, volunteering and certificates." eyebrow="Experience & Achievements" heading="My learning journey & achievements">
      <section className="container-xl">
        <ol className="timeline">
          {timeline.map((t, i) => (
            <Reveal as="li" key={t.org} delay={i * 80} className="tl-item">
              <span className="tl-dot" aria-hidden="true" />
              <div className="card-x">
                <span className="date-badge">{t.dates}</span>
                <h3>{t.org}</h3>
                <p className="role">{t.role}</p>
                <ul>{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="container-xl section-gap">
        <Reveal>
          <div className="card-x quote-card">
            <FaQuoteLeft aria-hidden="true" />
            <blockquote>{mentorQuote.text}</blockquote>
            <cite>{mentorQuote.name}, {mentorQuote.role}</cite>
          </div>
        </Reveal>
      </section>

      <section className="container-xl section-gap">
        <Reveal>
          <h2 className="section-title"><FaTrophy /> Hackathon achievements</h2>
          <p className="muted">Team projects built under time pressure. My role changes with the project: frontend, backend or API integration.</p>
        </Reveal>
        <div className="row g-3">
          {hackathons.map((h, i) => (
            <div className="col-md-6" key={h.name}>
              <Reveal delay={i * 70} className="h-100">
                <article className="card-x hover-lift h-100">
                  <div className="hack-top"><h3>{h.name}</h3><span className="place-badge">{h.place}</span></div>
                  <p className="role">{h.year} &middot; My role: {h.role}</p>
                  <p className="mb-0">{h.challenge}</p>
                </article>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="container-xl section-gap">
        <Reveal>
          <h2 className="section-title"><FaHandsHelping /> Volunteering</h2>
          <div className="card-x"><h3>{volunteering.org}</h3><p className="role">{volunteering.role}</p><ul>{volunteering.points.map((p) => <li key={p}>{p}</li>)}</ul></div>
        </Reveal>
      </section>

      <section className="container-xl section-gap">
        <Reveal>
          <h2 className="section-title"><FaCertificate /> Certificates & Achievements</h2>
          <div className="card-x"><ul className="check-list">{certificates.map((c) => <li key={c}>{c}</li>)}</ul></div>
        </Reveal>
      </section>
    </Page>
  )
}
