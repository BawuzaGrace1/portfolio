import { useState } from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa'
import Page from '../components/Page'
import Reveal from '../components/Reveal'
import SmartLink from '../components/SmartLink'
import { site } from '../data/site'
// Set VITE_API_URL in frontend/.env.production to your deployed Django URL (no trailing slash).

const empty = { name: '', email: '', subject: '', message: '' }
export default function Contact() {
  const [f, setF] = useState(empty); const [state, setState] = useState({ s: 'idle', msg: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
    async function submit(e) {
    e.preventDefault(); setState({ s: 'sending', msg: '' })
    try {
      const r = await fetch('https://formspree.io/f/xdeebbdk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...f, _subject: f.subject }),
      })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(d.errors?.[0]?.message || 'Sorry, your message didn’t go through. Please try again, or email me using the address on this page.')
      setF(empty); setState({ s: 'ok', msg: 'Thank you! Your message has been sent. I’ll reply as soon as I can.' })
    } catch (err) { setState({ s: 'err', msg: err.message === 'Failed to fetch' ? 'Sorry, your message didn’t go through. Please try again, or email me using the address on this page.' : err.message }) }
  }
  const ph = (v, t) => v || `[${t} to be added]`
  return (
    <Page title={`Contact Me | ${site.name}`} desc="Get in touch about software engineering opportunities." eyebrow="Contact Me" heading="Let’s build something together">
      <section className="container-xl"><div className="row g-4">
        <div className="col-lg-5"><Reveal className="h-100"><div className="card-x contact-info h-100">
          <h3>Contact details</h3>
          <p><FaEnvelope /> {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : ph('', 'Email address')}</p>
          <div className="socials">
            <SmartLink href={site.linkedin} label="LinkedIn" className="icon-btn"><FaLinkedin /></SmartLink>
            <SmartLink href={site.github} label="GitHub" className="icon-btn"><FaGithub /></SmartLink>
          </div>
          <p><FaPhone /> {ph(site.phone, 'Phone number')}</p>
          <p><FaMapMarkerAlt /> {ph(site.location, 'City, Country')}</p>
        </div></Reveal></div>
        <div className="col-lg-7"><Reveal delay={80}>
          <form className="card-x" onSubmit={submit}>
            <div className="row g-3">
              <div className="col-md-6"><label htmlFor="name">Full name</label><input id="name" required maxLength={120} value={f.name} onChange={set('name')} /></div>
              <div className="col-md-6"><label htmlFor="email">Email</label><input id="email" type="email" required value={f.email} onChange={set('email')} /></div>
              <div className="col-12"><label htmlFor="subject">Subject</label><input id="subject" required maxLength={200} value={f.subject} onChange={set('subject')} /></div>
              <div className="col-12"><label htmlFor="message">Message</label><textarea id="message" rows="6" required maxLength={5000} value={f.message} onChange={set('message')} /></div>
            </div>
            <button className="btn-x btn-primary-x mt-3" disabled={state.s === 'sending'}>{state.s === 'sending' ? 'Sending…' : 'Send Message'}</button>
            <p role="status" aria-live="polite" className={`form-msg ${state.s}`}>{state.msg}</p>
          </form>
        </Reveal></div>
      </div></section>
    </Page>
  )
}
