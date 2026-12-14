import Page from '../components/Page'
import Reveal from '../components/Reveal'
import { site } from '../data/site'
import { FaSwimmer, FaBasketballBall, FaMusic } from 'react-icons/fa'

// EDIT ME: this paragraph is a draft. Rewrite it in your own voice.
const WHY = 'I build software because I like turning a real problem into something people can actually use. Working on Sauti-Yo, which helps small businesses in Uganda understand their legal rights, showed me how much a well-built backend can matter to the person using it. I enjoy getting systems to work together, and I keep learning because every project and hackathon teaches me something new.'
const NEXT = 'I am looking for a role as a backend, frontend and web developer, where I can build reliable APIs and web applications, and also build and work with AI agents, as part of a team while I keep growing. I am based in Kampala, Uganda.'

const journey = [
  ['Groundbreaker Talents', 'I applied for a scholarship at Groundbreaker Talents, passed the interview and was given a place.'],
  ['Refactory Academy', 'Through Groundbreaker Talents, I studied software engineering with Python at Refactory Academy and graduated.'],
  ['Turing College', 'I then applied for Software and AI Engineering at Turing College through Groundbreaker Talents, and passed the interview.'],
]
const JOURNEY_END = 'This journey has given me confidence and proved my ability in the tech industry. I now have the skills to build and deploy backend and web projects.'

const blocks = [
  ['Backend & API Integration', 'Backend development and API integration are at the core of my work. I build the logic behind web applications in Python and Django and connect them to outside services through APIs.'],
  ['AI & Emerging Technologies', 'I am curious about artificial intelligence and emerging technologies, and how they can solve practical problems. I have worked with the Gemini API in a hackathon project.'],
  ['IoT & Embedded Systems', 'Through Groundbreaker Talents and Spiro Academy, I trained in electronics, sensors, microcontrollers and Arduino, linking software with the physical world.'],
  ['Hackathons & Teamwork', 'In 2026 I took part in many hackathons, building projects in a team and working on the frontend, the backend or API integration depending on the project. I placed second at PlayConnect and Sauti-Yo, fourth at Tuviora and sixth at NetSage.'],
  ['Volunteering', 'At Build To Shelter Africa, I contributed to Communication and Media, supporting community initiatives with creative communication.'],
]

export default function About() {
  return (
    <Page title={`About Me | ${site.name}`} desc="Bawuza Grace, a Software & AI Engineer in Kampala, Uganda, building backend and web projects with Python and Django." eyebrow="About Me" heading="Building practical technology, one solution at a time">
      <section className="container-xl about-grid">
        <Reveal className="about-photo"><div className="photo-blob small" aria-hidden="true" /><img src={site.photo} alt={site.photoAlt} loading="lazy" width="693" height="1100" /></Reveal>
        <div className="about-blocks">
          <Reveal><p className="lead-x">{WHY}</p></Reveal>
          <Reveal><article className="card-x"><h3>What I want next</h3><p className="mb-0">{NEXT}</p></article></Reveal>
          {blocks.map(([t, d], i) => <Reveal key={t} delay={i * 60}><article className="card-x"><h3>{t}</h3><p className="mb-0">{d}</p></article></Reveal>)}
        </div>
      </section>

      <section className="container-xl section-gap">
        <Reveal><h2 className="section-title">My path</h2></Reveal>
        <div className="row g-3">
          {journey.map(([t, d], i) => (
            <div className="col-md-4" key={t}>
              <Reveal delay={i * 80} className="h-100"><article className="card-x hover-lift h-100"><span className="date-badge">Step {i + 1}</span><h3>{t}</h3><p className="mb-0">{d}</p></article></Reveal>
            </div>
          ))}
        </div>
        <Reveal><p className="lead-x mt-3">{JOURNEY_END}</p></Reveal>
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
