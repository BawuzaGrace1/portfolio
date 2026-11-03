import { Link } from 'react-router-dom'
import Page from '../components/Page'
import { pages } from '../data/site'
export default function NotFound() {
  return (
    <Page hideHeader title="Page not found | Portfolio" desc="This page could not be found.">
      <section className="container-xl notfound">
        <h1 className="grad-text">404</h1><p className="lead-x">That page doesn’t exist, but the rest of the portfolio does.</p>
        <div className="btn-row center-row"><Link to="/" className="btn-x btn-primary-x">Go Home</Link>
          {pages.slice(1).map((p) => <Link key={p.path} to={p.path} className="btn-x btn-ghost">{p.label}</Link>)}</div>
      </section>
    </Page>
  )
}
