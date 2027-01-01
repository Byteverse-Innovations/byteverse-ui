import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import {
  Package,
  Rocket,
  TrendingUp,
  Cloud,
  ShoppingCart,
  HeartPulse,
  ShieldCheck,
  Wrench,
  ExternalLink,
  ArrowRight,
  Check
} from 'lucide-react'
import './home.scss'
import { Link } from 'react-router-dom'
import SEO from '../common/SEO'
import { getOrganizationSchema, getBreadcrumbSchema } from '../../lib/structuredData'

const packages = [
  {
    name: 'Starter',
    blurb: 'Essential 6-page site to establish your online presence.',
    preview: '/preview/starter',
    Icon: Package
  },
  {
    name: 'Launch',
    blurb: 'Custom design, up to 10 pages, blog, and SEO.',
    preview: '/preview/launch',
    Icon: Rocket
  },
  {
    name: 'Growth',
    blurb: 'CRM, automation, and workflows that scale with you.',
    preview: '/preview/growth',
    Icon: TrendingUp
  },
  {
    name: 'Scale',
    blurb: 'Cloud infrastructure, DevOps, and security hardening.',
    preview: '/preview/scale',
    Icon: Cloud
  },
  {
    name: 'Commerce',
    blurb: 'E-commerce and custom builds built around your brand.',
    preview: '/preview/commerce',
    Icon: ShoppingCart
  }
] as const

const entryOffers = [
  {
    name: 'Byteverse Care',
    price: 'From $150/mo',
    blurb: 'Hosting, updates, backups, and support that keeps you running.',
    preview: '/preview/care',
    Icon: HeartPulse,
    highlight: true
  },
  {
    name: 'Audits & Consults',
    price: 'Low-friction start',
    blurb: 'Security and tech audits with a clear remediation roadmap.',
    preview: '/preview/audit',
    Icon: ShieldCheck,
    highlight: false
  },
  {
    name: 'On-Site IT / Tech',
    price: 'Book a visit',
    blurb: 'Networks, POS, repairs, and hands-on support at your location.',
    preview: '/preview/onsite',
    Icon: Wrench,
    highlight: false
  }
] as const

const renderPackageCard = (
  item: (typeof packages)[number],
  staggerIndex: number
) => {
  const { name, blurb, preview, Icon } = item
  return (
    <Col lg={4} md={6} sm={12} key={name} className={`card-stagger card-stagger--${staggerIndex}`}>
      <article className="home-offer h-100 service-card">
        <div className="home-offer__icon card-icon" aria-hidden="true">
          <Icon size={28} strokeWidth={1.5} />
        </div>
        <h3 className="home-offer__title text-white">{name}</h3>
        <p className="home-offer__blurb gray-2 mb-3">{blurb}</p>
        <div className="home-offer__actions mt-auto d-flex flex-column flex-sm-row gap-2">
          <Link to={preview} className="btn btn-outline-light btn-sm">
            Live preview
            <ExternalLink size={14} className="ms-1" aria-hidden="true" />
          </Link>
          <Link to="/services" className="btn btn-primary btn-sm">
            See in catalog
          </Link>
        </div>
      </article>
    </Col>
  )
}

const Home: React.FC = () => {
  const jsonLd = [
    getOrganizationSchema(),
    getBreadcrumbSchema([
      { name: 'Home', url: 'https://byteverseinnov.com/' }
    ])
  ]

  return (
    <>
      <SEO
        title="Byteverse Innovations - South Florida Technology Solutions"
        description="Explore Byteverse packages, Byteverse Care from $150/mo, audits, and on-site IT. Preview live templates and buy through our services catalog in South Florida."
        keywords="web development South Florida, Byteverse Care, website packages, IT support Florida, technology consulting, live website previews, Hollywood FL"
        canonical="https://byteverseinnov.com/"
        jsonLd={jsonLd}
      />
      <Container fluid className="py-0 site-page home-page">
        {/* Hero */}
        <div className="px-3 px-md-4 px-lg-5">
          <Row className="mb-0">
            <Col className="d-flex flex-row align-items-center justify-content-start page-hero-wrap">
              <div className="d-flex flex-column page-hero page-hero--start home-hero">
                <p className="page-section-kicker home-kicker mb-2 hero-kicker">Byteverse Innovations</p>
                <h1 className="page-hero__title text-white hero-text">
                  Packages &amp; plans that turn visitors into working systems
                </h1>
                <p className="page-hero__lead gray-2 hero-subtitle mb-4">
                  Clear website packages, Byteverse Care from $150/mo, audits, and on-site IT—
                  with live previews so you know exactly what you&apos;re buying.
                </p>
                <div className="hero-button d-flex flex-column flex-sm-row gap-3 align-items-stretch align-items-sm-center">
                  <Link className="btn btn-primary btn-lg" to="/services">
                    View Packages &amp; Plans
                    <ArrowRight size={18} className="ms-2" aria-hidden="true" />
                  </Link>
                  <Link className="btn btn-outline-light btn-lg cta-btn-secondary" to="/preview/care">
                    Start with Care · $150/mo
                  </Link>
                </div>
                <p className="home-hero__quick gray-2 mt-3 mb-0">
                  Prefer a quick win?{' '}
                  <Link to="/preview/audit" className="home-inline-link">
                    Preview an audit
                  </Link>
                  {' '}or{' '}
                  <Link to="/services" className="home-inline-link">
                    browse the full catalog
                  </Link>
                  .
                </p>
              </div>
            </Col>
          </Row>
        </div>

        <div className="section-break" aria-hidden="true">
          <span className="section-break__diamond" />
        </div>

        <div className="page-main px-3 px-md-4 px-lg-5">
          {/* Packages showcase */}
          <Row className="mb-2 section-fade-in">
            <Col lg={12}>
              <p className="page-section-kicker home-kicker mb-0">Packages</p>
              <h2 className="page-section-heading text-start text-white mb-2">
                Core website &amp; build packages
              </h2>
              <p className="page-section-lead page-section-lead--start gray-2 mb-4">
                Open a live preview template, then jump into the catalog to configure add-ons and get started.
              </p>
            </Col>
          </Row>

          <Row className="g-3 g-md-4 mb-2">
            {packages.slice(0, 3).map((item, index) => renderPackageCard(item, index + 1))}
          </Row>
          <Row className="g-3 g-md-4 mb-2 justify-content-lg-center">
            {packages.slice(3).map((item, index) => renderPackageCard(item, index + 4))}
          </Row>

          <div className="section-break section-break--flip" aria-hidden="true">
            <span className="section-break__diamond" />
          </div>

          {/* Entry offers + onsite */}
          <Row className="mb-2 section-fade-in">
            <Col lg={12}>
              <p className="page-section-kicker home-kicker mb-0">Plans &amp; quick wins</p>
              <h2 className="page-section-heading text-start text-white mb-2">
                Start small, stay supported
              </h2>
              <p className="page-section-lead page-section-lead--start gray-2 mb-4">
                Low-friction entry points when you need care, clarity, or someone on-site—without a full rebuild.
              </p>
            </Col>
          </Row>

          <Row className="g-3 g-md-4 mb-2">
            {entryOffers.map(({ name, price, blurb, preview, Icon, highlight }, index) => (
              <Col lg={4} md={6} sm={12} key={name} className={`card-stagger card-stagger--${index + 1}`}>
                <article className={`home-offer home-offer--entry h-100 service-card${highlight ? ' home-offer--featured' : ''}`}>
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <div className="home-offer__icon card-icon" aria-hidden="true">
                      <Icon size={28} strokeWidth={1.5} />
                    </div>
                    <span className="home-offer__price">{price}</span>
                  </div>
                  <h3 className="home-offer__title text-white">{name}</h3>
                  <p className="home-offer__blurb gray-2 mb-3">{blurb}</p>
                  <div className="home-offer__actions mt-auto d-flex flex-column flex-sm-row gap-2">
                    <Link to={preview} className="btn btn-outline-light btn-sm">
                      Live preview
                      <ExternalLink size={14} className="ms-1" aria-hidden="true" />
                    </Link>
                    <Link to="/services" className="btn btn-primary btn-sm">
                      View plans
                    </Link>
                  </div>
                </article>
              </Col>
            ))}
          </Row>

          <div className="section-break" aria-hidden="true">
            <span className="section-break__diamond" />
          </div>

          {/* Why + path */}
          <Row className="mb-4 section-fade-in align-items-start">
            <Col lg={6} className="mb-4 mb-lg-0">
              <p className="page-section-kicker home-kicker mb-0">Why Byteverse</p>
              <h2 className="page-section-heading text-white mb-3">
                Built for natural buy flow—not lead hunting
              </h2>
              <p className="page-section-lead page-section-lead--start gray-2 mb-3">
                Land on a package, open the live preview, pick add-ons on Services, then contact us with your selection already in hand.
              </p>
              <ul className="why-byteverse-list mb-0">
                <li>
                  <Check size={20} strokeWidth={2.5} className="why-byteverse-check me-2" aria-hidden="true" />
                  Transparent packages and monthly plans
                </li>
                <li>
                  <Check size={20} strokeWidth={2.5} className="why-byteverse-check me-2" aria-hidden="true" />
                  Interactive live previews for every core offer
                </li>
                <li>
                  <Check size={20} strokeWidth={2.5} className="why-byteverse-check me-2" aria-hidden="true" />
                  Care, audits, and on-site when you need a quick win
                </li>
                <li>
                  <Check size={20} strokeWidth={2.5} className="why-byteverse-check me-2" aria-hidden="true" />
                  South Florida team that speaks human, not robot
                </li>
              </ul>
            </Col>
            <Col lg={6}>
              <div className="home-path">
                <p className="page-section-kicker home-kicker mb-2">How it works</p>
                <ol className="home-path__list mb-0">
                  <li>
                    <span className="home-path__step">1</span>
                    <div>
                      <h3 className="home-path__title text-white">Pick a package or plan</h3>
                      <p className="gray-2 mb-0">Starter through Scale, Care from $150/mo, audits, or on-site.</p>
                    </div>
                  </li>
                  <li>
                    <span className="home-path__step">2</span>
                    <div>
                      <h3 className="home-path__title text-white">Open the live preview</h3>
                      <p className="gray-2 mb-0">See a representative template before you commit.</p>
                    </div>
                  </li>
                  <li>
                    <span className="home-path__step">3</span>
                    <div>
                      <h3 className="home-path__title text-white">Configure on Services</h3>
                      <p className="gray-2 mb-0">Add-ons, totals, and a straight path to contact.</p>
                    </div>
                  </li>
                </ol>
              </div>
            </Col>
          </Row>

          <div className="section-break section-break--flip" aria-hidden="true">
            <span className="section-break__diamond" />
          </div>

          {/* Final CTA */}
          <Row className="mb-0 section-fade-in page-cta-row">
            <Col lg={8} className="mx-auto text-center">
              <h2 className="page-section-heading text-white">Ready to choose your package?</h2>
              <p className="page-section-lead gray-2 mb-3">
                Head to the catalog for pricing, add-ons, and every live preview—or start with Care if you need support now.
              </p>
              <div className="d-flex flex-column flex-md-row gap-3 justify-content-center">
                <Link className="btn btn-primary btn-lg" to="/services">
                  Browse Packages &amp; Plans
                </Link>
                <Link className="btn btn-outline-light btn-lg cta-btn-secondary" to="/contact">
                  Talk to Byteverse
                </Link>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </>
  )
}

export default Home
