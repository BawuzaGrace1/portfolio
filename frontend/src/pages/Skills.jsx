import Page from '../components/Page'
import Reveal from '../components/Reveal'
import { site } from '../data/site'
import { skillGroups } from '../data/skills'
export default function Skills() {
  return (
    <Page title={`Skills & Technologies | ${site.name}`} desc="Python, Django, API integration, React, SQLite, Git, IoT and embedded systems." eyebrow="Skills & Technologies" heading="Tools I use to build solutions">
      <div className="container-xl">
        {skillGroups.map((g) => (
          <section key={g.title} className="skill-group" aria-label={g.title}>
            <Reveal><h2 className="section-title sm">{g.title}</h2></Reveal>
            <div className="skill-grid">
              {g.items.map(([name, Icon], i) => (
                <Reveal key={name} delay={i * 70}><div className="skill-card" tabIndex={0}><Icon aria-hidden="true" /><span>{name}</span></div></Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Page>
  )
}
