import React, { useState } from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { CheckCircle2 } from 'lucide-react'
import SEO from '../../common/SEO'
import PreviewBase from '../PreviewBase'
import TemplatePreviewFrame from './TemplatePreviewFrame'
import './preview-mockups.scss'

type AdvisoryTab = 'roadmap' | 'costs' | 'architecture'

const features = [
  'Fractional CTO strategy deliverable preview',
  'Q1–Q4 technology roadmap with ownership cues',
  'Cloud cost-savings breakdown by initiative',
  'Architecture review brief for near-term decisions'
]

const AdvisoryMockup: React.FC = () => {
  const [tab, setTab] = useState<AdvisoryTab>('roadmap')

  return (
    <div className="preview-mock">
      <div className="preview-mock__nav">
        <div className="preview-mock__brand">Strategy Brief</div>
        <span className="preview-mock__badge preview-mock__badge--info">FY26</span>
      </div>
      <div className="preview-mock__body">
        <div className="preview-mock__pill-row">
          {[
            { id: 'roadmap', label: 'Tech Roadmap' },
            { id: 'costs', label: 'Cost Savings' },
            { id: 'architecture', label: 'Architecture' }
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={tab === item.id ? 'is-active' : ''}
              onClick={() => setTab(item.id as AdvisoryTab)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'roadmap' && (
          <div className="preview-mock__roadmap">
            {[
              { q: 'Q1', item: 'Stabilize core systems, close audit findings, define KPI stack' },
              { q: 'Q2', item: 'CRM automation go-live and reporting cadence with leadership' },
              { q: 'Q3', item: 'Cloud rightsizing + staging parity for safer releases' },
              { q: 'Q4', item: 'Client portal phase-1 and vendor consolidation review' }
            ].map((row) => (
              <div key={row.q} className="preview-mock__roadmap-row">
                <div className="preview-mock__roadmap-q">{row.q}</div>
                <div className="preview-mock__card">
                  <p className="mb-0">{row.item}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'costs' && (
          <>
            <div className="preview-mock__metric-row">
              <div className="preview-mock__metric">
                <strong>$18.4K</strong>
                <span>Projected annual savings</span>
              </div>
              <div className="preview-mock__metric">
                <strong>22%</strong>
                <span>Cloud spend reduction</span>
              </div>
              <div className="preview-mock__metric">
                <strong>3</strong>
                <span>Vendors consolidated</span>
              </div>
            </div>
            <div className="preview-mock__list">
              {[
                { name: 'Idle staging resources', amount: '$6.2K' },
                { name: 'Duplicate SaaS seats', amount: '$4.8K' },
                { name: 'Egress / storage cleanup', amount: '$7.4K' }
              ].map((row) => (
                <div key={row.name} className="preview-mock__list-item">
                  <span>{row.name}</span>
                  <strong style={{ color: 'var(--pm-accent)' }}>{row.amount}/yr</strong>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 'architecture' && (
          <div className="preview-mock__card">
            <h5>Architecture review brief</h5>
            <ul>
              <li>Keep customer data plane in a single primary region with tested failover.</li>
              <li>Separate public marketing site from authenticated app domains.</li>
              <li>Prefer managed auth + observability before custom platform work.</li>
              <li>Document integration ownership so vendor swaps do not stall delivery.</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

const AdvisoryPreview: React.FC = () => {
  return (
    <>
      <SEO
        title="Advisory Package Preview"
        description="View details of our Advisory package"
        canonical="https://byteverseinnov.com/preview/advisory"
      />
      <PreviewBase
        title="Byteverse Advisory Preview"
        subtitle="Strategic technology guidance to drive your business forward"
      >
        <Row className="mb-4">
          <Col lg={10} className="mx-auto">
            <TemplatePreviewFrame url="https://advisory.byteverseinnov.com/brief" initialTheme="slate">
              <AdvisoryMockup />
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

export default AdvisoryPreview
