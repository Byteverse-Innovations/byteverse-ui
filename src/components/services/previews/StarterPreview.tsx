import React from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { Home, Users, Briefcase, Mail, FileText, Shield } from 'lucide-react'
import SEO from '../../common/SEO'
import PreviewBase from '../PreviewBase'

const StarterPreview: React.FC = () => {
  const pages = [
    { icon: Home, title: 'Home', description: 'Welcome page with hero section and key highlights' },
    { icon: Users, title: 'About Us', description: 'Company story, mission, and team introduction' },
    { icon: Briefcase, title: 'Services', description: 'Overview of what you offer' },
    { icon: Mail, title: 'Contact Us', description: 'Contact form and business information' },
    { icon: FileText, title: 'Terms of Service', description: 'Legal terms and conditions' },
    { icon: Shield, title: 'Privacy Policy', description: 'Privacy and data protection policy' }
  ]

  const features = [
    'Mobile-responsive template design',
    'Professional color scheme and typography',
    'Contact form with email notifications',
    'Basic on-page SEO (titles, meta descriptions)',
    'Google Business Profile setup',
    'SSL certificate and secure hosting',
    'Fast loading times',
    'Basic accessibility standards'
  ]

  return (
    <>
      <SEO
        title="Starter Package Preview"
        description="Essential 6-page website package perfect for small businesses and startups. Includes Home, About, Services, Contact, Terms, and Privacy pages."
        canonical="https://byteverseinnov.com/preview/starter"
      />
      <PreviewBase
      title="Starter Package Preview"
      subtitle="A complete 6-page professional website to establish your online presence"
    >
      <Row className="mb-5">
        <Col md={8} className="mx-auto">
          <Card className="service-card text-white mb-4">
            <Card.Body>
              <h3 className="text-white mb-3">Included Pages</h3>
              <Row className="g-3">
                {pages.map((page, idx) => {
                  const IconComponent = page.icon
                  return (
                    <Col md={6} key={idx}>
                      <div className="d-flex align-items-start">
                        <IconComponent size={20} className="text-primary me-2 mt-1 flex-shrink-0" />
                        <div>
                          <h6 className="text-white mb-1">{page.title}</h6>
                          <p className="small gray-2 mb-0">{page.description}</p>
                        </div>
                      </div>
                    </Col>
                  )
                })}
              </Row>
            </Card.Body>
          </Card>

          <Card className="service-card text-white">
            <Card.Body>
              <h3 className="text-white mb-3">What's Included</h3>
              <ul className="text-white-50">
                {features.map((feature, idx) => (
                  <li key={idx} className="mb-2">{feature}</li>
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

export default StarterPreview
