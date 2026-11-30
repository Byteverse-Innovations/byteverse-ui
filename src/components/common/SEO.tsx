import React from 'react'
import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string
  canonical?: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
  ogType?: string
  twitterCard?: string
  jsonLd?: object | object[]
}

const SEO: React.FC<SEOProps> = ({
  title = 'Byteverse Innovations',
  description = 'South Florida technology solutions provider specializing in web development, cloud infrastructure, IT support, and strategic technology advisory services.',
  keywords = 'web development, cloud solutions, IT support, technology consulting, South Florida, Hollywood FL',
  canonical,
  ogTitle,
  ogDescription,
  ogImage = 'https://byteverseinnov.com/assets/icon-only-transparent-no-buffer-BA6u--9f.png',
  ogType = 'website',
  twitterCard = 'summary_large_image',
  jsonLd
}) => {
  const siteUrl = 'https://byteverseinnov.com'
  const fullTitle = title === 'Byteverse Innovations' ? title : `${title} | Byteverse Innovations`
  const canonicalUrl = canonical || window.location.href

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph Tags */}
      <meta property="og:title" content={ogTitle || fullTitle} />
      <meta property="og:description" content={ogDescription || description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="Byteverse Innovations" />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={ogTitle || fullTitle} />
      <meta name="twitter:description" content={ogDescription || description} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD Structured Data */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(Array.isArray(jsonLd) ? jsonLd : [jsonLd])}
        </script>
      )}
    </Helmet>
  )
}

export default SEO
