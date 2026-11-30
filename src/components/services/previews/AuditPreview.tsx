import SEO from '../../common/SEO'
import React from 'react'
import { Row, Col, Card, Badge } from 'react-bootstrap'
import { Shield, AlertTriangle, CheckCircle, FileText } from 'lucide-react'
import PreviewBase from '../PreviewBase'

const AuditPreview: React.FC = () => {
  const sampleFindings = [
    { severity: 'High', item: 'Outdated SSL certificate', status: 'Critical' },
    { severity: 'Medium', item: 'Missing firewall rules', status: 'Warning' },
    { severity: 'High', item: 'Weak password policy', status: 'Critical' },
    { severity: 'Low', item: 'Outdated software versions', status: 'Info' }
  ]

  return (
    <>
      <SEO title="Audit Package Preview" description="View details of our Audit package" canonical="https://byteverseinnov.com/preview/audit" />
    <PreviewBase
      title="IT Security Audit Preview"
      subtitle="Comprehensive security assessment and remediation roadmap"
    >
      <Row className="mb-5">
        <Col md={10} className="mx-auto">
          <Card className="service-card text-white mb-4">
            <Card.Body>
              <h3 className="text-white mb-3">Sample Audit Report</h3>
              <div className="bg-dark p-4 rounded">
                <Row className="g-3 mb-4">
                  <Col md={4}>
                    <div className="text-center">
                      <div className="text-danger fs-3 fw-bold">3</div>
                      <div className="text-white-50 small">Critical Issues</div>
                    </div>
                  </Col>
                  <Col md={4}>
                    <div className="text-center">
                      <div className="text-warning fs-3 fw-bold">5</div>
                      <div className="text-white-50 small">Medium Issues</div>
                    </div>
                  </Col>
                  <Col md={4}>
                    <div className="text-center">
                      <div className="text-success fs-3 fw-bold">12</div>
                      <div className="text-white-50 small">Passed Checks</div>
                    </div>
                  </Col>
                </Row>
                <div>
                  {sampleFindings.map((finding, idx) => (
                    <div key={idx} className="d-flex justify-content-between align-items-center mb-2 p-2 bg-secondary rounded">
                      <span className="text-white-50 small">{finding.item}</span>
                      <div className="d-flex gap-2">
                        <Badge bg={finding.severity === 'High' ? 'danger' : finding.severity === 'Medium' ? 'warning' : 'info'}>
                          {finding.severity}
                        </Badge>
                        <Badge bg="secondary">{finding.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card.Body>
          </Card>

          <Row className="g-4">
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <Shield size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Security Assessment</h4>
                  <ul className="text-white-50 small">
                    <li>Network security analysis</li>
                    <li>Vulnerability scanning</li>
                    <li>Access control review</li>
                    <li>Compliance check</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <AlertTriangle size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Risk Analysis</h4>
                  <ul className="text-white-50 small">
                    <li>Threat identification</li>
                    <li>Risk prioritization</li>
                    <li>Impact assessment</li>
                    <li>Mitigation strategies</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <FileText size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Detailed Report</h4>
                  <ul className="text-white-50 small">
                    <li>Executive summary</li>
                    <li>Technical findings</li>
                    <li>Evidence documentation</li>
                    <li>Compliance status</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <CheckCircle size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Remediation Plan</h4>
                  <ul className="text-white-50 small">
                    <li>Prioritized action items</li>
                    <li>Implementation guidance</li>
                    <li>Timeline recommendations</li>
                    <li>Follow-up support</li>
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

export default AuditPreview
