import { Link } from 'react-router-dom'
import { FaLinkedin, FaGithub, FaDownload } from 'react-icons/fa'
import Page from '../components/Page'
import SmartLink from '../components/SmartLink'
import { site } from '../data/site'
export default function Home() {
  return (
    <Page hideHeader title={`${site.name} | ${site.title}`} desc={site.headline}>
      <section className="container-xl hero">
        <div className="hero-text">
          <span className="eyebrow">Hello, I’m</span>
          <h1 className="hero-name">{site.name}</h1>
          <p className="hero-title grad-text">{site.title}</p>
          <p className="hero-headline">{site.headline}</p>
          <p className="lead-x">{site.intro}</p>
          <div className="btn-row">
            <Link to="/projects" className="btn-x btn-primary-x">Explore My Projects</Link>
            <Link to="/contact" className="btn-x btn-outline-x">Contact Me</Link>
            <SmartLink href={site.cv} label="Download my CV" className="btn-x btn-ghost" download><FaDownload /> Download My CV</SmartLink>
          </div>
          <div className="socials">
            <SmartLink href={site.linkedin} label="LinkedIn" className="icon-btn"><FaLinkedin /></SmartLink>
            <SmartLink href={site.github} label="GitHub" className="icon-btn"><FaGithub /></SmartLink>
          </div>
        </div>
        <div className="hero-photo">
          <div className="photo-blob" aria-hidden="true" />
          <img src={site.photo} alt={site.photoAlt} width="693" height="1100" />
        </div>
      </section>
    </Page>
  )
}
