import React, { useState } from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { CheckCircle2 } from 'lucide-react'
import SEO from '../../common/SEO'
import PreviewBase from '../PreviewBase'
import TemplatePreviewFrame from './TemplatePreviewFrame'
import './preview-mockups.scss'

type OnsiteTab = 'topology' | 'checklist' | 'signoff'

const features = [
  'Office Wi-Fi / network topology visual for the rollout',
  'Workstation & printer setup checklist your team can follow',
  'On-site sign-off report capturing acceptance and notes',
  'Clear handoff package after the visit'
]

const checklistSeed = [
  { id: 'survey', label: 'Survey office layout and AP placement', done: true },
  { id: 'router', label: 'Install / configure router & firewall', done: true },
  { id: 'wifi', label: 'Broadcast secure staff + guest SSIDs', done: true },
  { id: 'workstations', label: 'Join workstations and verify updates', done: false },
  { id: 'printers', label: 'Deploy shared printers and test queues', done: false },
  { id: 'docs', label: 'Document credentials and topology', done: false }
]

const OnsiteMockup: React.FC = () => {
  const [tab, setTab] = useState<OnsiteTab>('topology')
  const [checks, setChecks] = useState(checklistSeed)
  const [signed, setSigned] = useState(false)

  const toggle = (id: string) => {
    setChecks((prev) => prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)))
  }

  const completed = checks.filter((item) => item.done).length

  return (
    <div className="preview-mock">
      <div className="preview-mock__nav">
        <div className="preview-mock__brand">On-Site Rollout</div>
        <span className="preview-mock__badge preview-mock__badge--info">
          {completed}/{checks.length} complete
        </span>
      </div>
      <div className="preview-mock__body">
        <div className="preview-mock__pill-row">
          {[
            { id: 'topology', label: 'Network Topology' },
            { id: 'checklist', label: 'Setup Checklist' },
            { id: 'signoff', label: 'Sign-off Report' }
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={tab === item.id ? 'is-active' : ''}
              onClick={() => setTab(item.id as OnsiteTab)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'topology' && (
          <div className="preview-mock__topology">
            <div className="preview-mock__topo-node">Internet / ISP</div>
            <div className="preview-mock__topo-link" />
            <div className="preview-mock__topo-node">Firewall / Router</div>
            <div className="preview-mock__topo-link" />
            <div className="preview-mock__topo-node">Office Switch</div>
            <div className="preview-mock__topo-link" />
            <div className="preview-mock__grid" style={{ width: '100%' }}>
              <div className="preview-mock__topo-node">Staff Wi-Fi AP</div>
              <div className="preview-mock__topo-node">Workstations + Printers</div>
            </div>
          </div>
        )}

        {tab === 'checklist' && (
          <div className="preview-mock__card">
            <div className="preview-mock__checklist">
              {checks.map((item) => (
                <label key={item.id}>
                  <input type="checkbox" checked={item.done} onChange={() => toggle(item.id)} />
                  <span style={{ textDecoration: item.done ? 'line-through' : 'none' }}>{item.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {tab === 'signoff' && (
          <div className="preview-mock__card">
            <h5>Visit acceptance</h5>
            <p>
              Network online, guest isolation enabled, and shared printer paths documented. Remaining workstation
              imaging can continue remotely under Care.
            </p>
            {signed ? (
              <p className="mb-0" style={{ color: 'var(--pm-accent)' }}>
                Signed by A. Rivera · {new Date().toLocaleDateString()}
              </p>
            ) : (
              <button type="button" className="preview-mock__cta" onClick={() => setSigned(true)}>
                Simulate Client Sign-off
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

const OnsitePreview: React.FC = () => {
  return (
    <>
      <SEO
        title="Onsite Package Preview"
        description="View details of our Onsite package"
        canonical="https://byteverseinnov.com/preview/onsite"
      />
      <PreviewBase
        title="On-Site Services Preview"
        subtitle="Expert on-site IT support and services at your location"
      >
        <Row className="mb-4">
          <Col lg={10} className="mx-auto">
            <TemplatePreviewFrame url="https://field.byteverseinnov.com/rollout" initialTheme="ocean">
              <OnsiteMockup />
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

export default OnsitePreview
