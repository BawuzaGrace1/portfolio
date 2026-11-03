import Page from '../components/Page'
import Reveal from '../components/Reveal'
import { site } from '../data/site'
import { FaSwimmer, FaBasketballBall, FaMusic } from 'react-icons/fa'
const blocks = [
  ['Software & AI Engineering', 'I work as a Software and AI Engineer, with training through Refactory Academy and Turing College. I enjoy turning concepts into reliable, well-structured software.'],
  ['Backend & API Integration', 'Backend development and API integration are at the core of my work. I’ve contributed to five software projects, building the logic behind them with Python and connecting services together.'],
  ['AI & Emerging Technologies', 'I’m curious about artificial intelligence and emerging technologies, and how they can be applied to real, practical problems.'],
  ['IoT & Embedded Systems', 'Through Groundbreaker Talents and Spiro Academy I explored electronics, sensors, microcontrollers and Arduino, linking software with the physical world.'],
  ['Hackathons & Teamwork', 'I’ve taken part in hackathons (PlayConnect, Sauti-Yo, NetSage and Tuviora), collaborating to build working solutions.'],
  ['Volunteering', 'At Build To Shelter Africa I contributed to Communication and Media, supporting community initiatives with creative communication.'],
]
export default function About() {
  return (
    <Page title={`About Me | ${site.name}`} desc="Background of a Software & AI Engineer in backend development, API integration, AI and IoT." eyebrow="About Me" heading="Building practical technology, one solution at a time">
      <section className="container-xl about-grid">
        <Reveal className="about-photo"><div className="photo-blob small" aria-hidden="true" /><img src={site.photo} alt={site.photoAlt} loading="lazy" width="693" height="1100" /></Reveal>
        <div className="about-blocks">
          <Reveal><p className="lead-x">I’m a Software and AI Engineer who enjoys learning new technologies, solving problems and developing practical solutions. Continuous learning keeps my work moving forward.</p></Reveal>
          {blocks.map(([t, d], i) => <Reveal key={t} delay={i * 60}><article className="card-x"><h3>{t}</h3><p>{d}</p></article></Reveal>)}
        </div>
      </section>
      <section className="container-xl beyond">
        <Reveal><div className="card-x beyond-card">
          <h2>Beyond Technology</h2>
          <p>Away from the keyboard, I play netball, swim and dance. They keep me active and build teamwork, discipline, creativity and resilience.</p>
<div className="chips"><span className="chip"><FaBasketballBall /> Netball</span><span className="chip"><FaSwimmer /> Swimming</span><span className="chip"><FaMusic /> Dancing</span></div>
        </div></Reveal>
      </section>
    </Page>
  )
}
