import React from 'react'
import { Container, Row, Col, Card, Alert } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'
import './services.scss'

interface PreviewBaseProps {
  title: string
  subtitle: string
  children: React.ReactNode
}

const PreviewBase: React.FC<PreviewBaseProps> = ({ title, subtitle, children }) => {
  return (
    <Container fluid className="py-0 site-page">
      <Row className="mb-0">
        <Col className="d-flex flex-row align-items-center justify-content-center page-hero-wrap px-3 px-md-4 px-lg-5">
          <div className="d-flex flex-column text-center page-hero">
            <h1 className="page-hero__title text-white">{title}</h1>
            <p className="page-hero__lead mb-0 gray-2">{subtitle}</p>
          </div>
        </Col>
      </Row>

      <div className="section-break" aria-hidden="true">
        <span className="section-break__diamond" />
      </div>

      <div className="page-main px-3 px-md-4 px-lg-5">
        <Row className="justify-content-center mb-4">
          <Col md={10}>
            <Alert variant="info" className="d-flex align-items-start">
              <AlertCircle className="me-2 mt-1 flex-shrink-0" size={20} />
              <div>
                <strong>Sample Preview</strong> — This page shows representative examples of what you'll receive with this package. 
                Your actual deliverable will be customized to your specific business needs and brand.
              </div>
            </Alert>
          </Col>
        </Row>

        {children}

        <div className="section-break section-break--flip" aria-hidden="true">
          <span className="section-break__diamond" />
        </div>

        <Row className="mb-0 section-fade-in page-cta-row">
          <Col lg={8} className="mx-auto text-center">
            <h2 className="page-section-heading text-white">Ready to Get Started?</h2>
            <p className="page-section-lead gray-2 mb-3">
              Let's bring your vision to life with a solution tailored to your needs.
            </p>
            <div className="d-flex flex-column flex-md-row gap-3 justify-content-center">
              <Link className="btn btn-primary btn-lg" to="/contact">
                Get This Package
              </Link>
              <Link className="btn btn-outline-light btn-lg cta-btn-secondary" to="/services">
                View All Services
              </Link>
            </div>
          </Col>
        </Row>
      </div>
    </Container>
  )
}

export default PreviewBase
