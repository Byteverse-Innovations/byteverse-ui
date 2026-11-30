export const getOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Byteverse Innovations',
  image: 'https://byteverseinnov.com/assets/icon-only-transparent-no-buffer-BA6u--9f.png',
  '@id': 'https://byteverseinnov.com',
  url: 'https://byteverseinnov.com',
  telephone: '+1-954-261-3838',
  email: 'reach@byteverseinnov.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '2414 Scott Street',
    addressLocality: 'Hollywood',
    addressRegion: 'FL',
    postalCode: '33020',
    addressCountry: 'US'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 26.0112,
    longitude: -80.1498
  },
  areaServed: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: 26.0112,
      longitude: -80.1498
    },
    geoRadius: '50000'
  },
  priceRange: '$$',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00'
    }
  ],
  sameAs: [
    'https://github.com/Byteverse-Innovations'
  ]
})

export const getBreadcrumbSchema = (items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url
  }))
})

export const getServiceSchema = (service: {
  name: string
  description: string
  price?: string
  chargeAmount?: number
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: service.name,
  description: service.description,
  provider: {
    '@type': 'ProfessionalService',
    name: 'Byteverse Innovations'
  },
  ...(service.price && {
    offers: {
      '@type': 'Offer',
      price: service.chargeAmount || 0,
      priceCurrency: 'USD',
      description: service.price
    }
  }),
  areaServed: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: 26.0112,
      longitude: -80.1498
    },
    geoRadius: '50000'
  }
})

export const getFAQSchema = (faqs: { question: string; answer: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(faq => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer
    }
  }))
})
