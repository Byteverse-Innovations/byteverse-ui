import SEO from '../../common/SEO'
import React from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { ShoppingCart, Smartphone, CreditCard, Package } from 'lucide-react'
import PreviewBase from '../PreviewBase'

const CommercePreview: React.FC = () => {
  return (
    <>
      <SEO title="Commerce Package Preview" description="View details of our Commerce package" canonical="https://byteverseinnov.com/preview/commerce" />
    <PreviewBase
      title="Commerce & Custom Builds Preview"
      subtitle="E-commerce platform and custom application development"
    >
      <Row className="mb-5">
        <Col md={10} className="mx-auto">
          <Card className="service-card text-white mb-4">
            <Card.Body>
              <h3 className="text-white mb-3">Sample E-Commerce Store</h3>
              <div className="bg-dark p-4 rounded">
                <Row className="g-3">
                  <Col md={3}>
                    <div className="bg-secondary p-3 rounded text-center">
                      <div className="text-white-50 mb-2">Product 1</div>
                      <div className="text-primary">$49.99</div>
                    </div>
                  </Col>
                  <Col md={3}>
                    <div className="bg-secondary p-3 rounded text-center">
                      <div className="text-white-50 mb-2">Product 2</div>
                      <div className="text-primary">$79.99</div>
                    </div>
                  </Col>
                  <Col md={3}>
                    <div className="bg-secondary p-3 rounded text-center">
                      <div className="text-white-50 mb-2">Product 3</div>
                      <div className="text-primary">$99.99</div>
                    </div>
                  </Col>
                  <Col md={3}>
                    <div className="bg-secondary p-3 rounded text-center">
                      <div className="text-white-50 mb-2">Product 4</div>
                      <div className="text-primary">$129.99</div>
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
                  <ShoppingCart size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">E-Commerce Features</h4>
                  <ul className="text-white-50 small">
                    <li>Product catalog management</li>
                    <li>Shopping cart and checkout</li>
                    <li>Inventory tracking</li>
                    <li>Order management system</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <CreditCard size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Payment Integration</h4>
                  <ul className="text-white-50 small">
                    <li>Secure payment processing</li>
                    <li>Multiple payment methods</li>
                    <li>Recurring billing support</li>
                    <li>PCI compliance</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <Smartphone size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Mobile Apps</h4>
                  <ul className="text-white-50 small">
                    <li>iOS and Android development</li>
                    <li>Cross-platform solutions</li>
                    <li>Native performance</li>
                    <li>App store deployment</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card className="service-card text-white h-100">
                <Card.Body>
                  <Package size={32} className="text-primary mb-3" />
                  <h4 className="text-white mb-3">Custom Solutions</h4>
                  <ul className="text-white-50 small">
                    <li>Tailored to your requirements</li>
                    <li>Third-party integrations</li>
                    <li>API development</li>
                    <li>Scalable architecture</li>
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

export default CommercePreview
