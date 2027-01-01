import React, { useMemo, useState } from 'react'
import { Row, Col, Card } from 'react-bootstrap'
import { CheckCircle2, ShoppingBag } from 'lucide-react'
import SEO from '../../common/SEO'
import PreviewBase from '../PreviewBase'
import TemplatePreviewFrame from './TemplatePreviewFrame'
import './preview-mockups.scss'

type Category = 'All' | 'Apparel' | 'Gear' | 'Digital'

type Product = {
  id: string
  name: string
  price: number
  category: Exclude<Category, 'All'>
}

const catalog: Product[] = [
  { id: 'tee', name: 'Studio Tee', price: 32, category: 'Apparel' },
  { id: 'cap', name: 'Field Cap', price: 24, category: 'Apparel' },
  { id: 'kit', name: 'Launch Kit', price: 89, category: 'Gear' },
  { id: 'bag', name: 'Courier Tote', price: 48, category: 'Gear' },
  { id: 'guide', name: 'Brand Guide PDF', price: 19, category: 'Digital' },
  { id: 'preset', name: 'Preset Pack', price: 29, category: 'Digital' }
]

const features = [
  'Interactive storefront catalog with category filters',
  'Add-to-cart flow with live mini cart and subtotal',
  'Checkout-ready product cards and inventory cues',
  'Foundation for payments, inventory, and order management'
]

const CommerceMockup: React.FC = () => {
  const [category, setCategory] = useState<Category>('All')
  const [cart, setCart] = useState<Record<string, number>>({})
  const [cartOpen, setCartOpen] = useState(false)

  const products = useMemo(
    () => catalog.filter((item) => category === 'All' || item.category === category),
    [category]
  )

  const lines = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => {
          const product = catalog.find((item) => item.id === id)
          return product ? { ...product, qty } : null
        })
        .filter(Boolean) as Array<Product & { qty: number }>,
    [cart]
  )

  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0)
  const count = lines.reduce((sum, line) => sum + line.qty, 0)

  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
    setCartOpen(true)
  }

  return (
    <div className="preview-mock">
      <div className="preview-mock__nav">
        <div className="preview-mock__brand">North Market</div>
        <button
          type="button"
          className="preview-mock__cta"
          onClick={() => setCartOpen((open) => !open)}
          style={{ padding: '0.4rem 0.7rem' }}
          aria-expanded={cartOpen}
        >
          <ShoppingBag size={14} className="me-1" />
          Cart ({count})
        </button>
      </div>

      <div className="preview-mock__body">
        <div className="preview-mock__store">
          {cartOpen && (
            <div className="preview-mock__cart preview-mock__cart--drawer">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h4 className="mb-0">Mini cart</h4>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  style={{ border: 0, background: 'transparent', color: 'var(--pm-muted)', fontWeight: 700 }}
                >
                  Close
                </button>
              </div>
              {lines.length === 0 ? (
                <p className="mb-0" style={{ color: 'var(--pm-muted)', fontSize: '0.8rem' }}>
                  Your cart is empty. Add a product to see the live subtotal.
                </p>
              ) : (
                <>
                  <div className="preview-mock__list mb-2">
                    {lines.map((line) => (
                      <div key={line.id} className="preview-mock__list-item">
                        <span>
                          {line.name} × {line.qty}
                        </span>
                        <strong>${(line.price * line.qty).toFixed(2)}</strong>
                      </div>
                    ))}
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <strong>Subtotal</strong>
                    <strong style={{ color: 'var(--pm-accent)' }}>${subtotal.toFixed(2)}</strong>
                  </div>
                </>
              )}
            </div>
          )}

          <div className="preview-mock__pill-row">
            {(['All', 'Apparel', 'Gear', 'Digital'] as const).map((item) => (
              <button
                key={item}
                type="button"
                className={category === item ? 'is-active' : ''}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="preview-mock__products">
            {products.map((product) => (
              <div className="preview-mock__product" key={product.id}>
                <div className="preview-mock__product-swatch" />
                <div className="preview-mock__product-body">
                  <h5>{product.name}</h5>
                  <p>${product.price.toFixed(2)} · {product.category}</p>
                  <button type="button" className="preview-mock__cta" onClick={() => addToCart(product.id)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const CommercePreview: React.FC = () => {
  return (
    <>
      <SEO
        title="Commerce Package Preview"
        description="View details of our Commerce package"
        canonical="https://byteverseinnov.com/preview/commerce"
      />
      <PreviewBase
        title="Commerce & Custom Builds Preview"
        subtitle="E-commerce platform and custom application development"
      >
        <Row className="mb-4">
          <Col lg={10} className="mx-auto">
            <TemplatePreviewFrame url="https://shop.yourbusiness.com" initialTheme="warm-gold">
              <CommerceMockup />
            </TemplatePreviewFrame>
          </Col>
        </Row>
        <Row className="mb-5">
          <Col md={8} className="mx-auto">
            <Card className="service-card text-white preview-included">
              <Card.Body>
                <h3 className="text-white preview-included__title">What&apos;s Included</h3>
                <ul className="text-white-50 mb-0">
                  {features.map((feature) => (
                    <li key={feature} className="mb-2 d-flex align-items-start gap-2">
                      <CheckCircle2 size={16} className="text-primary mt-1 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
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

export default CommercePreview
