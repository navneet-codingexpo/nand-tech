import { useEffect, useMemo, useRef } from 'react'
import parse from 'html-react-parser'
import { bindForms } from './behaviors/forms.js'
import { bindSliders } from './behaviors/sliders.js'

export default function PageView({ html }) {
  const ref = useRef(null)
  const content = useMemo(() => parse(html), [html])

  useEffect(() => {
    const root = ref.current
    if (!root) return undefined
    bindForms(root)
    return bindSliders(root)
  }, [html])

  return (
    <div ref={ref} style={{ display: 'contents' }}>
      {content}
    </div>
  )
}
