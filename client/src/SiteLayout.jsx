import { useEffect, useMemo } from 'react'
import parse from 'html-react-parser'
import { useLocation, useNavigate } from 'react-router-dom'
import { getFooterHTML, getHeaderHTML } from '../../src/layout.js'
import { initNav } from '../../src/nav.js'
import { applyCloudinaryImages } from './lib/enquiries.js'

export default function SiteLayout({ children }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const path = pathname.replace(/\/+$/, '') || '/'
  const header = useMemo(() => parse(getHeaderHTML(path)), [path])
  const footer = useMemo(() => parse(getFooterHTML()), [])

  useEffect(() => {
    const stopNav = initNav()
    applyCloudinaryImages()
    return () => stopNav?.()
  }, [path])

  function onClick(event) {
    const anchor = event.target.closest?.('a')
    if (!anchor) return
    if (anchor.target === '_blank' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const href = anchor.getAttribute('href')
    if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) {
      return
    }
    event.preventDefault()
    navigate(href)
  }

  return (
    <div onClick={onClick}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {header}
      {children}
      {footer}
    </div>
  )
}
