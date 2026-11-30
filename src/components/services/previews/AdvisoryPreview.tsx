import SEO from '../../common/SEO'
import React from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { Users, Calendar, TrendingUp, Target } from 'lucide-react'
import PreviewBase from '../PreviewBase'

const AdvisoryPreview: React.FC = () => {
  const tiers = [
    {
      name: 'Strategy Session',
      price: '$200/hr',
      features: ['One-time consultation', 'Technology assessment', 'Roadmap planning', 'Vendor recommendations', 'Written summary']
    },
    {
      name: 'Advisor',
      price: '$1,000/mo',
      features: ['Monthly strategy call', 'Email access', 'Quarterly planning', 'Vendor negotiation support', 'Technology updates']
    },
    {
      name: 'Fractional CTO',
      price: '$2,500/mo',
      features: ['Weekly involvement', 'Technology roadmap', 'Vendor management', 'Team leadership', 'Architecture review', 'Budget planning']
    }
  ]

  return (
    <>
      <SEO title="Advisory Package Preview" description="View details of our Advisory package" canonical="https://byteverseinnov.com/preview/advisory" />
    <PreviewBase
      title="Byteverse Advisory Preview"
      subtitle="Strategic technology guidance to drive your business forward"
    >
      <Row className="mb-5">
        <Col md={10} className="mx-auto">
          <Card className="service-card text-white mb-4">
            <Card.Body>
              <h3 className="text-white mb-4 text-center">Advisory Service Levels</h3>
              <Row className="g-4">
                {tiers.map((tier, idx) => (
                  <Col md={4} key={idx}>
                    <Card className="bg-dark border-primary h-100">
                      <Card.Body>
                        <h4 className="text-primary text-center mb-3">{tier.name}</h4>
                        <div className="text-center mb-4">
                          <div className="fs-4 fw-bold text-white">{tier.price}</div>
                        </div>
                        <ul className="text-white-50 small">
                          {tier.features.map((feature, i) => (
                            <li key={i} className="mb-2">{feature}</li>
                          ))}
                        </ul>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>

          <Card className="service-card text-white mb-4">
            <Card.Body>
              <h3 className="text-white mb-3">Sample Monthly Report</h3>
              <div className="bg-dark p-4 rounded">
                <div className="mb-3">
                  <div className="text-primary fw-bold mb-2">Technology Initiatives - Q4 2026</div>
                  <ul className="text-white-50 small mb-0">
                    <li>Cloud migration planning (In Progress)</li>
                    <li>CRM implementation (Completed)</li>
                    <li>Security assessment (Scheduled)</li>
                    <li>Team training program (Planning)</li>
                  </ul>
                </div>
              </div>
            </Card.Body>
          </Card>

          <Row className="g-4">
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <Target size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Strategic Planning</h4>
                  <ul className="text-white-50 small">
                    <li>Technology roadmap development</li>
                    <li>Digital transformation guidance</li>
                    <li>Budget planning and optimization</li>
                    <li>Risk assessment and mitigation</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <Calendar size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Regular Check-ins</h4>
                  <ul className="text-white-50 small">
                    <li>Weekly or monthly meetings</li>
                    <li>Progress tracking</li>
                    <li>Issue resolution</li>
                    <li>Course correction</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <Users size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Vendor Management</h4>
                  <ul className="text-white-50 small">
                    <li>Vendor selection and evaluation</li>
                    <li>Contract negotiation</li>
                    <li>Performance monitoring</li>
                    <li>Relationship management</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <TrendingUp size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Growth Support</h4>
                  <ul className="text-white-50 small">
                    <li>Scalability planning</li>
                    <li>Technology stack recommendations</li>
                    <li>Team building guidance</li>
                    <li>Process optimization</li>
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

export default AdvisoryPreview
