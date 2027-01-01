import React, { useState } from 'react'
import { Alert, Form, Modal, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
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

  const resetLocalState = () => {
    setCustomerName('')
    setCustomerEmail('')
    setCustomerPhone('')
    setNotes('')
    setSubmitting(false)
    setError(null)
    setUnavailable(false)
  }

  const handleHide = () => {
    if (submitting) return
    resetLocalState()
    onHide()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selection) return

    setSubmitting(true)
    setError(null)
    setUnavailable(false)

    try {
      const result = await createSquareCheckout({
        serviceId: selection.serviceId,
        addonIds: selection.addonIds,
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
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

  return (
    <Modal show={show} onHide={handleHide} centered className="checkout-modal" backdrop="static">
      <Modal.Header closeButton={!submitting}>
        <Modal.Title>Checkout</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <div className="mb-3">
            <div className="text-white-50 small text-uppercase mb-1">Selected package</div>
            <div className="fw-semibold text-white">{selection.serviceName}</div>
            {selection.addonNames.length > 0 && (
              <ul className="mb-0 mt-2 small text-white-50">
                {selection.addonNames.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            )}
            {totalLabel && (
              <div className="mt-2">
                <span className="text-white-50 me-2">Total</span>
                <strong className="text-primary">{totalLabel}</strong>
              </div>
            )}
          </div>

          {error && (
            <Alert variant={unavailable ? 'warning' : 'danger'} className="mb-3">
              {error}
              {unavailable && (
                <div className="mt-2">
                  <Link to={contactPath} className="alert-link">
                    Continue to contact form
                  </Link>
                </div>
              )}
            </Alert>
          )}

          {!unavailable && (
            <>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  required
                  type="text"
                  autoComplete="name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  disabled={submitting}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  required
                  type="email"
                  autoComplete="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  disabled={submitting}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>
                  Phone <span className="text-white-50">(optional)</span>
                </Form.Label>
                <Form.Control
                  type="tel"
                  autoComplete="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  disabled={submitting}
                />
              </Form.Group>
              <Form.Group className="mb-0">
                <Form.Label>
                  Notes <span className="text-white-50">(optional)</span>
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  disabled={submitting}
                />
              </Form.Group>
            </>
          )}
        </Modal.Body>
        <Modal.Footer className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center gap-2">
          {unavailable ? (
            <Link to={contactPath} className="btn btn-primary w-100" onClick={handleHide}>
              Contact Byteverse
            </Link>
          ) : (
            <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
              {submitting ? (
                <span className="d-inline-flex align-items-center justify-content-center gap-2">
                  <Spinner animation="border" size="sm" role="status" />
                  <span>Redirecting…</span>
                </span>
              ) : (
                'Continue to Square Checkout'
              )}
            </button>
          )}
          <Link
            to={contactPath}
            className="btn btn-link text-white-50 text-decoration-none px-0"
            onClick={handleHide}
          >
            Prefer to inquire first? Contact us
          </Link>
        </Modal.Footer>
      </Form>
    </Modal>
  )
}

export default CheckoutModal
