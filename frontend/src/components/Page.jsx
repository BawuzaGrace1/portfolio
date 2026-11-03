import { useEffect } from 'react'
import PageNav from './PageNav'
import Reveal from './Reveal'
// Shared page wrapper: SEO title/description, heading and prev/next navigation.
export default function Page({ title, desc, eyebrow, heading, children, hideHeader }) {
  useEffect(() => {
    document.title = title
    let m = document.querySelector('meta[name="description"]')
    if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m) }
    m.content = desc
  }, [title, desc])
  return (
    <>
      {!hideHeader && (
        <header className="container-xl page-head">
          <Reveal><span className="eyebrow">{eyebrow}</span><h1>{heading}</h1></Reveal>
        </header>
      )}
      {children}
      <PageNav />
    </>
  )
}
