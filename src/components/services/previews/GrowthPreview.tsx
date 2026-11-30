import SEO from '../../common/SEO'
import React from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { Database, Workflow, Zap, BarChart } from 'lucide-react'
import PreviewBase from '../PreviewBase'

const GrowthPreview: React.FC = () => {
  return (
    <>
      <SEO title="Growth Package Preview" description="View details of our Growth package" canonical="https://byteverseinnov.com/preview/growth" />
    <PreviewBase
      title="Growth Package Preview"
      subtitle="CRM integration, marketing automation, and streamlined business workflows"
    >
      <Row className="mb-5">
        <Col md={10} className="mx-auto">
          <Card className="service-card text-white mb-4">
            <Card.Body>
              <h3 className="text-white mb-3">Sample CRM Dashboard</h3>
              <div className="bg-dark p-4 rounded">
                <Row className="g-3">
                  <Col md={4}>
                    <div className="text-center">
                      <div className="text-primary fs-2 fw-bold">247</div>
                      <div className="text-white-50 small">Total Contacts</div>
                    </div>
                  </Col>
                  <Col md={4}>
                    <div className="text-center">
                      <div className="text-primary fs-2 fw-bold">42</div>
                      <div className="text-white-50 small">Active Deals</div>
                    </div>
                  </Col>
                  <Col md={4}>
                    <div className="text-center">
                      <div className="text-primary fs-2 fw-bold">$87K</div>
                      <div className="text-white-50 small">Pipeline Value</div>
                    </div>
                  </Col>
                </Row>
              </div>
            </Card.Body>
          </Card>

          <Row className="g-4">
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <Database size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">CRM Integration</h4>
                  <ul className="text-white-50 small">
                    <li>Customer database management</li>
                    <li>Contact tracking and history</li>
                    <li>Deal pipeline visualization</li>
                    <li>Email integration</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <Workflow size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Automation Workflows</h4>
                  <ul className="text-white-50 small">
                    <li>Automated email sequences</li>
                    <li>Lead scoring and routing</li>
                    <li>Task automation</li>
                    <li>Trigger-based actions</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <Zap size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">App Integrations</h4>
                  <ul className="text-white-50 small">
                    <li>Connect your existing tools</li>
                    <li>Data synchronization</li>
                    <li>Third-party API integrations</li>
                    <li>Custom connectors</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <BarChart size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Reporting & Analytics</h4>
                  <ul className="text-white-50 small">
                    <li>Custom dashboards</li>
                    <li>Performance metrics</li>
                    <li>Automated reports</li>
                    <li>Data visualization</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </PreviewBase>
    </>
  )
}

export default GrowthPreview
