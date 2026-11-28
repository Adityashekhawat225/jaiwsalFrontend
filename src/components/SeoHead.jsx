import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { getSeoMetadata } from '../seo.js'

export default function SeoHead({ path }) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    // Transfer pre-rendered tags after hydration to avoid duplicate metadata.
    document.head.querySelectorAll('[data-seo]').forEach(tag => tag.remove())
    setReady(true)
  }, [])
  if (!ready) return null
  const metadata = getSeoMetadata(path)
  return (
    <Helmet>
      <title>{metadata.title}</title>
      {metadata.meta.map(props => <meta key={props.name || props.property} {...props} />)}
      {metadata.link.map(props => <link key={props.rel} {...props} />)}
      {metadata.script.map(({ innerHTML, ...props }) => <script key={props.type} {...props}>{innerHTML}</script>)}
    </Helmet>
  )
}
