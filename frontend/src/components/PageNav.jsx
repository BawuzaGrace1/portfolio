import { Link, useLocation } from 'react-router-dom'
import { FaArrowLeft, FaArrowRight, FaHome } from 'react-icons/fa'
import { pages } from '../data/site'
// Previous / Home / Next links at the bottom of every page.
export default function PageNav() {
  const { pathname } = useLocation()
  const i = pages.findIndex((p) => p.path === pathname)
  if (i < 0) return null
  const prev = pages[i - 1], next = pages[i + 1]
  return (
    <nav className="container-xl page-nav" aria-label="Page navigation">
      {prev ? <Link className="btn-x btn-ghost" to={prev.path}><FaArrowLeft /> {prev.label}</Link> : <span />}
      {i !== 0 ? <Link className="btn-x btn-ghost" to="/"><FaHome /> Home</Link> : <span />}
      {next ? <Link className="btn-x btn-primary-x" to={next.path}>{next.label} <FaArrowRight /></Link> : <span />}
    </nav>
  )
}
