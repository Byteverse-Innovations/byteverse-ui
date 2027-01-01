import React, { useState } from 'react'
import { Alert, Form, Modal, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { Lock, Package, ShieldCheck } from 'lucide-react'
import {
  createSquareCheckout,
  isSquareUnavailableError,
} from '../../api/square-checkout-api'
import { formatMoney } from '../utils/formatMoney'

export type CheckoutSelection = {
  serviceId: string
  serviceName: string
  addonIds: string[]
  addonNames: string[]
  /** Display-only total from the catalog picker; backend recomputes authoritative pricing. */
  displayTotal: string
  chargeAmount?: number | null
}

type CheckoutModalProps = {
  show: boolean
  selection: CheckoutSelection | null
  onHide: () => void
}

function buildContactPath(selection: CheckoutSelection): string {
  const params = new URLSearchParams()
  params.set('service', selection.serviceName)
  if (selection.addonIds.length > 0) {
    params.set('addons', selection.addonIds.join(','))
    params.set('addonNames', selection.addonNames.join(','))
  }
  if (selection.displayTotal) {
    params.set('total', selection.displayTotal)
  }
  return `/contact?${params.toString()}`
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ show, selection, onHide }) => {
  const [customerName, setCustomerName] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [unavailable, setUnavailable] = useState(false)
  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean }>({})

  const resetLocalState = () => {
    setCustomerName('')
    setCustomerEmail('')
    setCustomerPhone('')
    setNotes('')
    setSubmitting(false)
    setError(null)
    setUnavailable(false)
    setTouched({})
  }

  const handleHide = () => {
    if (submitting) return
    resetLocalState()
    onHide()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selection) return

    setTouched({ name: true, email: true })
    const trimmedName = customerName.trim()
    const trimmedEmail = customerEmail.trim()
    if (!trimmedName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return
    }

    setSubmitting(true)
    setError(null)
    setUnavailable(false)

    try {
      const result = await createSquareCheckout({
        serviceId: selection.serviceId,
        addonIds: selection.addonIds,
        customerName: trimmedName,
        customerEmail: trimmedEmail,
        customerPhone: customerPhone.trim() || undefined,
        notes: notes.trim() || undefined,
        redirectUrl: `${window.location.origin}/services?checkout=success`,
      })
      window.location.assign(result.checkoutUrl)
    } catch (err) {
      if (isSquareUnavailableError(err)) {
        setUnavailable(true)
        setError(
          'Online checkout is not available right now. You can still reach out — we’ll follow up with payment options.'
        )
      } else {
        setError(err instanceof Error ? err.message : 'Unable to start checkout. Please try again.')
      }
      setSubmitting(false)
    }
  }

  if (!selection) return null

  const contactPath = buildContactPath(selection)
  const totalLabel =
    selection.displayTotal ||
    (typeof selection.chargeAmount === 'number' ? formatMoney(selection.chargeAmount) : null)
  const nameInvalid = touched.name && !customerName.trim()
  const emailInvalid = touched.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())

  return (
    <Modal
      show={show}
      onHide={handleHide}
      centered
      className="checkout-modal"
      dialogClassName="checkout-modal__dialog"
      backdrop="static"
    >
      <Modal.Header closeButton={!submitting} className="checkout-modal__header">
        <div>
          <p className="checkout-modal__eyebrow mb-1">Secure checkout</p>
          <Modal.Title as="h2" className="checkout-modal__title h4 mb-0">
            Complete your order
          </Modal.Title>
        </div>
      </Modal.Header>
      <Form onSubmit={handleSubmit} noValidate>
        <Modal.Body className="checkout-modal__body">
          <section className="checkout-summary" aria-label="Order summary">
            <div className="checkout-summary__header">
              <Package size={18} aria-hidden="true" />
              <span>Order summary</span>
            </div>
            <div className="checkout-summary__row">
              <span className="checkout-summary__label">Package</span>
              <span className="checkout-summary__value">{selection.serviceName}</span>
            </div>
            {selection.addonNames.length > 0 && (
              <div className="checkout-summary__addons">
                <div className="checkout-summary__label mb-1">Add-ons</div>
                <ul className="checkout-summary__addon-list">
                  {selection.addonNames.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </div>
            )}
            {totalLabel && (
              <div className="checkout-summary__total">
                <span>Total</span>
                <strong>{totalLabel}</strong>
              </div>
            )}
            <div className="checkout-summary__trust">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>Powered by Square</span>
            </div>
          </section>

          {error && (
            <Alert variant={unavailable ? 'warning' : 'danger'} className="checkout-modal__alert mb-3">
              {error}
              {unavailable && (
                <div className="mt-2">
                  <Link to={contactPath} className="alert-link" onClick={handleHide}>
                    Continue to contact form
                  </Link>
                </div>
              )}
            </Alert>
          )}

          {!unavailable && (
            <div className="checkout-form-grid">
              <Form.Group className="mb-3" controlId="checkout-name">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  required
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                  disabled={submitting}
                  isInvalid={nameInvalid}
                />
                <Form.Control.Feedback type="invalid">Please enter your name.</Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mb-3" controlId="checkout-email">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  required
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                  disabled={submitting}
                  isInvalid={emailInvalid}
                />
                <Form.Control.Feedback type="invalid">
                  Enter a valid email for your Square receipt.
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mb-3" controlId="checkout-phone">
                <Form.Label>
                  Phone <span className="checkout-optional">(optional)</span>
                </Form.Label>
                <Form.Control
                  type="tel"
                  autoComplete="tel"
                  placeholder="(555) 555-5555"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  disabled={submitting}
                />
              </Form.Group>
              <Form.Group className="mb-0" controlId="checkout-notes">
                <Form.Label>
                  Notes <span className="checkout-optional">(optional)</span>
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Anything we should know before kickoff?"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  disabled={submitting}
                />
              </Form.Group>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer className="checkout-modal__footer">
          {unavailable ? (
            <Link to={contactPath} className="btn btn-primary checkout-modal__submit" onClick={handleHide}>
              Contact Byteverse
            </Link>
          ) : (
            <button
              type="submit"
              className="btn btn-primary checkout-modal__submit"
              disabled={submitting}
            >
              {submitting ? (
                <span className="d-inline-flex align-items-center justify-content-center gap-2">
                  <Spinner animation="border" size="sm" role="status" />
                  <span>Redirecting to Square…</span>
                </span>
              ) : (
                <span className="d-inline-flex align-items-center justify-content-center gap-2">
                  <Lock size={16} aria-hidden="true" />
                  <span>Continue to Square Checkout</span>
                </span>
              )}
            </button>
          )}
          <Link
            to={contactPath}
            className="checkout-modal__inquire"
            onClick={handleHide}
          >
            Prefer to ask a question first? Contact us
          </Link>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}

export default CheckoutModal
