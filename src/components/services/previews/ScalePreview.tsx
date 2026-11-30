import SEO from '../../common/SEO'
import React from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { Cloud, Server, Shield, Database } from 'lucide-react'
import PreviewBase from '../PreviewBase'

const ScalePreview: React.FC = () => {
  return (
    <>
      <SEO title="Scale Package Preview" description="View details of our Scale package" canonical="https://byteverseinnov.com/preview/scale" />
    <PreviewBase
      title="Scale Package Preview"
      subtitle="Enterprise cloud infrastructure, DevOps, and security hardening"
    >
      <Row className="mb-5">
        <Col md={10} className="mx-auto">
          <Card className="service-card text-white mb-4">
            <Card.Body>
              <h3 className="text-white mb-3">Sample Infrastructure Diagram</h3>
              <div className="bg-dark p-4 rounded text-center">
                <div className="mb-3">
                  <Cloud size={48} className="text-primary" />
                </div>
                <div className="text-white mb-2">AWS Cloud Infrastructure</div>
                <div className="d-flex justify-content-center gap-4 mt-4">
                  <div>
                    <Server size={32} className="text-primary" />
                    <div className="small text-white-50 mt-2">Load Balancer</div>
                  </div>
                  <div>
                    <Database size={32} className="text-primary" />
                    <div className="small text-white-50 mt-2">Database</div>
                  </div>
                  <div>
                    <Shield size={32} className="text-primary" />
                    <div className="small text-white-50 mt-2">Security</div>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>

          <Row className="g-4">
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <h4 className="text-white mb-3">Cloud Infrastructure</h4>
                  <ul className="text-white-50 small">
                    <li>Scalable cloud architecture design</li>
                    <li>Auto-scaling configuration</li>
                    <li>High availability setup</li>
                    <li>Disaster recovery planning</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <h4 className="text-white mb-3">DevOps & CI/CD</h4>
                  <ul className="text-white-50 small">
                    <li>Automated deployment pipelines</li>
                    <li>Infrastructure as code</li>
                    <li>Continuous integration setup</li>
                    <li>Monitoring and logging</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <h4 className="text-white mb-3">Backup & Recovery</h4>
                  <ul className="text-white-50 small">
                    <li>Automated backup systems</li>
                    <li>Point-in-time recovery</li>
                    <li>Multi-region replication</li>
                    <li>Disaster recovery testing</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <h4 className="text-white mb-3">Security Hardening</h4>
                  <ul className="text-white-50 small">
                    <li>Security audit and assessment</li>
                    <li>Firewall and WAF configuration</li>
                    <li>SSL/TLS implementation</li>
                    <li>Compliance documentation</li>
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

export default ScalePreview
