import React, { useMemo, useState } from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { CheckCircle2 } from 'lucide-react'
import SEO from '../../common/SEO'
import PreviewBase from '../PreviewBase'
import TemplatePreviewFrame from './TemplatePreviewFrame'
import './preview-mockups.scss'

type FindingFilter = 'All' | 'Critical' | 'Warning' | 'Passed'

type Finding = {
  id: string
  title: string
  detail: string
  status: Exclude<FindingFilter, 'All'>
}

const findings: Finding[] = [
  { id: '1', title: 'TLS certificate nearing expiry', detail: 'Renew within 14 days to avoid downtime.', status: 'Critical' },
  { id: '2', title: 'Admin accounts without MFA', detail: '3 privileged users lack second factor.', status: 'Critical' },
  { id: '3', title: 'Overly open firewall rule', detail: 'Port 3389 exposed to 0.0.0.0/0.', status: 'Warning' },
  { id: '4', title: 'Backup retention undocumented', detail: 'Policy exists operationally but not written.', status: 'Warning' },
  { id: '5', title: 'Endpoint protection deployed', detail: 'All workstations reporting healthy agents.', status: 'Passed' },
  { id: '6', title: 'Password policy enforced', detail: 'Complexity + rotation controls verified.', status: 'Passed' }
]

const roadmap = [
  { day: 'Day 1-3', item: 'Rotate TLS certs and enforce MFA on admin roles' },
  { day: 'Day 4-10', item: 'Tighten remote access rules and patch internet-facing hosts' },
  { day: 'Day 11-20', item: 'Document backup / restore runbooks and test a restore' },
  { day: 'Day 21-30', item: 'Close medium findings and schedule quarterly re-check' }
]

const features = [
  'Interactive audit report with overall health score',
  'Filterable Critical / Warning / Passed findings',
  'Prioritized 30-day remediation roadmap',
  'Executive-ready summary for stakeholders'
]

const AuditMockup: React.FC = () => {
  const [filter, setFilter] = useState<FindingFilter>('All')

  const visible = useMemo(
    () => findings.filter((item) => filter === 'All' || item.status === filter),
    [filter]
  )

  const score = 78

  return (
    <div className="preview-mock">
      <div className="preview-mock__nav">
        <div className="preview-mock__brand">Security Audit Report</div>
        <span className="preview-mock__badge preview-mock__badge--info">Sample deliverable</span>
      </div>
      <div className="preview-mock__body">
        <div className="preview-mock__hero">
          <h3>Overall health score: {score}/100</h3>
          <p>Strong baseline with a short list of high-impact fixes for the next 30 days.</p>
        </div>

        <div className="preview-mock__metric-row">
          <div className="preview-mock__metric">
            <strong>2</strong>
            <span>Critical</span>
          </div>
          <div className="preview-mock__metric">
            <strong>2</strong>
            <span>Warnings</span>
          </div>
          <div className="preview-mock__metric">
            <strong>2</strong>
            <span>Passed</span>
          </div>
        </div>

        <div className="preview-mock__pill-row">
          {(['All', 'Critical', 'Warning', 'Passed'] as const).map((item) => (
            <button
              key={item}
              type="button"
              className={filter === item ? 'is-active' : ''}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="preview-mock__list mb-3">
          {visible.map((item) => (
            <div key={item.id} className="preview-mock__list-item">
              <div>
                <strong style={{ display: 'block' }}>{item.title}</strong>
                <span style={{ color: 'var(--pm-muted)', fontSize: '0.78rem' }}>{item.detail}</span>
              </div>
              <span
                className={`preview-mock__badge preview-mock__badge--${
                  item.status === 'Critical' ? 'critical' : item.status === 'Warning' ? 'warning' : 'passed'
                }`}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>

        <div className="preview-mock__card">
          <h5>30-day fix roadmap</h5>
          <div className="preview-mock__roadmap">
            {roadmap.map((row) => (
              <div key={row.day} className="preview-mock__roadmap-row">
                <div className="preview-mock__roadmap-q">{row.day}</div>
                <div className="preview-mock__card" style={{ padding: '0.55rem 0.7rem' }}>
                  <p className="mb-0">{row.item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const AuditPreview: React.FC = () => {
  return (
    <>
      <SEO
        title="Audit Package Preview"
        description="View details of our Audit package"
        canonical="https://byteverseinnov.com/preview/audit"
      />
      <PreviewBase
        title="IT Security Audit Preview"
        subtitle="Comprehensive security assessment and remediation roadmap"
      >
        <Row className="mb-4">
          <Col lg={10} className="mx-auto">
            <TemplatePreviewFrame url="https://reports.byteverseinnov.com/audit" initialTheme="slate">
              <AuditMockup />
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

export default AuditPreview
