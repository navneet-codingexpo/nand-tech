import { useEffect } from 'react'
import parse from 'html-react-parser'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import pages from './content/pages.json'
import SiteLayout from './SiteLayout.jsx'
import PageView from './PageView.jsx'

const paths = Object.keys(pages)

export default function App() {
  const location = useLocation()
  const path = location.pathname.replace(/\/+$/, '') || '/'
  const page = pages[path]

  useEffect(() => {
    document.title = page?.title || 'Page not found | Nand Advanced Technologies'
    let description = document.querySelector('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.setAttribute('name', 'description')
      document.head.append(description)
    }
    description.setAttribute('content', page?.description || '')
  }, [page])

  if (location.pathname !== '/' && location.pathname.endsWith('/')) {
    return <Navigate to={path + location.search} replace />
  }

  return (
    <SiteLayout>
      <Routes>
        {paths.map((route) => (
          <Route key={route} path={route} element={<PageView html={pages[route].html} />} />
        ))}
        <Route path="*" element={<Missing />} />
      </Routes>
    </SiteLayout>
  )
}

function Missing() {
  return parse(`
    <main id="main" class="section">
      <div class="container">
        <h1>Page not found</h1>
        <p>That page is not on the Nand Tech site.</p>
        <p><a class="btn btn-navy" href="/">Back to home</a></p>
      </div>
    </main>
  `)
}
