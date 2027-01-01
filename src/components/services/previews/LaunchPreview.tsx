import React, { useState } from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { CheckCircle2 } from 'lucide-react'
import SEO from '../../common/SEO'
import PreviewBase from '../PreviewBase'
import TemplatePreviewFrame from './TemplatePreviewFrame'
import './preview-mockups.scss'

type LaunchView = 'home' | 'services' | 'blog' | 'analytics'
type BlogId = 'brand' | 'seo' | 'launch' | null

const features = [
  'Custom-branded studio/agency website (up to 10 pages)',
  'Blog with categories, tags, and sample article layouts',
  'Analytics & SEO metrics panel for launch readiness',
  'Brand-forward visual system ready for your palette'
]

const articles = [
  {
    id: 'brand' as const,
    title: 'How a custom brand system lifts conversions',
    tag: 'Brand',
    excerpt: 'Typography, color, and spacing that feel intentional from the first scroll.'
  },
  {
    id: 'seo' as const,
    title: 'SEO foundations before you publish page ten',
    tag: 'SEO',
    excerpt: 'Titles, schema, and internal links that make new pages discoverable.'
  },
  {
    id: 'launch' as const,
    title: 'A calm launch checklist for busy teams',
    tag: 'Process',
    excerpt: 'What to verify across design QA, analytics, and content ownership.'
  }
]

const LaunchMockup: React.FC = () => {
  const [view, setView] = useState<LaunchView>('home')
  const [article, setArticle] = useState<BlogId>(null)
  const [tag, setTag] = useState<'All' | 'Brand' | 'SEO' | 'Process'>('All')

  const filtered = articles.filter((item) => tag === 'All' || item.tag === tag)

  return (
    <div className="preview-mock">
      <div className="preview-mock__nav">
        <div className="preview-mock__brand">Northline Studio</div>
        <div className="preview-mock__tabs">
          {[
            { id: 'home', label: 'Home' },
            { id: 'services', label: 'Services' },
            { id: 'blog', label: 'Blog' },
            { id: 'analytics', label: 'Analytics & SEO' }
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={view === item.id ? 'is-active' : ''}
              onClick={() => {
                setView(item.id as LaunchView)
                setArticle(null)
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="preview-mock__body">
        {view === 'home' && (
          <>
            <div className="preview-mock__hero">
              <h3>Agency-grade presence, custom to your brand.</h3>
              <p>Launch packages include distinct page layouts, editorial blog design, and measurement built in from day one.</p>
              <button type="button" className="preview-mock__cta" onClick={() => setView('services')}>
                Explore Services
              </button>
            </div>
            <div className="preview-mock__grid">
              <div className="preview-mock__card">
                <h5>Case study strip</h5>
                <p>Proof-led homepage modules with outcomes and short narrative.</p>
              </div>
              <div className="preview-mock__card">
                <h5>Brand motion</h5>
                <p>Subtle section transitions that feel premium without slowing the page.</p>
              </div>
            </div>
          </>
        )}

        {view === 'services' && (
          <div className="preview-mock__grid">
            {['Brand websites', 'Content systems', 'Conversion UX', 'Technical SEO'].map((title) => (
              <div className="preview-mock__card" key={title}>
                <h5>{title}</h5>
                <p>Dedicated service page treatment with process steps and CTA.</p>
              </div>
            ))}
          </div>
        )}

        {view === 'blog' && (
          <>
            {!article && (
              <>
                <div className="preview-mock__pill-row">
                  {(['All', 'Brand', 'SEO', 'Process'] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={tag === item ? 'is-active' : ''}
                      onClick={() => setTag(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <div className="preview-mock__list">
                  {filtered.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="preview-mock__list-item"
                      onClick={() => setArticle(item.id)}
                      style={{ textAlign: 'left', width: '100%', cursor: 'pointer' }}
                    >
                      <div>
                        <strong style={{ display: 'block', marginBottom: 2 }}>{item.title}</strong>
                        <span style={{ color: 'var(--pm-muted)', fontSize: '0.78rem' }}>{item.excerpt}</span>
                      </div>
                      <span className="preview-mock__badge preview-mock__badge--info">{item.tag}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
            {article && (
              <div className="preview-mock__card">
                <button
                  type="button"
                  onClick={() => setArticle(null)}
                  style={{ border: 0, background: 'transparent', color: 'var(--pm-accent)', fontWeight: 700, marginBottom: 8, padding: 0 }}
                >
                  ← Back to articles
                </button>
                <h4>{articles.find((a) => a.id === article)?.title}</h4>
                <p>
                  Full article layout with hero image, category tag, author line, and related posts —
                  ready for your editorial calendar after launch.
                </p>
              </div>
            )}
          </>
        )}

        {view === 'analytics' && (
          <>
            <div className="preview-mock__metric-row">
              <div className="preview-mock__metric">
                <strong>92</strong>
                <span>SEO health</span>
              </div>
              <div className="preview-mock__metric">
                <strong>1.8s</strong>
                <span>LCP</span>
              </div>
              <div className="preview-mock__metric">
                <strong>38</strong>
                <span>Indexed pages</span>
              </div>
            </div>
            <div className="preview-mock__card">
              <h5>Live readiness panel</h5>
              <ul>
                <li>Search Console + Analytics connected</li>
                <li>Schema markup validated on key templates</li>
                <li>Conversion events firing on CTA clicks</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

const LaunchPreview: React.FC = () => {
  return (
    <>
      <SEO
        title="Launch Package Preview"
        description="View details of our Launch package"
        canonical="https://byteverseinnov.com/preview/launch"
      />
      <PreviewBase
        title="Launch Package Preview"
        subtitle="Custom-designed website with up to 10 pages, blog, and comprehensive SEO"
      >
        <Row className="mb-4">
          <Col lg={10} className="mx-auto">
            <TemplatePreviewFrame url="https://northline.studio" initialTheme="slate">
              <LaunchMockup />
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

export default LaunchPreview
