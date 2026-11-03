import { Link } from 'react-router-dom'
import { pages, site } from '../data/site'
import SmartLink from './SmartLink'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-xl footer-inner">
        <div><strong className="grad-text">{site.name}</strong><p className="muted mb-0">{site.title}</p></div>
        <ul className="footer-links">{pages.map((p) => <li key={p.path}><Link to={p.path}>{p.label}</Link></li>)}</ul>
        <div className="socials">
          <SmartLink href={site.linkedin} label="LinkedIn" className="icon-btn"><FaLinkedin /></SmartLink>
          <SmartLink href={site.github} label="GitHub" className="icon-btn"><FaGithub /></SmartLink>
        </div>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  )
}
