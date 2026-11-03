import { useState, useEffect } from 'react'
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa'
import Page from '../components/Page'
import Reveal from '../components/Reveal'
import SmartLink from '../components/SmartLink'
import { site } from '../data/site'
import { projects } from '../data/projects'
const TBA = <em className="muted">To be added</em>
const Shot = ({ p }) => p.screenshot ? <img src={p.screenshot} alt={`Screenshot of ${p.name}`} loading="lazy" /> : <div className="shot-ph">Screenshot placeholder</div>
const Tags = ({ list }) => list.length ? <div className="chips">{list.map((t) => <span className="chip" key={t}>{t}</span>)}</div> : TBA
const Links = ({ p }) => (<div className="btn-row">
  <SmartLink href={p.github} label={`${p.name} GitHub repository`} className="btn-x btn-outline-x"><FaGithub /> GitHub</SmartLink>
  <SmartLink href={p.demo} label={`${p.name} live demo`} className="btn-x btn-primary-x"><FaExternalLinkAlt /> Live Demo</SmartLink></div>)

export default function Projects() {
  const [open, setOpen] = useState(null)
  useEffect(() => { const k = (e) => e.key === 'Escape' && setOpen(null); window.addEventListener('keydown', k); document.body.style.overflow = open ? 'hidden' : ''; return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' } }, [open])
  return (
    <Page title={`Projects | ${site.name}`} desc="Software projects featuring backend development and API integration." eyebrow="Projects" heading="Five projects built around backend & APIs">
      <section className="container-xl"><div className="row g-4">
        {projects.map((p, i) => (
          <div className="col-md-6 col-xl-4" key={p.id}><Reveal delay={i * 70} className="h-100">
            <article className="card-x project-card h-100">
              <div className="shot"><Shot p={p} /></div>
              <h3>{p.name}</h3>
              <p className="muted">{p.description || 'Project description to be added.'}</p>
              <Tags list={p.technologies} />
              <button className="btn-x btn-primary-x mt-3" onClick={() => setOpen(p)}>View details</button>
            </article>
          </Reveal></div>
        ))}
      </div></section>
      {open && (
        <div className="modal-back" onClick={() => setOpen(null)}>
          <div className="modal-x" role="dialog" aria-modal="true" aria-label={open.name} onClick={(e) => e.stopPropagation()}>
            <button className="icon-btn close" aria-label="Close details" onClick={() => setOpen(null)}><FaTimes /></button>
            <div className="shot"><Shot p={open} /></div>
            <h2>{open.name}</h2>
            <dl className="detail">
              <dt>Description</dt><dd>{open.description || TBA}</dd>
              <dt>Problem being solved</dt><dd>{open.problem || TBA}</dd>
              <dt>Technologies used</dt><dd><Tags list={open.technologies} /></dd>
              <dt>Backend implementation</dt><dd>{open.backend || TBA}</dd>
              <dt>APIs integrated</dt><dd><Tags list={open.apis} /></dd>
              <dt>My contribution</dt><dd>{open.contribution || TBA}</dd>
            </dl>
            <Links p={open} />
          </div>
        </div>
      )}
    </Page>
  )
}