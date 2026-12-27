
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://avenor-nu.vercel.app'
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`

export default function SEO({ title, description }) {
  const location = useLocation()

  useEffect(() => {
    const pageTitle = title
      ? `${title} | AVENOR`
      : 'AVENOR | AI Automation & IT Consulting'

    const pageDescription =
      description ||
      'AVENOR helps businesses with AI automation, intelligent agents, custom software and IT consulting.'

    const canonicalUrl = `${SITE_URL}${location.pathname}`

    document.title = pageTitle

    const setMeta = (attribute, key, content) => {
      let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      )

      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.appendChild(element)
      }

      element.setAttribute('content', content)
    }

    setMeta('name', 'description', pageDescription)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', 'AVENOR')
    setMeta('property', 'og:title', pageTitle)
    setMeta('property', 'og:description', pageDescription)
    setMeta('property', 'og:url', canonicalUrl)
    setMeta('property', 'og:image', DEFAULT_IMAGE)

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', pageTitle)
    setMeta('name', 'twitter:description', pageDescription)
    setMeta('name', 'twitter:image', DEFAULT_IMAGE)

    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    )

    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }

    canonical.setAttribute('href', canonicalUrl)
  }, [title, description, location.pathname])

  return null
}
