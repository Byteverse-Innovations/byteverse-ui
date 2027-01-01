import React, { useState } from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { CheckCircle2 } from 'lucide-react'
import SEO from '../../common/SEO'
import PreviewBase from '../PreviewBase'
import TemplatePreviewFrame from './TemplatePreviewFrame'
import './preview-mockups.scss'

type CareTab = 'uptime' | 'backups' | 'patches' | 'tickets'

const features = [
  'Client care dashboard with live uptime monitoring',
  'Automated backup success log and retention visibility',
  'Security patch status across sites and endpoints',
  'Support ticket queue with priority and SLA cues'
]

const CareMockup: React.FC = () => {
  const [tab, setTab] = useState<CareTab>('uptime')

  return (
    <div className="preview-mock">
      <div className="preview-mock__nav">
        <div className="preview-mock__brand">Byteverse Care</div>
        <span className="preview-mock__badge preview-mock__badge--passed">Protected</span>
      </div>
      <div className="preview-mock__body">
        <div className="preview-mock__pill-row">
          {[
            { id: 'uptime', label: 'Uptime' },
            { id: 'backups', label: 'Backups' },
            { id: 'patches', label: 'Patches' },
            { id: 'tickets', label: 'Tickets' }
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={tab === item.id ? 'is-active' : ''}
              onClick={() => setTab(item.id as CareTab)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'uptime' && (
          <>
            <div className="preview-mock__metric-row">
              <div className="preview-mock__metric">
                <strong>99.98%</strong>
                <span>30-day uptime</span>
              </div>
              <div className="preview-mock__metric">
                <strong>12m</strong>
                <span>Last incident</span>
              </div>
              <div className="preview-mock__metric">
                <strong>4</strong>
                <span>Monitored hosts</span>
              </div>
            </div>
            <div className="preview-mock__card">
              <h5>Availability strip</h5>
              <div
                style={{
                  height: 18,
                  borderRadius: 999,
                  overflow: 'hidden',
                  display: 'grid',
                  gridTemplateColumns: '86% 8% 6%'
                }}
              >
                <span style={{ background: '#16a34a' }} />
                <span style={{ background: '#86efac' }} />
                <span style={{ background: '#fde68a' }} />
              </div>
              <p className="mb-0 mt-2">Green = healthy · Amber = degraded response window</p>
            </div>
          </>
        )}

        {tab === 'backups' && (
          <div className="preview-mock__list">
            {[
              { name: 'Nightly site backup', time: '02:10 AM', status: 'Success' },
              { name: 'Database snapshot', time: '02:25 AM', status: 'Success' },
              { name: 'Offsite copy', time: '03:05 AM', status: 'Success' }
            ].map((row) => (
              <div key={row.name} className="preview-mock__list-item">
                <div>
                  <strong style={{ display: 'block' }}>{row.name}</strong>
                  <span style={{ color: 'var(--pm-muted)', fontSize: '0.75rem' }}>{row.time}</span>
                </div>
                <span className="preview-mock__badge preview-mock__badge--passed">{row.status}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'patches' && (
          <div className="preview-mock__card">
            <table className="preview-mock__table">
              <thead>
                <tr>
                  <th>Asset</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Production web</td>
                  <td><span className="preview-mock__badge preview-mock__badge--passed">Current</span></td>
                </tr>
                <tr>
                  <td>Staging</td>
                  <td><span className="preview-mock__badge preview-mock__badge--passed">Current</span></td>
                </tr>
                <tr>
                  <td>Office workstations</td>
                  <td><span className="preview-mock__badge preview-mock__badge--warning">2 pending</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {tab === 'tickets' && (
          <div className="preview-mock__list">
            {[
              { title: 'Email deliverability check', priority: 'Normal', tone: 'info' as const },
              { title: 'Workstation patch window', priority: 'High', tone: 'warning' as const },
              { title: 'DNS change request', priority: 'Low', tone: 'passed' as const }
            ].map((ticket) => (
              <div key={ticket.title} className="preview-mock__list-item">
                <span>{ticket.title}</span>
                <span className={`preview-mock__badge preview-mock__badge--${ticket.tone}`}>{ticket.priority}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

const CarePreview: React.FC = () => {
  return (
    <>
      <SEO
        title="Care Package Preview"
        description="View details of our Care package"
        canonical="https://byteverseinnov.com/preview/care"
      />
      <PreviewBase
        title="Byteverse Care Preview"
        subtitle="Ongoing maintenance, monitoring, and support to keep your systems running smoothly"
      >
        <Row className="mb-4">
          <Col lg={10} className="mx-auto">
            <TemplatePreviewFrame url="https://care.byteverseinnov.com" initialTheme="emerald">
              <CareMockup />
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

export default CarePreview
