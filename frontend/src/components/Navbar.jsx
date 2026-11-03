import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'
import { pages, site } from '../data/site'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])           // close menu after navigating
  useEffect(() => { const k = (e) => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [])
  return (
    <header className="nav-wrap">
      <nav className="container-xl nav-inner" aria-label="Main navigation">
        <Link to="/" className="brand" aria-label="Home"><span className="brand-mark">&lt;/&gt;</span><span>{site.name}</span></Link>
        <button className="nav-toggle" aria-expanded={open} aria-controls="nav-links" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
        <ul id="nav-links" className={`nav-links ${open ? 'open' : ''}`}>
          {pages.map((p) => (
            <li key={p.path}><NavLink to={p.path} end={p.path === '/'} className={({ isActive }) => `nav-link-x ${isActive ? 'active' : ''}`}>{p.label}</NavLink></li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
