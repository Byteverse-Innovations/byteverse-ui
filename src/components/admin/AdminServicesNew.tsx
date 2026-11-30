import React, { useEffect, useState } from 'react'
import { Table, Button, Card, Modal, Form, Alert, Badge, Tabs, Tab } from 'react-bootstrap'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import graphqlClient from '../../api/clients/graphql-client.mjs'
import { useListAllServicesQuery } from '../../api/operations/ops'
import * as adminApi from '../../api/admin-api'
import type { Service, ServiceTier } from '../../api/admin-api'
import AdminPageHeader from './AdminPageHeader'

// Safely parse tiers from AWSJSON (string or already-parsed object)
const parseTiers = (tiersData: any): ServiceTier[] => {
  if (!tiersData) return []
  try {
    if (typeof tiersData === 'string') {
      const parsed = JSON.parse(tiersData)
      return Array.isArray(parsed) ? parsed : []
    }
    return Array.isArray(tiersData) ? tiersData : []
  } catch {
    return []
  }
}

export default function AdminServices() {
  const queryClient = useQueryClient()
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Service | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [trackJobId, setTrackJobId] = useState<string | null>(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null)

  const { data: listServicesData, isLoading } = useListAllServicesQuery(graphqlClient)
  const services = listServicesData?.listAllServices ?? []

  const { data: notionStatus } = useQuery({
    queryKey: ['notionIntegrationStatus'],
    queryFn: () => adminApi.notionIntegrationStatus(),
  })

  const { data: trackedJob } = useQuery({
    queryKey: ['notionSyncJob', trackJobId],
    queryFn: () => adminApi.notionSyncJob(trackJobId!),
    enabled: !!trackJobId,
    refetchInterval: (query) => {
      const st = query.state.data?.status
      return st === 'QUEUED' || st === 'RUNNING' ? 2000 : false
    },
  })

  useEffect(() => {
    if (trackedJob?.status === 'SUCCEEDED' || trackedJob?.status === 'FAILED') {
      void queryClient.invalidateQueries({ queryKey: ['listAllServices'] })
      void queryClient.invalidateQueries({ queryKey: ['notionIntegrationStatus'] })
    }
  }, [trackedJob?.status, queryClient])

  const connectNotionMut = useMutation({
    mutationFn: adminApi.notionOAuthUrl,
    onSuccess: ({ url, state }) => {
      sessionStorage.setItem('notion_oauth_state', state)
      window.location.href = url
    },
    onError: (err) => setError(err instanceof Error ? err.message : String(err)),
  })

  const pushToNotionMut = useMutation({
    mutationFn: (serviceId: string) => adminApi.queuePushServiceToNotion(serviceId),
    onSuccess: (job) => {
      setTrackJobId(job.jobId)
      setError(null)
    },
    onError: (err) => setError(err instanceof Error ? err.message : String(err)),
  })

  const createMut = useMutation({
    mutationFn: adminApi.createService,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['listAllServices'] })
      setShowModal(false)
      setEditing(null)
    },
    onError: (err) => setError(err instanceof Error ? err.message : String(err)),
  })

  const updateMut = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Record<string, unknown> }) =>
      adminApi.updateService(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['listAllServices'] })
      setShowModal(false)
      setEditing(null)
    },
    onError: (err) => setError(err instanceof Error ? err.message : String(err)),
  })

  const deleteMut = useMutation({
    mutationFn: adminApi.deleteService,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['listAllServices'] })
      setShowDeleteConfirm(null)
    },
    onError: (err) => setError(err instanceof Error ? err.message : String(err)),
  })

  const hideService = (service: Service) => {
    updateMut.mutate({
      id: service.id,
      input: { showOnMainSite: false }
    })
  }

  const getSectionLabel = (section?: string | null) => {
    switch (section) {
      case 'PACKAGES': return 'Packages'
      case 'CONSULT_PACKAGES': return 'Consult'
      case 'PLANS': return 'Plans'
      case 'ONSITE': return 'On-site'
      case 'ADDONS': return 'Add-ons'
      default: return section || 'Other'
    }
  }

  return (
    <>
      <AdminPageHeader
        eyebrow="Catalog"
        title="Services"
        description="Manage offerings for the marketing site. DynamoDB is source of truth; Notion push is automatic."
      />

      <Tabs defaultActiveKey="services" className="mb-3">
        <Tab eventKey="services" title="Services Catalog">
          {error && (
            <Alert variant="danger" dismissible onClose={() => setError(null)}>
              {error}
            </Alert>
          )}

          <Card className="admin-card mb-3">
            <Card.Body>
              <h2 className="admin-card-heading mb-3">Notion Integration</h2>
              <div className="d-flex flex-wrap gap-2 align-items-center mb-2">
                {notionStatus?.connected ? (
                  <Badge bg="success">
                    Connected
                    {notionStatus.usesOAuth === false
                      ? ' (internal integration)'
                      : notionStatus.workspaceName
                        ? `: ${notionStatus.workspaceName}`
                        : ''}
                  </Badge>
                ) : (
                  <Badge bg="secondary">Not connected</Badge>
                )}
                {notionStatus != null && notionStatus.usesOAuth && !notionStatus.connected && (
                  <Button
                    variant="outline-light"
                    size="sm"
                    disabled={connectNotionMut.isPending}
                    onClick={() => connectNotionMut.mutate()}
                  >
                    Connect Notion
                  </Button>
                )}
              </div>
              <p className="text-white-50 small mb-0">
                Every create/update automatically pushes to Notion (one-way sync). DynamoDB is the source of truth.
              </p>
              {trackedJob && (
                <Alert variant={trackedJob.status === 'FAILED' ? 'danger' : 'info'} className="mt-3 mb-0 py-2 small">
                  Last push: {trackedJob.jobId.slice(0, 8)}… — {trackedJob.status}
                  {trackedJob.errorMessage ? `: ${trackedJob.errorMessage}` : ''}
                </Alert>
              )}
            </Card.Body>
          </Card>

          <Card className="admin-card">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <h2 className="admin-card-heading mb-0">All Services</h2>
                <Button
                  variant="primary"
                  onClick={() => {
                    setEditing(null)
                    setShowModal(true)
                  }}
                >
                  Create Service
                </Button>
              </div>
              {isLoading ? (
                <p className="text-white-50">Loading…</p>
              ) : (
                <div className="admin-table-wrap">
                  <Table responsive size="sm" className="text-white admin-table mb-0">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Section</th>
                        <th>Price</th>
                        <th>Mode</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {services.map((s) => (
                        <tr key={s.id}>
                          <td>
                            {s.name}
                            {s.isAddOn && <Badge bg="info" className="ms-2 opacity-75">Add-on</Badge>}
                          </td>
                          <td>{getSectionLabel(s.section)}</td>
                          <td>{s.price || '—'}</td>
                          <td>
                            {s.purchaseMode ? (
                              <Badge bg="secondary" className="opacity-75">
                                {s.purchaseMode.replace(/_/g, ' ')}
                              </Badge>
                            ) : '—'}
                          </td>
                          <td>
                            {!s.showOnMainSite && <Badge bg="warning" className="me-1">Hidden</Badge>}
                            {!s.isActive && <Badge bg="danger">Inactive</Badge>}
                            {s.showOnMainSite && s.isActive && <Badge bg="success">Active</Badge>}
                          </td>
                          <td>
                            <Button
                              variant="outline-light"
                              size="sm"
                              className="me-1"
                              onClick={() => {
                                setEditing(s as Service)
                                setShowModal(true)
                              }}
                            >
                              Edit
                            </Button>
                            {s.showOnMainSite && (
                              <Button
                                variant="outline-warning"
                                size="sm"
                                className="me-1"
                                onClick={() => hideService(s as Service)}
                              >
                                Hide
                              </Button>
                            )}
                            {!s.showOnMainSite && (
                              <Button
                                variant="outline-danger"
                                size="sm"
                                className="me-1"
                                onClick={() => setShowDeleteConfirm(s.id)}
                              >
                                Delete
                              </Button>
                            )}
                            {notionStatus?.connected && (
                              <Button
                                variant="outline-info"
                                size="sm"
                                disabled={pushToNotionMut.isPending}
                                onClick={() => pushToNotionMut.mutate(s.id)}
                              >
                                Push to Notion
                              </Button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              )}
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="bookings" title="Bookings">
          <Card className="admin-card">
            <Card.Body>
              <h2 className="admin-card-heading mb-3">Bookings</h2>
              <Alert variant="info">
                <strong>Coming Soon</strong> — Google Calendar integration for on-site service bookings will be managed here.
              </Alert>
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="payments" title="Payments">
          <Card className="admin-card">
            <Card.Body>
              <h2 className="admin-card-heading mb-3">Payments</h2>
              <Alert variant="info">
                <strong>Coming Soon</strong> — Square payment processing for Buy Now packages will be configured here.
              </Alert>
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" className="admin-modal">
        <Modal.Header closeButton>
          <Modal.Title>{editing ? 'Edit Service' : 'New Service'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ServiceForm
            service={editing}
            onSave={(input) => {
              setError(null)
              if (editing) {
                updateMut.mutate({ id: editing.id, input })
              } else {
                createMut.mutate(input)
              }
            }}
            onCancel={() => setShowModal(false)}
          />
        </Modal.Body>
      </Modal>

      <Modal show={!!showDeleteConfirm} onHide={() => setShowDeleteConfirm(null)} className="admin-modal">
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Alert variant="danger" className="mb-3">
            <strong>Warning:</strong> This will permanently delete the service from DynamoDB. This action cannot be undone.
          </Alert>
          <p className="text-white">Are you sure you want to delete this service?</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteConfirm(null)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => showDeleteConfirm && deleteMut.mutate(showDeleteConfirm)}
          >
            Delete Permanently
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

function ServiceForm({
  service,
  onSave,
  onCancel,
}: {
  service: Service | null
  onSave: (input: Record<string, unknown>) => void
  onCancel: () => void
}) {
  const [name, setName] = useState(service?.name ?? '')
  const [description, setDescription] = useState(service?.description ?? '')
  const [price, setPrice] = useState(service?.price ?? '')
  const [chargeAmount, setChargeAmount] = useState(service?.chargeAmount?.toString() ?? '')
  const [category, setCategory] = useState(service?.category ?? '')
  const [servicePillar, setServicePillar] = useState(service?.servicePillar ?? '')
  const [pricingModel, setPricingModel] = useState(service?.pricingModel ?? '')
  const [estimatedDuration, setEstimatedDuration] = useState(service?.estimatedDuration ?? '')
  const [showOnMainSite, setShowOnMainSite] = useState(service?.showOnMainSite ?? true)
  const [isActive, setIsActive] = useState(service?.isActive ?? true)
  
  const [purchaseMode, setPurchaseMode] = useState(service?.purchaseMode ?? '')
  const [rateType, setRateType] = useState(service?.rateType ?? '')
  const [section, setSection] = useState(service?.section ?? '')
  const [sortOrder, setSortOrder] = useState(service?.sortOrder?.toString() ?? '')
  const [previewUrl, setPreviewUrl] = useState(service?.previewUrl ?? '')
  const [includes, setIncludes] = useState((service?.includes ?? []).join('\n'))
  const [isAddOn, setIsAddOn] = useState(service?.isAddOn ?? false)
  const [tiersJson, setTiersJson] = useState(() => {
    const tiers = parseTiers(service?.tiers)
    return tiers.length > 0 ? JSON.stringify(tiers, null, 2) : ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    let tiersValue: string | undefined
    if (tiersJson.trim()) {
      try {
        const parsed = JSON.parse(tiersJson)
        tiersValue = JSON.stringify(parsed)
      } catch {
        alert('Invalid JSON in tiers field')
        return
      }
    }

    onSave({
      name,
      description: description || undefined,
      price: price || undefined,
      chargeAmount: chargeAmount ? parseFloat(chargeAmount) : undefined,
      category: category || undefined,
      servicePillar: servicePillar || undefined,
      pricingModel: pricingModel || undefined,
      estimatedDuration: estimatedDuration || undefined,
      showOnMainSite,
      isActive,
      purchaseMode: purchaseMode || undefined,
      rateType: rateType || undefined,
      section: section || undefined,
      sortOrder: sortOrder ? parseInt(sortOrder) : undefined,
      previewUrl: previewUrl || undefined,
      includes: includes ? includes.split('\n').filter(line => line.trim()) : undefined,
      isAddOn,
      tiers: tiersValue as any
    })
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Tabs defaultActiveKey="basic" className="mb-3">
        <Tab eventKey="basic" title="Basic Info">
          <Form.Group className="mb-3">
            <Form.Label>Name *</Form.Label>
            <Form.Control value={name} onChange={(e) => setName(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Price (Display String)</Form.Label>
            <Form.Control
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. $1,500 or $95/hr or Starting at $3,000"
            />
            <Form.Text className="text-white-50">
              Display string shown to users. Can include formatting like "$1,500" or "$95/hr".
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Charge Amount (Numeric)</Form.Label>
            <Form.Control
              type="number"
              step={0.01}
              value={chargeAmount}
              onChange={(e) => setChargeAmount(e.target.value)}
              placeholder="1500"
            />
            <Form.Text className="text-white-50">
              Numeric amount in USD for calculations. Leave empty for quote-based services.
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Control value={category} onChange={(e) => setCategory(e.target.value)} />
          </Form.Group>
        </Tab>

        <Tab eventKey="catalog" title="Catalog Settings">
          <Form.Group className="mb-3">
            <Form.Label>Section</Form.Label>
            <Form.Select value={section} onChange={(e) => setSection(e.target.value)}>
              <option value="">Select section...</option>
              <option value="PACKAGES">Packages (Buy Now)</option>
              <option value="CONSULT_PACKAGES">Consultation Packages</option>
              <option value="PLANS">Plans (Care/Advisory)</option>
              <option value="ONSITE">On-site Services</option>
              <option value="ADDONS">Add-ons</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Purchase Mode</Form.Label>
            <Form.Select value={purchaseMode} onChange={(e) => setPurchaseMode(e.target.value)}>
              <option value="">Select mode...</option>
              <option value="BUY_NOW">Buy Now</option>
              <option value="CONSULT">Consultation/Quote</option>
              <option value="ONSITE_BOOK">On-site Booking</option>
              <option value="PLAN">Plan/Subscription</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Rate Type</Form.Label>
            <Form.Select value={rateType} onChange={(e) => setRateType(e.target.value)}>
              <option value="">Select type...</option>
              <option value="FLAT">Flat Rate</option>
              <option value="HOURLY">Hourly</option>
              <option value="MONTHLY">Monthly</option>
              <option value="STARTING_AT">Starting At</option>
              <option value="PERCENT">Percentage</option>
              <option value="PER_UNIT">Per Unit</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Sort Order</Form.Label>
            <Form.Control
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              placeholder="0"
            />
            <Form.Text className="text-white-50">
              Lower numbers appear first within their section.
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Preview URL</Form.Label>
            <Form.Control
              value={previewUrl}
              onChange={(e) => setPreviewUrl(e.target.value)}
              placeholder="/preview/starter"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Check
              type="checkbox"
              label="Is Add-on (shared across packages)"
              checked={isAddOn}
              onChange={(e) => setIsAddOn(e.target.checked)}
            />
          </Form.Group>
        </Tab>

        <Tab eventKey="details" title="Details & Tiers">
          <Form.Group className="mb-3">
            <Form.Label>What's Included (one per line)</Form.Label>
            <Form.Control
              as="textarea"
              rows={6}
              value={includes}
              onChange={(e) => setIncludes(e.target.value)}
              placeholder="Up to 10 pages&#10;Custom design&#10;Full SEO setup&#10;Analytics integration"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Tiers (JSON for multi-tier plans)</Form.Label>
            <Form.Control
              as="textarea"
              rows={8}
              value={tiersJson}
              onChange={(e) => setTiersJson(e.target.value)}
              placeholder={'[\n  {\n    "name": "Essential",\n    "price": "$150/mo",\n    "chargeAmount": 150,\n    "includes": ["Hosting", "Updates", "1 hr support"]\n  }\n]'}
              style={{ fontFamily: 'monospace', fontSize: '0.875rem' }}
            />
            <Form.Text className="text-white-50">
              For tiered plans (Care/Advisory). Must be valid JSON.
            </Form.Text>
          </Form.Group>
        </Tab>

        <Tab eventKey="legacy" title="Legacy Fields">
          <Form.Group className="mb-3">
            <Form.Label>Service Pillar</Form.Label>
            <Form.Control value={servicePillar} onChange={(e) => setServicePillar(e.target.value)} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Pricing Model</Form.Label>
            <Form.Control value={pricingModel} onChange={(e) => setPricingModel(e.target.value)} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Estimated Duration</Form.Label>
            <Form.Control
              value={estimatedDuration}
              onChange={(e) => setEstimatedDuration(e.target.value)}
            />
          </Form.Group>
        </Tab>

        <Tab eventKey="visibility" title="Visibility">
          <Form.Group className="mb-3">
            <Form.Check
              type="checkbox"
              label="Show on Main Site"
              checked={showOnMainSite}
              onChange={(e) => setShowOnMainSite(e.target.checked)}
            />
            <Form.Text className="text-white-50">
              When unchecked, service is hidden from public catalog.
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Check
              type="checkbox"
              label="Active"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
            />
            <Form.Text className="text-white-50">
              Inactive services are excluded from all queries.
            </Form.Text>
          </Form.Group>
        </Tab>
      </Tabs>

      <div className="d-flex gap-2">
        <Button type="submit" variant="primary">
          {service ? 'Update Service' : 'Create Service'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </Form>
  )
}
