import SEO from '../../common/SEO'
import React from 'react'
import { Row, Col, Card, ListGroup } from 'react-bootstrap'
import { Wrench, Monitor, Wifi, HardDrive } from 'lucide-react'
import PreviewBase from '../PreviewBase'

const OnsitePreview: React.FC = () => {
  const services = [
    {
      icon: Wrench,
      name: 'IT Support',
      rate: '$95/hr',
      details: ['1 hour minimum', '$125/hr after hours', '$50 trip fee outside service area', 'Hardware and software troubleshooting']
    },
    {
      icon: Monitor,
      name: 'PC Diagnosis & Repair',
      rate: '$75 diagnosis',
      details: ['Diagnosis fee credited to repair', 'Repair from $125 + parts', 'Performance tune-up', 'Virus and malware removal']
    },
    {
      icon: HardDrive,
      name: 'POS Setup',
      rate: '$350 first station',
      details: ['$150 each additional station', 'Hardware installation', 'Software configuration', 'Staff training']
    },
    {
      icon: Wifi,
      name: 'Network Setup',
      rate: '$450 (up to 5 devices)',
      details: ['$900 for up to 15 devices', 'Router and switch configuration', 'WiFi optimization', 'Security setup']
    }
  ]

  return (
    <>
      <SEO title="Onsite Package Preview" description="View details of our Onsite package" canonical="https://byteverseinnov.com/preview/onsite" />
    <PreviewBase
      title="On-Site Services Preview"
      subtitle="Expert on-site IT support and services at your location"
    >
      <Row className="mb-5">
        <Col md={10} className="mx-auto">
          <Card className="service-card text-white mb-4">
            <Card.Body>
              <h3 className="text-white mb-3">Service Checklist Example</h3>
              <div className="bg-dark p-4 rounded">
                <div className="mb-3">
                  <div className="text-primary fw-bold mb-2">Network Setup - Office Visit</div>
                  <ListGroup variant="flush">
                    <ListGroup.Item className="bg-transparent border-secondary text-white-50 small">
                      ✓ Survey office layout and device placement
                    </ListGroup.Item>
                    <ListGroup.Item className="bg-transparent border-secondary text-white-50 small">
                      ✓ Install and configure router
                    </ListGroup.Item>
                    <ListGroup.Item className="bg-transparent border-secondary text-white-50 small">
                      ✓ Set up WiFi with secure password
                    </ListGroup.Item>
                    <ListGroup.Item className="bg-transparent border-secondary text-white-50 small">
                      ✓ Connect and test all devices
                    </ListGroup.Item>
                    <ListGroup.Item className="bg-transparent border-secondary text-white-50 small">
                      ✓ Configure printer and shared resources
                    </ListGroup.Item>
                    <ListGroup.Item className="bg-transparent border-secondary text-white-50 small">
                      ✓ Document network setup and passwords
                    </ListGroup.Item>
                  </ListGroup>
                </div>
              </div>
            </Card.Body>
          </Card>

          <Row className="g-4">
            {services.map((service, idx) => {
              const IconComponent = service.icon
              return (
    <>
      <SEO title="Onsite Package Preview" description="View details of our Onsite package" canonical="https://byteverseinnov.com/preview/onsite" />
                <Col md={6} key={idx}>
                  <Card className="service-card text-white h-100">
                    <Card.Body>
                      <IconComponent size={32} className="text-primary mb-3" />
                      <h4 className="text-white mb-2">{service.name}</h4>
                      <div className="text-primary fs-5 fw-bold mb-3">{service.rate}</div>
                      <ul className="text-white-50 small mb-0">
                        {service.details.map((detail, i) => (
                          <li key={i} className="mb-2">{detail}</li>
                        ))}
                      </ul>
                    </Card.Body>
                  </Card>
                </Col>
              )
            })}
          </Row>

          <Card className="service-card text-white mt-4">
            <Card.Body>
              <h4 className="text-white mb-3">Service Area</h4>
              <p className="text-white-50 mb-2">
                We provide on-site services throughout South Florida, with our primary service area in Hollywood, FL and surrounding communities.
              </p>
              <p className="text-white-50 mb-0">
                <strong className="text-white">Additional trip fee:</strong> $50 for locations outside our standard service area.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </PreviewBase>
    </>
  )
}

export default OnsitePreview
