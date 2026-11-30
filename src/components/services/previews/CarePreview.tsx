import SEO from '../../common/SEO'
import React from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { Server, Bell, Clock, Headphones } from 'lucide-react'
import PreviewBase from '../PreviewBase'

const CarePreview: React.FC = () => {
  const tiers = [
    {
      name: 'Essential',
      price: '$150/mo',
      features: ['Hosting & updates', 'Automated backups', 'SSL certificate', '1 hour support/month', 'Email support']
    },
    {
      name: 'Business',
      price: '$350/mo',
      features: ['Everything in Essential', 'Security monitoring', 'Uptime alerts', '3 hours support/month', 'Priority response', 'Monthly reports']
    },
    {
      name: 'Pro',
      price: '$750/mo',
      features: ['Everything in Business', 'Managed devices (up to 10 users)', '6 hours support/month', 'Phone support', '24/7 monitoring', 'Quarterly reviews']
    }
  ]

  return (
    <>
      <SEO title="Care Package Preview" description="View details of our Care package" canonical="https://byteverseinnov.com/preview/care" />
    <PreviewBase
      title="Byteverse Care Preview"
      subtitle="Ongoing maintenance, monitoring, and support to keep your systems running smoothly"
    >
      <Row className="mb-5">
        <Col md={10} className="mx-auto">
          <Card className="service-card text-white mb-4">
            <Card.Body>
              <h3 className="text-white mb-4 text-center">Care Plan Tiers</h3>
              <Row className="g-4">
                {tiers.map((tier, idx) => (
                  <Col md={4} key={idx}>
                    <Card className="bg-dark border-primary h-100">
                      <Card.Body>
                        <h4 className="text-primary text-center mb-3">{tier.name}</h4>
                        <div className="text-center mb-4">
                          <div className="fs-3 fw-bold text-white">{tier.price}</div>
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

          <Row className="g-4">
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <Server size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Hosting & Maintenance</h4>
                  <ul className="text-white-50 small">
                    <li>Secure, reliable hosting</li>
                    <li>Regular software updates</li>
                    <li>Performance optimization</li>
                    <li>SSL certificate management</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <Bell size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Monitoring & Alerts</h4>
                  <ul className="text-white-50 small">
                    <li>24/7 uptime monitoring</li>
                    <li>Security threat detection</li>
                    <li>Performance tracking</li>
                    <li>Instant notifications</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <Clock size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Automated Backups</h4>
                  <ul className="text-white-50 small">
                    <li>Daily automated backups</li>
                    <li>30-day retention</li>
                    <li>One-click restore</li>
                    <li>Offsite storage</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <Headphones size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Support & Response</h4>
                  <ul className="text-white-50 small">
                    <li>Dedicated support hours</li>
                    <li>Email and phone support</li>
                    <li>Priority response times</li>
                    <li>Issue tracking</li>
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

export default CarePreview
