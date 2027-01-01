import React, { useEffect, useState } from 'react'
import { Alert, Badge, Button, Card, Form, Spinner } from 'react-bootstrap'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import * as adminApi from '../../api/admin-api'
import type { SquareConfig, SquareEnvironment, SquareLocation } from '../../api/admin-api'
import AdminPageHeader from './AdminPageHeader'

type FormState = {
  enabled: boolean
  environment: SquareEnvironment
  applicationId: string
  locationId: string
  accessToken: string
}

const emptyForm: FormState = {
  enabled: false,
  environment: 'SANDBOX',
  applicationId: '',
  locationId: '',
  accessToken: '',
}

function configToForm(config: SquareConfig): FormState {
  return {
    enabled: config.enabled,
    environment: config.environment === 'PRODUCTION' ? 'PRODUCTION' : 'SANDBOX',
    applicationId: config.applicationId ?? '',
    locationId: config.locationId ?? '',
    accessToken: '',
  }
}

export default function AdminPayments() {
  const queryClient = useQueryClient()
  const [form, setForm] = useState<FormState>(emptyForm)
  const [locations, setLocations] = useState<SquareLocation[]>([])
  const [testMessage, setTestMessage] = useState<{ ok: boolean; text: string } | null>(null)
  const [saveMessage, setSaveMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const {
    data: config,
    isLoading,
    isError,
    error: loadError,
  } = useQuery({
    queryKey: ['getSquareConfig'],
    queryFn: () => adminApi.getSquareConfig(),
  })

  useEffect(() => {
    if (config) {
      setForm(configToForm(config))
    }
  }, [config])

  const saveMut = useMutation({
    mutationFn: (input: adminApi.UpdateSquareConfigInput) => adminApi.updateSquareConfig(input),
    onSuccess: (updated) => {
      // Access token lives only in Secrets Manager — never store it in browser storage.
      setForm(configToForm(updated))
      setSaveMessage('Square settings saved.')
      setError(null)
      void queryClient.setQueryData(['getSquareConfig'], updated)
    },
    onError: (err) => {
      setSaveMessage(null)
      setError(err instanceof Error ? err.message : String(err))
    },
  })

  const testMut = useMutation({
    mutationFn: () => adminApi.testSquareConnection(),
    onSuccess: (result) => {
      setLocations(result.locations ?? [])
      setTestMessage({ ok: result.ok, text: result.message })
      setError(null)
      if (result.locations?.length === 1 && !form.locationId) {
        setForm((prev) => ({ ...prev, locationId: result.locations[0].id }))
      }
    },
    onError: (err) => {
      setTestMessage({
        ok: false,
        text: err instanceof Error ? err.message : String(err),
      })
    },
  })

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaveMessage(null)
    setError(null)

    const input: adminApi.UpdateSquareConfigInput = {
      enabled: form.enabled,
      environment: form.environment,
      applicationId: form.applicationId.trim() || null,
      locationId: form.locationId.trim() || null,
    }

    // Blank token input preserves the existing Secrets Manager token.
    const token = form.accessToken.trim()
    if (token) {
      input.accessToken = token
    }

    saveMut.mutate(input)
  }

  const locationOptions = (() => {
    const byId = new Map<string, SquareLocation>()
    for (const loc of locations) byId.set(loc.id, loc)
    if (form.locationId && !byId.has(form.locationId)) {
      byId.set(form.locationId, {
        id: form.locationId,
        name: form.locationId,
        status: 'SAVED',
      })
    }
    return Array.from(byId.values())
  })()

  return (
    <>
      <AdminPageHeader
        eyebrow="Billing"
        title="Payments"
        description="Configure Square Checkout for Buy Now packages on the public services page."
      />

      {error && (
        <Alert variant="danger" dismissible onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {saveMessage && (
        <Alert variant="success" dismissible onClose={() => setSaveMessage(null)}>
          {saveMessage}
        </Alert>
      )}

      {isLoading && (
        <div className="text-center py-5">
          <Spinner animation="border" role="status" variant="light">
            <span className="visually-hidden">Loading Square config…</span>
          </Spinner>
        </div>
      )}

      {isError && (
        <Alert variant="danger">
          {loadError instanceof Error ? loadError.message : 'Failed to load Square config.'}
        </Alert>
      )}

      {!isLoading && !isError && (
        <Card className="admin-card">
          <Card.Body>
            <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
              <h2 className="admin-card-heading mb-0 me-2">Square Checkout</h2>
              {config?.enabled ? (
                <Badge bg="success">Enabled</Badge>
              ) : (
                <Badge bg="secondary">Disabled</Badge>
              )}
              <Badge bg={form.environment === 'PRODUCTION' ? 'warning' : 'info'}>
                {form.environment}
              </Badge>
              {config?.hasAccessToken ? (
                <Badge bg="success">
                  Token saved
                  {config.accessTokenLast4 ? ` · ····${config.accessTokenLast4}` : ''}
                </Badge>
              ) : (
                <Badge bg="secondary">No access token</Badge>
              )}
            </div>

            <p className="text-white-50 small mb-4">
              Credentials are stored server-side. The access token is never returned by the API and
              is never saved in browser storage. Leave the token field blank to keep the existing
              token.
            </p>

            <Form onSubmit={handleSave}>
              <Form.Group className="mb-3">
                <Form.Check
                  type="switch"
                  id="square-enabled"
                  label="Square Checkout Enabled"
                  checked={form.enabled}
                  onChange={(e) => setForm((prev) => ({ ...prev, enabled: e.target.checked }))}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Environment</Form.Label>
                <Form.Select
                  value={form.environment}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      environment: e.target.value as SquareEnvironment,
                    }))
                  }
                >
                  <option value="SANDBOX">Sandbox</option>
                  <option value="PRODUCTION">Production</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Application ID</Form.Label>
                <Form.Control
                  type="text"
                  autoComplete="off"
                  value={form.applicationId}
                  onChange={(e) => setForm((prev) => ({ ...prev, applicationId: e.target.value }))}
                  placeholder="sq0idp-…"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Location ID</Form.Label>
                {locationOptions.length > 0 ? (
                  <Form.Select
                    value={form.locationId}
                    onChange={(e) => setForm((prev) => ({ ...prev, locationId: e.target.value }))}
                  >
                    <option value="">Select a location…</option>
                    {locationOptions.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.name === loc.id
                          ? loc.id
                          : `${loc.name} (${loc.id})${loc.status ? ` — ${loc.status}` : ''}`}
                      </option>
                    ))}
                  </Form.Select>
                ) : (
                  <Form.Control
                    type="text"
                    autoComplete="off"
                    value={form.locationId}
                    onChange={(e) => setForm((prev) => ({ ...prev, locationId: e.target.value }))}
                    placeholder="Run Test Connection to pick a location, or paste an ID"
                  />
                )}
                <Form.Text className="text-white-50">
                  Use Test Connection to load locations from Square, then pick one.
                </Form.Text>
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Square Access Token</Form.Label>
                <Form.Control
                  type="password"
                  autoComplete="new-password"
                  value={form.accessToken}
                  onChange={(e) => setForm((prev) => ({ ...prev, accessToken: e.target.value }))}
                  placeholder={
                    config?.hasAccessToken
                      ? `Saved token ending in ${config.accessTokenLast4 ?? '****'} — leave blank to keep`
                      : 'Paste a new Square access token'
                  }
                />
                <Form.Text className="text-white-50">
                  Masked input. Leaving this blank preserves the existing saved token.
                </Form.Text>
              </Form.Group>

              <div className="d-flex flex-wrap gap-2">
                <Button type="submit" variant="primary" disabled={saveMut.isPending}>
                  {saveMut.isPending ? 'Saving…' : 'Save settings'}
                </Button>
                <Button
                  type="button"
                  variant="outline-light"
                  disabled={testMut.isPending}
                  onClick={() => {
                    setTestMessage(null)
                    testMut.mutate()
                  }}
                >
                  {testMut.isPending ? 'Testing…' : 'Test Connection'}
                </Button>
              </div>
            </Form>

            {testMessage && (
              <Alert variant={testMessage.ok ? 'success' : 'danger'} className="mt-4 mb-0">
                <strong>{testMessage.ok ? 'Connection OK' : 'Connection failed'}</strong>
                <div>{testMessage.text}</div>
                {locations.length > 0 && (
                  <div className="mt-2 small">
                    {locations.length} location{locations.length === 1 ? '' : 's'} loaded — choose one
                    above.
                  </div>
                )}
              </Alert>
            )}

            {config?.updatedAt && (
              <p className="text-white-50 small mt-4 mb-0">
                Last updated: {new Date(config.updatedAt).toLocaleString()}
              </p>
            )}
          </Card.Body>
        </Card>
      )}
    </>
  )
}
