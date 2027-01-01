import React, { useState } from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { CheckCircle2 } from 'lucide-react'
import SEO from '../../common/SEO'
import PreviewBase from '../PreviewBase'
import TemplatePreviewFrame from './TemplatePreviewFrame'
import './preview-mockups.scss'

type PortalView = 'dashboard' | 'projects' | 'integrations'

const features = [
  'Custom client portal with role-aware navigation',
  'Dashboard metrics for revenue, open work, and SLAs',
  'Project / order table with live status',
  'API integration health view for connected systems'
]

const ScaleMockup: React.FC = () => {
  const [view, setView] = useState<PortalView>('dashboard')
  const [role, setRole] = useState<'Admin' | 'Manager' | 'Client'>('Admin')

  return (
    <div className="preview-mock">
      <div className="preview-mock__portal">
        <aside className="preview-mock__sidebar">
          <div className="preview-mock__brand mb-2" style={{ padding: '0 0.35rem' }}>
            Client Portal
          </div>
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'projects', label: 'Projects' },
            { id: 'integrations', label: 'Integrations' }
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={view === item.id ? 'is-active' : ''}
              onClick={() => setView(item.id as PortalView)}
            >
              {item.label}
            </button>
          ))}
        </aside>

        <div className="preview-mock__body">
          <div className="d-flex justify-content-between align-items-center mb-3 gap-2 flex-wrap">
            <strong style={{ fontSize: '0.95rem' }}>Signed in as {role}</strong>
            <div className="preview-mock__pill-row mb-0">
              {(['Admin', 'Manager', 'Client'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  className={role === item ? 'is-active' : ''}
                  onClick={() => setRole(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {view === 'dashboard' && (
            <>
              <div className="preview-mock__metric-row">
                <div className="preview-mock__metric">
                  <strong>{role === 'Client' ? '3' : '18'}</strong>
                  <span>{role === 'Client' ? 'Your projects' : 'Active projects'}</span>
                </div>
                <div className="preview-mock__metric">
                  <strong>{role === 'Client' ? '2.1d' : '99.95%'}</strong>
                  <span>{role === 'Client' ? 'Avg response' : 'Platform uptime'}</span>
                </div>
                <div className="preview-mock__metric">
                  <strong>{role === 'Admin' ? '$124K' : role === 'Manager' ? '37' : '$8.4K'}</strong>
                  <span>{role === 'Manager' ? 'Open tasks' : 'Month value'}</span>
                </div>
              </div>
              <div className="preview-mock__card">
                <h5>Role-based snapshot</h5>
                <p className="mb-0">
                  {role === 'Admin' && 'Ops overview across tenants, billing, and integration health.'}
                  {role === 'Manager' && 'Team workload, blockers, and delivery risk for the week.'}
                  {role === 'Client' && 'Only your projects, invoices, and shared files — nothing else.'}
                </p>
              </div>
            </>
          )}

          {view === 'projects' && (
            <div className="preview-mock__card">
              <table className="preview-mock__table">
                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Status</th>
                    <th>Updated</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Portal MVP</td>
                    <td><span className="preview-mock__badge preview-mock__badge--info">In progress</span></td>
                    <td>Today</td>
                  </tr>
                  <tr>
                    <td>Billing sync</td>
                    <td><span className="preview-mock__badge preview-mock__badge--warning">Review</span></td>
                    <td>Yesterday</td>
                  </tr>
                  <tr>
                    <td>SSO rollout</td>
                    <td><span className="preview-mock__badge preview-mock__badge--passed">Done</span></td>
                    <td>Mar 2</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {view === 'integrations' && (
            <div className="preview-mock__list">
              {[
                { name: 'Stripe Billing API', status: 'Healthy', tone: 'passed' as const },
                { name: 'Slack notifications', status: 'Healthy', tone: 'passed' as const },
                { name: 'Legacy ERP connector', status: 'Degraded', tone: 'warning' as const }
              ].map((item) => (
                <div key={item.name} className="preview-mock__list-item">
                  <span>{item.name}</span>
                  <span className={`preview-mock__badge preview-mock__badge--${item.tone}`}>{item.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const ScalePreview: React.FC = () => {
  return (
    <>
      <SEO
        title="Scale Package Preview"
        description="View details of our Scale package"
        canonical="https://byteverseinnov.com/preview/scale"
      />
      <PreviewBase
        title="Scale Package Preview"
        subtitle="Custom web applications and client portals built for growing teams"
      >
        <Row className="mb-4">
          <Col lg={10} className="mx-auto">
            <TemplatePreviewFrame url="https://portal.yourbusiness.com" initialTheme="slate" showThemeSwitcher>
              <ScaleMockup />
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

export default ScalePreview
