import SEO from '../../common/SEO'
import React from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { Layout, PenTool, TrendingUp, FileText } from 'lucide-react'
import PreviewBase from '../PreviewBase'

const LaunchPreview: React.FC = () => {
  return (
    <>
      <SEO title="Launch Package Preview" description="View details of our Launch package" canonical="https://byteverseinnov.com/preview/launch" />
    <PreviewBase
      title="Launch Package Preview"
      subtitle="Custom-designed website with up to 10 pages, blog, and comprehensive SEO"
    >
      <Row className="mb-5">
        <Col md={10} className="mx-auto">
          <Row className="g-4">
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <Layout size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Custom Design</h4>
                  <ul className="text-white-50 small">
                    <li>Fully custom visual design tailored to your brand</li>
                    <li>Up to 10 unique pages</li>
                    <li>Custom graphics and imagery</li>
                    <li>Professional typography and color palette</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <FileText size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Blog Platform</h4>
                  <ul className="text-white-50 small">
                    <li>Custom blog design and layout</li>
                    <li>Content management system</li>
                    <li>Post categories and tags</li>
                    <li>RSS feed for subscribers</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <TrendingUp size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Full SEO Setup</h4>
                  <ul className="text-white-50 small">
                    <li>Comprehensive keyword research</li>
                    <li>On-page SEO optimization</li>
                    <li>Schema markup implementation</li>
                    <li>XML sitemap and robots.txt</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <PenTool size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Analytics & Insights</h4>
                  <ul className="text-white-50 small">
                    <li>Google Analytics integration</li>
                    <li>Performance tracking</li>
                    <li>User behavior insights</li>
                    <li>Conversion tracking</li>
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

export default LaunchPreview
