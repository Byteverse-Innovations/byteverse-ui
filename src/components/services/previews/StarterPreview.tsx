import React, { useState } from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { CheckCircle2, MapPin, Star } from 'lucide-react'
import SEO from '../../common/SEO'
import PreviewBase from '../PreviewBase'
import TemplatePreviewFrame from './TemplatePreviewFrame'
import './preview-mockups.scss'

type StarterPage = 'home' | 'about' | 'services' | 'contact' | 'terms' | 'privacy'

const pages: { id: StarterPage; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
  { id: 'terms', label: 'Terms' },
  { id: 'privacy', label: 'Privacy' }
]

const features = [
  'Mobile-responsive 6-page local business website',
  'Interactive contact form with email notifications',
  'Google Business Profile card setup',
  'Basic on-page SEO, SSL, and fast hosting'
]

const StarterMockup: React.FC = () => {
  const [page, setPage] = useState<StarterPage>('home')
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="preview-mock">
      <div className="preview-mock__nav">
        <div className="preview-mock__brand">Harbor & Co.</div>
        <div className="preview-mock__tabs">
          {pages.map((item) => (
            <button
              key={item.id}
              type="button"
              className={page === item.id ? 'is-active' : ''}
              onClick={() => {
                setPage(item.id)
                setSubmitted(false)
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="preview-mock__body">
        {page === 'home' && (
          <>
            <div className="preview-mock__hero">
              <h3>Trusted local service, done right.</h3>
              <p>A clean starter site that introduces your business, services, and contact path in one polished experience.</p>
              <button type="button" className="preview-mock__cta" onClick={() => setPage('contact')}>
                Request a Quote
              </button>
            </div>
            <div className="preview-mock__grid">
              <div className="preview-mock__card">
                <h5>Same-week availability</h5>
                <p>Highlight how quickly customers can book or get help.</p>
              </div>
              <div className="preview-mock__card">
                <h5>Neighborhood focused</h5>
                <p>Show the communities you serve with clear local proof.</p>
              </div>
            </div>
            <div className="preview-mock__card mt-3">
              <div className="d-flex align-items-start gap-2">
                <MapPin size={16} style={{ color: 'var(--pm-accent)', marginTop: 2 }} />
                <div>
                  <h5 className="mb-1">Google Business Profile</h5>
                  <div className="d-flex align-items-center gap-1 mb-1" style={{ color: 'var(--pm-accent)' }}>
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <span style={{ color: 'var(--pm-muted)', fontSize: '0.75rem' }}>4.9 · 128 reviews</span>
                  </div>
                  <p className="mb-0">Open · 9:00 AM – 6:00 PM · Hollywood, FL</p>
                </div>
              </div>
            </div>
          </>
        )}

        {page === 'about' && (
          <div className="preview-mock__card">
            <h4>About Harbor & Co.</h4>
            <p>
              Family-owned since 2014. We help nearby businesses look credible online with a clear story,
              approachable team bios, and trust-building photos.
            </p>
            <ul>
              <li>Mission and values block</li>
              <li>Owner / team introduction</li>
              <li>Service-area highlights</li>
            </ul>
          </div>
        )}

        {page === 'services' && (
          <div className="preview-mock__grid">
            {['Residential installs', 'Commercial maintenance', 'Emergency support'].map((title) => (
              <div className="preview-mock__card" key={title}>
                <h5>{title}</h5>
                <p>Short service summary with pricing cue and CTA to contact.</p>
              </div>
            ))}
          </div>
        )}

        {page === 'contact' && (
          <div className="preview-mock__card">
            <h4>Contact us</h4>
            {submitted ? (
              <p className="mb-0" style={{ color: 'var(--pm-accent)' }}>
                Demo message sent — in a real site, this emails your inbox instantly.
              </p>
            ) : (
              <form
                className="preview-mock__form"
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
              >
                <label>
                  Name
                  <input required placeholder="Alex Rivera" />
                </label>
                <label>
                  Email
                  <input required type="email" placeholder="alex@business.com" />
                </label>
                <label>
                  Message
                  <textarea required placeholder="Tell us what you need help with..." />
                </label>
                <button type="submit" className="preview-mock__cta">
                  Send Message
                </button>
              </form>
            )}
          </div>
        )}

        {page === 'terms' && (
          <div className="preview-mock__card">
            <h4>Terms of Service</h4>
            <p>Standard terms covering acceptable use, payment terms, warranties, and liability limits tailored to your business.</p>
          </div>
        )}

        {page === 'privacy' && (
          <div className="preview-mock__card">
            <h4>Privacy Policy</h4>
            <p>Clear explanation of what data you collect via forms/analytics and how visitors can request changes or deletion.</p>
          </div>
        )}
      </div>
    </div>
  )
}

const StarterPreview: React.FC = () => {
  return (
    <>
      <SEO
        title="Starter Package Preview"
        description="Essential 6-page website package perfect for small businesses and startups. Includes Home, About, Services, Contact, Terms, and Privacy pages."
        canonical="https://byteverseinnov.com/preview/starter"
      />
      <PreviewBase
        title="Starter Package Preview"
        subtitle="A complete 6-page professional website to establish your online presence"
      >
        <Row className="mb-4">
          <Col lg={10} className="mx-auto">
            <TemplatePreviewFrame url="https://yourbusiness.com" initialTheme="ocean">
              <StarterMockup />
            </TemplatePreviewFrame>
          </Col>
        </Row>

        <Row className="mb-5">
          <Col md={8} className="mx-auto">
            <Card className="service-card text-white preview-included">
              <Card.Body>
                <h3 className="text-white preview-included__title">What&apos;s Included</h3>
                <ul className="text-white-50 mb-0">
                  {features.map((feature) => (
                    <li key={feature} className="mb-2 d-flex align-items-start gap-2">
                      <CheckCircle2 size={16} className="text-primary mt-1 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </PreviewBase>
    </>
  )
}

export default StarterPreview
