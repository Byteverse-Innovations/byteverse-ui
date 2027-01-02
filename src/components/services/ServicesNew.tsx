import React, { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Badge, Spinner, Alert } from 'react-bootstrap'
import { Link, useSearchParams } from 'react-router-dom'
import { useListMainSiteServicesQuery } from '../../api/operations/ops'
import { DollarSign, Package, Zap, Shield, Wrench, Plus, CheckCircle2, ChevronDown } from 'lucide-react'
import SEO from '../common/SEO'
import { getOrganizationSchema, getBreadcrumbSchema } from '../../lib/structuredData'
import AddonPicker from './AddonPicker'
import PackageThumbnail, { slugFromPreviewUrl } from './previews/PackageThumbnail'
import {
  VISUAL_BUILD_PACKAGE_CATALOG,
  isVisualBuildPreviewSlug,
} from './previews/packageCatalog'
import CheckoutModal, { type CheckoutSelection } from './CheckoutModal'
import { formatMoney } from '../utils/formatMoney'
import {
  isQuoteBasedService,
  isWebsiteRepairServiceName,
  websiteRepairContactPath,
} from '../utils/websiteRepair'
import './services.scss'

type ServiceTier = {
  name: string
  price?: string | null
  chargeAmount?: number | null
  includes?: (string | null)[] | null
}

type Service = {
  id: string
  name: string
  description?: string | null
  price?: string | null
  chargeAmount?: number | null
  section?: string | null
  purchaseMode?: string | null
  rateType?: string | null
  pricingModel?: string | null
  previewUrl?: string | null
  includes?: (string | null)[] | null
  isAddOn?: boolean | null
  tiers?: any
  sortOrder?: number | null
}

// Safely parse tiers from AWSJSON (string or already-parsed object)
const parseTiers = (tiersData: any): ServiceTier[] => {
  if (!tiersData) return []
  try {
    if (typeof tiersData === 'string') {
      const parsed = JSON.parse(tiersData)
      return Array.isArray(parsed) ? parsed : []
    }
    return Array.isArray(tiersData) ? tiersData : []
  } catch {
    return []
  }
}

type ServiceCardProps = {
  service: Service
  graphqlClient: any
  onBuyNow: (selection: CheckoutSelection) => void
}

const isBuyNowService = (service: Service) =>
  service.purchaseMode === 'BUY_NOW' &&
  service.rateType !== 'PERCENT' &&
  service.rateType !== 'STARTING_AT' &&
  !isQuoteBasedService(service)

const ServiceCard: React.FC<ServiceCardProps> = ({ service, graphqlClient, onBuyNow }) => {
  const [selectedAddons, setSelectedAddons] = useState<string[]>([])
  const [selectedAddonNames, setSelectedAddonNames] = useState<string[]>([])
  const [displayTotal, setDisplayTotal] = useState('')
  
  const isPackageOrConsult = service.section === 'PACKAGES' || service.section === 'CONSULT_PACKAGES'
  const basePrice = service.chargeAmount || 0
  const quoteBased = isQuoteBasedService(service)
  const isWebsiteRepair = isWebsiteRepairServiceName(service.name)
  const buyNow = isBuyNowService(service)
  // Add-ons need a numeric base price to compute totals; omit for quote-based offers.
  const showAddonPicker = isPackageOrConsult && !!graphqlClient && buyNow && basePrice > 0
  
  const handleAddonChange = (addons: string[], addonNames: string[], total: number, display: string) => {
    setSelectedAddons(addons)
    setSelectedAddonNames(addonNames)
    setDisplayTotal(display)
  }
  
  const getActionLink = () => {
    if (isWebsiteRepair) {
      return websiteRepairContactPath(
        selectedAddons.length > 0
          ? {
              addons: selectedAddons.join(','),
              addonNames: selectedAddonNames.join(','),
              total: displayTotal,
            }
          : undefined
      )
    }
    const params = new URLSearchParams()
    params.set('service', service.name)
    if (selectedAddons.length > 0) {
      params.set('addons', selectedAddons.join(','))
      params.set('addonNames', selectedAddonNames.join(','))
      params.set('total', displayTotal)
    }
    return `/contact?${params.toString()}`
  }

  const getCtaLabel = () => {
    if (isWebsiteRepair) return 'Request 48-Hour Quote'
    if (service.isAddOn && (service.rateType === 'PERCENT' || !service.purchaseMode || service.purchaseMode === 'CONSULT')) {
      return 'Add to Package'
    }
    if (service.purchaseMode === 'CONSULT' || quoteBased) return 'Request Quote'
    if (service.purchaseMode === 'ONSITE_BOOK') return 'Book Service'
    if (service.purchaseMode === 'PLAN') return 'Get Started'
    return 'Request Quote'
  }

  const handleBuyNow = () => {
    const fallbackTotal =
      displayTotal ||
      (typeof service.chargeAmount === 'number' ? formatMoney(service.chargeAmount) : '')
    onBuyNow({
      serviceId: service.id,
      serviceName: service.name,
      addonIds: selectedAddons,
      addonNames: selectedAddonNames,
      displayTotal: fallbackTotal,
      chargeAmount: service.chargeAmount,
    })
  }
  
  const tiers = parseTiers(service.tiers)
  const previewSlug = slugFromPreviewUrl(service.previewUrl)
  // Visual build previews stay limited to starter/launch/growth/scale/commerce only.
  const showVisualPreview = !quoteBased && isVisualBuildPreviewSlug(previewSlug)

  if (tiers.length > 0) {
    return (
      <Card className="h-100 w-100 service-card service-card--catalog shadow-sm">
        <Card.Header>
          <div className="d-flex justify-content-between align-items-start">
            <Card.Title className="mb-0">{service.name}</Card.Title>
            {quoteBased && (
              <Badge bg="primary" className="ms-2">
                Quote-based
              </Badge>
            )}
          </div>
        </Card.Header>
        <Card.Body className="d-flex flex-column">
          {showVisualPreview && previewSlug && (
            <div className="mb-3">
              <PackageThumbnail slug={previewSlug} />
            </div>
          )}
          <Card.Text className="mb-3 gray-2">{service.description}</Card.Text>
          <div className="mb-3">
            {tiers.map((tier, idx) => (
              tier && (
                <div key={idx} className="service-tier">
                  <h6 className="mb-2">{tier.name}</h6>
                  {tier.price && <div className="text-primary mb-2 fs-5 fw-bold">{tier.price}</div>}
                  {tier.includes && tier.includes.length > 0 && (
                    <ul className="small mb-0">
                      {tier.includes.map((item, i) => item && <li key={i}>{item}</li>)}
                    </ul>
                  )}
                </div>
              )
            ))}
          </div>
          <div className="mt-auto">
            {showVisualPreview && service.previewUrl && (
              <Link to={service.previewUrl} className="btn btn-outline-light w-100 mb-2">
                Live Visual Preview
              </Link>
            )}
            <Link 
              to={isWebsiteRepair ? websiteRepairContactPath() : `/contact?service=${encodeURIComponent(service.name)}`}
              className="btn btn-primary w-100"
            >
              {service.purchaseMode === 'ONSITE_BOOK' ? 'Book Service' : getCtaLabel()}
            </Link>
          </div>
        </Card.Body>
      </Card>
    )
  }

  return (
    <Card className={`h-100 w-100 service-card service-card--catalog shadow-sm${quoteBased ? ' service-card--quote' : ''}`}>
      <Card.Header>
        <div className="d-flex justify-content-between align-items-start gap-2">
          <Card.Title className="mb-0">{service.name}</Card.Title>
          {quoteBased ? (
            <Badge bg="primary" className="ms-2 flex-shrink-0">
              Quote-based
            </Badge>
          ) : (
            service.rateType && service.rateType !== 'FLAT' && service.rateType !== 'STARTING_AT' && (
              <Badge bg="primary" className="ms-2">
                {service.rateType === 'HOURLY' && 'Hourly'}
                {service.rateType === 'MONTHLY' && 'Monthly'}
                {service.rateType === 'PERCENT' && (service.price || '+%')}
                {service.rateType === 'PER_UNIT' && (service.price || 'per unit')}
              </Badge>
            )
          )}
        </div>
      </Card.Header>
      <Card.Body className="d-flex flex-column">
        {showVisualPreview && previewSlug && (
          <div className="mb-3">
            <PackageThumbnail slug={previewSlug} />
          </div>
        )}
        <Card.Text className="mb-3 gray-2">{service.description}</Card.Text>

        {service.includes && service.includes.length > 0 && (
          <div className="mb-3 service-includes">
            <h6 className="mb-2">What's Included:</h6>
            <ul className="small">
              {service.includes.map((item, idx) => item && <li key={idx}>{item}</li>)}
            </ul>
          </div>
        )}
        
        {showAddonPicker && (
          <AddonPicker
            serviceId={service.id}
            packagePrice={basePrice}
            packageRateType={service.rateType}
            graphqlClient={graphqlClient}
            onSelectionChange={handleAddonChange}
          />
        )}

        <div className="mt-auto">
          {displayTotal && (
            <div className="text-center mb-2">
              <strong className="text-primary">Total: {displayTotal}</strong>
            </div>
          )}
          {quoteBased ? (
            <div className="service-quote-meta mb-3">
              <div className="d-flex align-items-center mb-2">
                <DollarSign size={20} className="text-primary me-2" />
                <h5 className="service-price mb-0">{service.price || 'Quote-based'}</h5>
              </div>
              {isWebsiteRepair && (
                <p className="service-quote-sla mb-0">
                  <strong>48-Hour Quote Turnaround</strong>
                  {' '}once access and permissions to the website&apos;s internal services/functions are arranged.
                </p>
              )}
            </div>
          ) : (
            service.price && !displayTotal && (
              <div className="d-flex align-items-center mb-3">
                <DollarSign size={20} className="text-primary me-2" />
                <h5 className="service-price mb-0">{service.price}</h5>
              </div>
            )
          )}
          {showVisualPreview && service.previewUrl && (
            <Link to={service.previewUrl} className="btn btn-outline-light w-100 mb-2">
              Live Visual Preview
            </Link>
          )}
          {buyNow ? (
            <button type="button" className="btn btn-primary w-100" onClick={handleBuyNow}>
              Buy Now
            </button>
          ) : (
            <Link 
              to={getActionLink()}
              className="btn btn-primary w-100"
            >
              {getCtaLabel()}
            </Link>
          )}
        </div>
      </Card.Body>
    </Card>
  )
}

const ServicesNew: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [graphqlClient, setGraphqlClient] = useState<any>(null)
  const [servicesBySection, setServicesBySection] = useState<{ [key: string]: Service[] }>({})
  const [checkoutSelection, setCheckoutSelection] = useState<CheckoutSelection | null>(null)
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false)
  const [addonsSectionOpen, setAddonsSectionOpen] = useState(false)
  const { data, isLoading, isError, error } = useListMainSiteServicesQuery(graphqlClient)

  useEffect(() => {
    if (searchParams.get('checkout') === 'success') {
      setShowCheckoutSuccess(true)
      const next = new URLSearchParams(searchParams)
      next.delete('checkout')
      setSearchParams(next, { replace: true })
    }
  }, [searchParams, setSearchParams])

  useEffect(() => {
    const fetchGraphqlClient = async () => {
      const graphqlClientModule = await import('../../api/clients/graphql-client.mjs')
      setGraphqlClient(graphqlClientModule.default)
    }
    fetchGraphqlClient()
  }, [])

  useEffect(() => {
    if (isError && error) {
      console.error('Error loading services:', error)
    }
  }, [isError, error])

  useEffect(() => {
    if (data?.listMainSiteServices) {
      const services = (data.listMainSiteServices as Service[]).filter(s => s && s.id && s.name)
      const grouped: { [key: string]: Service[] } = {}
      
      services.forEach(service => {
        // Group add-ons separately
        if (service.isAddOn || service.section === 'ADDONS') {
          if (!grouped['ADDONS']) {
            grouped['ADDONS'] = []
          }
          grouped['ADDONS'].push(service)
        } else {
          const section = service.section || null
          if (section) {
            if (!grouped[section]) {
              grouped[section] = []
            }
            grouped[section].push(service)
          }
        }
      })

      Object.keys(grouped).forEach(section => {
        grouped[section].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
      })

      setServicesBySection(grouped)
    }
  }, [data])

  const getSectionIcon = (section: string) => {
    switch (section) {
      case 'PACKAGES': return <Package size={24} />
      case 'CONSULT_PACKAGES': return <Shield size={24} />
      case 'PLANS': return <Zap size={24} />
      case 'ONSITE': return <Wrench size={24} />
      case 'ADDONS': return <Plus size={24} />
      default: return <Package size={24} />
    }
  }

  const getSectionTitle = (section: string) => {
    switch (section) {
      case 'PACKAGES': return 'Web & Development Packages'
      case 'CONSULT_PACKAGES': return 'Consultation Packages'
      case 'PLANS': return 'Ongoing Care & Advisory Plans'
      case 'ONSITE': return 'On-Site Services'
      case 'ADDONS': return 'Add-ons'
      default: return section
    }
  }

  const getSectionDescription = (section: string) => {
    switch (section) {
      case 'PACKAGES': return 'Complete website and development solutions you can purchase directly'
      case 'CONSULT_PACKAGES': return 'Custom consultation packages tailored to your needs'
      case 'PLANS': return 'Monthly plans for ongoing support and strategic guidance'
      case 'ONSITE': return 'Expert on-site IT support and services'
      case 'ADDONS': return 'Enhance any package with additional features and services'
      default: return ''
    }
  }

  const sectionOrder = ['PACKAGES', 'CONSULT_PACKAGES', 'PLANS', 'ONSITE', 'ADDONS']

  const services = Object.values(servicesBySection).flat()
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'itemListElement': services.map((service, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'item': {
        '@type': 'Service',
        'name': service.name,
        'description': service.description,
        'provider': {
          '@type': 'Organization',
          'name': 'Byteverse Innovations'
        },
        ...(service.price && { 'offers': {
          '@type': 'Offer',
          'price': service.chargeAmount?.toString() || service.price.replace(/[^0-9.]/g, ''),
          'priceCurrency': 'USD'
        }})
      }
    }))
  }

  const jsonLd = [
    getOrganizationSchema(),
    getBreadcrumbSchema([
      { name: 'Home', url: 'https://byteverseinnov.com/' },
      { name: 'Services', url: 'https://byteverseinnov.com/services' }
    ]),
    itemListSchema
  ]

  return (
    <>
      <SEO
        title="Our Services - Web Development, IT Support & Consulting"
        description="Explore Byteverse Innovations' comprehensive technology services: web development packages, IT consulting, ongoing care plans, and on-site support in South Florida."
        canonical="https://byteverseinnov.com/services"
        jsonLd={jsonLd}
      />
      <Container fluid className="py-0 site-page services-page">
      <Row className="mb-0">
        <Col className="d-flex flex-row align-items-center justify-content-center page-hero-wrap px-3 px-md-4 px-lg-5">
          <div className="d-flex flex-column text-center page-hero">
            <h1 className="page-hero__title">Our Services</h1>
            <p className="page-hero__lead mb-0 gray-2">
              Comprehensive technology solutions tailored to your business needs.
              From concept to deployment, we're here to bring your ideas to life.
            </p>
          </div>
        </Col>
      </Row>

      <div className="section-break" aria-hidden="true">
        <span className="section-break__diamond" />
      </div>

      <div className="page-main px-3 px-md-4 px-lg-5">
        {showCheckoutSuccess && (
          <Row className="justify-content-center mb-4">
            <Col md={10} lg={8}>
              <Alert
                variant="success"
                className="services-checkout-success d-flex align-items-start gap-3"
                dismissible
                onClose={() => setShowCheckoutSuccess(false)}
              >
                <CheckCircle2 size={28} className="flex-shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <Alert.Heading className="h5 mb-1">Thank you — payment received</Alert.Heading>
                  <p className="mb-0">
                    Dominique and the Byteverse team will follow up shortly to kick things off.
                    A receipt from Square should arrive in your email.
                  </p>
                </div>
              </Alert>
            </Col>
          </Row>
        )}

        {isLoading && (
          <Row className="justify-content-center">
            <Col className="text-center">
              <Spinner animation="border" role="status" variant="primary">
                <span className="visually-hidden">Loading...</span>
              </Spinner>
              <p className="mt-3 gray-2">Loading services...</p>
            </Col>
          </Row>
        )}

        {!isLoading && isError && Object.keys(servicesBySection).length === 0 && (
          <Row className="justify-content-center mb-4">
            <Col md={8}>
              <Alert variant="warning">
                <Alert.Heading>Live pricing temporarily unavailable</Alert.Heading>
                <p className="mb-0">
                  {(error instanceof Error ? error.message : 'Failed to load services from the catalog.').replace(/\.*$/, '')}.
                  {' '}You can still explore interactive visual previews for every package below.
                </p>
              </Alert>
            </Col>
          </Row>
        )}

        {!isLoading && (Object.keys(servicesBySection).length > 0 || isError) && (
          <div className="fade-in">
            {Object.keys(servicesBySection).length > 0 && sectionOrder.map(sectionKey => {
              const services = servicesBySection[sectionKey]
              if (!services || services.length === 0) return null

              const isAddonsSection = sectionKey === 'ADDONS'
              const panelId = `services-section-${sectionKey.toLowerCase()}`

              return (
                <div
                  key={sectionKey}
                  className={`mb-5${isAddonsSection ? ` services-section-accordion${addonsSectionOpen ? ' is-open' : ''}` : ''}`}
                >
                  {isAddonsSection ? (
                    <div className="page-section-intro text-center mx-auto mb-4">
                      <button
                        type="button"
                        className="services-section-accordion__trigger"
                        aria-expanded={addonsSectionOpen}
                        aria-controls={panelId}
                        onClick={() => setAddonsSectionOpen((open) => !open)}
                      >
                        <span className="services-section-accordion__heading">
                          <span className="text-primary services-section-accordion__icon">
                            {getSectionIcon(sectionKey)}
                          </span>
                          <h2 className="page-section-heading mb-0">
                            {getSectionTitle(sectionKey)}
                          </h2>
                          <Badge bg="primary" pill className="services-section-accordion__badge">
                            {services.length} {services.length === 1 ? 'item' : 'items'}
                          </Badge>
                        </span>
                        <ChevronDown
                          size={22}
                          className="services-section-accordion__chevron"
                          aria-hidden="true"
                        />
                      </button>
                      <p className="page-section-lead gray-2 mb-0 mt-2">
                        {getSectionDescription(sectionKey)}
                      </p>
                    </div>
                  ) : (
                    <div className="page-section-intro text-center mx-auto mb-4">
                      <div className="d-flex align-items-center justify-content-center mb-2">
                        <span className="text-primary me-2">{getSectionIcon(sectionKey)}</span>
                        <h2 className="page-section-heading mb-0">
                          {getSectionTitle(sectionKey)}
                        </h2>
                      </div>
                      <p className="page-section-lead gray-2 mb-0">
                        {getSectionDescription(sectionKey)}
                      </p>
                    </div>
                  )}

                  <div
                    id={isAddonsSection ? panelId : undefined}
                    className={isAddonsSection ? 'services-section-accordion__panel' : undefined}
                    role={isAddonsSection ? 'region' : undefined}
                    aria-label={isAddonsSection ? 'Full add-ons catalog' : undefined}
                    aria-hidden={isAddonsSection ? !addonsSectionOpen : undefined}
                    inert={isAddonsSection && !addonsSectionOpen ? true : undefined}
                  >
                    <div className={isAddonsSection ? 'services-section-accordion__panel-inner' : undefined}>
                      <Row className="g-4 mb-4 align-items-start">
                        {services.map(service => (
                          <Col lg={4} md={6} sm={12} key={service.id} className="d-flex">
                            <ServiceCard
                              service={service}
                              graphqlClient={graphqlClient}
                              onBuyNow={setCheckoutSelection}
                            />
                          </Col>
                        ))}
                      </Row>
                    </div>
                  </div>

                  <div className="section-break section-break--flip" aria-hidden="true">
                    <span className="section-break__diamond" />
                  </div>
                </div>
              )
            })}

            {isError && Object.keys(servicesBySection).length === 0 && (
              <div className="mb-5">
                <div className="page-section-intro text-center mx-auto mb-4">
                  <div className="d-flex align-items-center justify-content-center mb-2">
                    <span className="text-primary me-2"><Package size={24} /></span>
                    <h2 className="page-section-heading mb-0">
                      Visual Package Previews
                    </h2>
                  </div>
                  <p className="page-section-lead gray-2 mb-0">
                    Browse interactive mockups for every Byteverse package while catalog pricing reconnects.
                  </p>
                </div>
                <Row className="g-4 mb-4">
                  {VISUAL_BUILD_PACKAGE_CATALOG.map((pkg) => (
                    <Col lg={4} md={6} sm={12} key={pkg.slug} className="d-flex">
                      <Card className="h-100 w-100 service-card service-card--catalog shadow-sm">
                        <Card.Header>
                          <Card.Title className="mb-0">{pkg.name}</Card.Title>
                        </Card.Header>
                        <Card.Body className="d-flex flex-column">
                          <div className="mb-3">
                            <PackageThumbnail slug={pkg.slug} />
                          </div>
                          <Card.Text className="mb-3 gray-2">{pkg.description}</Card.Text>
                          <div className="mt-auto">
                            <Link to={pkg.previewUrl} className="btn btn-outline-light w-100 mb-2">
                              Live Visual Preview
                            </Link>
                            <Link
                              to={`/contact?service=${encodeURIComponent(pkg.name)}`}
                              className="btn btn-primary w-100"
                            >
                              Get Started
                            </Link>
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </div>
            )}

            <Row className="mb-0 section-fade-in page-cta-row">
              <Col lg={8} className="mx-auto text-center">
                <h2 className="page-section-heading">Need Something Custom?</h2>
                <p className="page-section-lead gray-2 mb-3">
                  Every project is unique. Let's discuss your specific requirements and create a tailored solution.
                </p>
                <div className="d-flex flex-column flex-md-row gap-3 justify-content-center">
                  <Link className="btn btn-primary btn-lg" to="/contact">
                    Get a Custom Quote
                  </Link>
                  <Link className="btn btn-outline-light btn-lg cta-btn-secondary" to="/about">
                    Learn About Us
                  </Link>
                </div>
              </Col>
            </Row>
          </div>
        )}
      </div>

      <CheckoutModal
        show={!!checkoutSelection}
        selection={checkoutSelection}
        onHide={() => setCheckoutSelection(null)}
      />
    </Container>
    </>
  )
}

export default ServicesNew
