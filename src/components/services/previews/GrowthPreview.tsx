import React, { useState } from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { CheckCircle2 } from 'lucide-react'
import SEO from '../../common/SEO'
import PreviewBase from '../PreviewBase'
import TemplatePreviewFrame from './TemplatePreviewFrame'
import './preview-mockups.scss'

type GrowthView = 'capture' | 'crm' | 'automation'

const features = [
  'Public lead-capture experience wired to your CRM',
  'Kanban pipeline for new, qualified, and booked leads',
  'Automation visualizer: Lead → Email/SMS → Calendar',
  'Reporting hooks for conversion and follow-up speed'
]

const GrowthMockup: React.FC = () => {
  const [view, setView] = useState<GrowthView>('capture')
  const [captured, setCaptured] = useState(false)

  return (
    <div className="preview-mock">
      <div className="preview-mock__nav">
        <div className="preview-mock__brand">Growth OS</div>
        <div className="preview-mock__tabs">
          {[
            { id: 'capture', label: 'Lead Capture' },
            { id: 'crm', label: 'CRM Pipeline' },
            { id: 'automation', label: 'Automation' }
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={view === item.id ? 'is-active' : ''}
              onClick={() => setView(item.id as GrowthView)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="preview-mock__body">
        {view === 'capture' && (
          <>
            <div className="preview-mock__hero">
              <h3>Book a growth consult in under a minute.</h3>
              <p>Public-facing capture page that drops every lead into your pipeline automatically.</p>
            </div>
            <div className="preview-mock__card">
              {captured ? (
                <p className="mb-0" style={{ color: 'var(--pm-accent)' }}>
                  Lead captured — watch it appear in the CRM Pipeline tab.
                </p>
              ) : (
                <form
                  className="preview-mock__form"
                  onSubmit={(e) => {
                    e.preventDefault()
                    setCaptured(true)
                    setView('crm')
                  }}
                >
                  <label>
                    Business name
                    <input required placeholder="Rivera Dental" />
                  </label>
                  <label>
                    Work email
                    <input required type="email" placeholder="hello@riveradental.com" />
                  </label>
                  <label>
                    Biggest bottleneck
                    <select defaultValue="followups">
                      <option value="followups">Missed follow-ups</option>
                      <option value="leads">Lead quality</option>
                      <option value="booking">Booking friction</option>
                    </select>
                  </label>
                  <button type="submit" className="preview-mock__cta">
                    Start My Pipeline
                  </button>
                </form>
              )}
            </div>
          </>
        )}

        {view === 'crm' && (
          <>
            <div className="preview-mock__metric-row">
              <div className="preview-mock__metric">
                <strong>247</strong>
                <span>Contacts</span>
              </div>
              <div className="preview-mock__metric">
                <strong>42</strong>
                <span>Active deals</span>
              </div>
              <div className="preview-mock__metric">
                <strong>$87K</strong>
                <span>Pipeline</span>
              </div>
            </div>
            <div className="preview-mock__kanban">
              <div className="preview-mock__kanban-col">
                <div className="preview-mock__kanban-title">New</div>
                {captured && <div className="preview-mock__kanban-card">Rivera Dental · just now</div>}
                <div className="preview-mock__kanban-card">Palm HVAC inquiry</div>
                <div className="preview-mock__kanban-card">Website redesign lead</div>
              </div>
              <div className="preview-mock__kanban-col">
                <div className="preview-mock__kanban-title">Qualified</div>
                <div className="preview-mock__kanban-card">Coastal Cafe · $4.2K</div>
                <div className="preview-mock__kanban-card">Nova Clinic · $6.8K</div>
              </div>
              <div className="preview-mock__kanban-col">
                <div className="preview-mock__kanban-title">Booked</div>
                <div className="preview-mock__kanban-card">Atlas Legal discovery</div>
              </div>
            </div>
          </>
        )}

        {view === 'automation' && (
          <>
            <div className="preview-mock__flow">
              <div className="preview-mock__flow-node">Lead submitted</div>
              <div className="preview-mock__flow-arrow">→</div>
              <div className="preview-mock__flow-node">Email + SMS nurture</div>
              <div className="preview-mock__flow-arrow">→</div>
              <div className="preview-mock__flow-node">Calendar booking</div>
            </div>
            <div className="preview-mock__card mt-3">
              <h5>Workflow rules</h5>
              <ul>
                <li>Instant confirmation email + SMS within 60 seconds</li>
                <li>Owner assigned by service area</li>
                <li>If no reply in 24h → reminder sequence</li>
                <li>Booked event syncs to team calendar</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

const GrowthPreview: React.FC = () => {
  return (
    <>
      <SEO
        title="Growth Package Preview"
        description="View details of our Growth package"
        canonical="https://byteverseinnov.com/preview/growth"
      />
      <PreviewBase
        title="Growth Package Preview"
        subtitle="CRM integration, marketing automation, and streamlined business workflows"
      >
        <Row className="mb-4">
          <Col lg={10} className="mx-auto">
            <TemplatePreviewFrame url="https://app.yourbusiness.com/growth" initialTheme="emerald">
              <GrowthMockup />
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

export default GrowthPreview
