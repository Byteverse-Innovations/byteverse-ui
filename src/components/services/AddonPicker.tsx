import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Badge, Form } from 'react-bootstrap'
import { ChevronDown } from 'lucide-react'
import { useListMainSiteServicesQuery } from '../../api/operations/ops'
import { formatMoney } from '../utils/formatMoney'

interface AddonPickerProps {
  serviceId: string
  packagePrice: number | null
  packageRateType?: string | null
  graphqlClient: any
  onSelectionChange: (selectedAddons: string[], selectedAddonNames: string[], total: number, displayTotal: string) => void
}

type Service = {
  id: string
  name: string
  price?: string | null
  chargeAmount?: number | null
  rateType?: string | null
  isAddOn?: boolean | null
  section?: string | null
}

type AddonTotals = {
  total: number
  displayTotal: string
  addonNames: string[]
  addedAmount: number
}

const computeAddonTotals = (
  selectedAddons: Set<string>,
  addons: Service[],
  packagePrice: number | null,
  packageRateType?: string | null
): AddonTotals => {
  if (!packagePrice || selectedAddons.size === 0) {
    return { total: 0, displayTotal: '', addonNames: [], addedAmount: 0 }
  }

  let additionalCost = 0
  let percentMultiplier = 1
  const isStartingAt = packageRateType === 'STARTING_AT'
  let hasStartingAtAddon = false
  const addonNames: string[] = []

  selectedAddons.forEach((addonId) => {
    const addon = addons.find((a) => a.id === addonId)
    if (!addon) return

    addonNames.push(addon.name)

    if (addon.rateType === 'STARTING_AT') {
      hasStartingAtAddon = true
      if (addon.chargeAmount) {
        additionalCost += addon.chargeAmount
      }
    } else if (addon.rateType === 'PERCENT' && addon.chargeAmount) {
      percentMultiplier += addon.chargeAmount / 100
    } else if (
      addon.rateType === 'FLAT' ||
      addon.rateType === 'MONTHLY' ||
      addon.rateType === 'HOURLY' ||
      addon.rateType === 'PER_UNIT'
    ) {
      if (addon.chargeAmount) {
        additionalCost += addon.chargeAmount
      }
    } else if (addon.chargeAmount) {
      additionalCost += addon.chargeAmount
    }
  })

  const baseWithPercent = packagePrice * percentMultiplier
  const total = baseWithPercent + additionalCost
  const addedAmount = total - packagePrice
  const showFromPrice = isStartingAt || hasStartingAtAddon
  const displayTotal = showFromPrice ? `from ${formatMoney(total)}` : formatMoney(total)

  return { total, displayTotal, addonNames, addedAmount }
}

const AddonPicker: React.FC<AddonPickerProps> = ({
  serviceId,
  packagePrice,
  packageRateType,
  graphqlClient,
  onSelectionChange,
}) => {
  const [selectedAddons, setSelectedAddons] = useState<Set<string>>(new Set())
  const [expanded, setExpanded] = useState(false)
  const panelId = useId()
  const onSelectionChangeRef = useRef(onSelectionChange)
  const { data } = useListMainSiteServicesQuery(graphqlClient)

  onSelectionChangeRef.current = onSelectionChange

  const addons = useMemo(
    () =>
      ((data?.listMainSiteServices as Service[]) || []).filter(
        (s) => s && (s.isAddOn || s.section === 'ADDONS')
      ),
    [data]
  )

  const totals = useMemo(
    () => computeAddonTotals(selectedAddons, addons, packagePrice, packageRateType),
    [selectedAddons, addons, packagePrice, packageRateType]
  )

  useEffect(() => {
    onSelectionChangeRef.current(
      Array.from(selectedAddons),
      totals.addonNames,
      totals.total,
      totals.displayTotal
    )
  }, [selectedAddons, totals])

  const toggleAddon = (addonId: string) => {
    setSelectedAddons((prev) => {
      const next = new Set(prev)
      if (next.has(addonId)) {
        next.delete(addonId)
      } else {
        next.add(addonId)
      }
      return next
    })
  }

  if (!addons.length) return null

  const selectedCount = selectedAddons.size
  const badgeLabel =
    selectedCount > 0
      ? `${selectedCount} selected${totals.addedAmount ? ` · +${formatMoney(totals.addedAmount)}` : ''}`
      : `${addons.length} available`

  return (
    <div className={`addon-accordion${expanded ? ' is-open' : ''}`}>
      <button
        type="button"
        className="addon-accordion__trigger"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((open) => !open)}
      >
        <span className="addon-accordion__trigger-copy">
          <span className="addon-accordion__title">Customize with Add-ons</span>
          <Badge bg="primary" pill className="addon-accordion__badge">
            {badgeLabel}
          </Badge>
        </span>
        <ChevronDown
          size={18}
          className="addon-accordion__chevron"
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        className="addon-accordion__panel"
        role="region"
        aria-label="Package add-ons"
        aria-hidden={!expanded}
        inert={!expanded ? true : undefined}
      >
        <div className="addon-accordion__panel-inner">
          <div className="addon-picker-list">
            {addons.map((addon) => {
              const checkboxId = `addon-${serviceId}-${addon.id}`
              return (
                <Form.Check
                  key={addon.id}
                  type="checkbox"
                  id={checkboxId}
                  label={
                    <span className="addon-picker-label">
                      {addon.name}
                      {addon.price && (
                        <span className="addon-picker-price ms-2">{addon.price}</span>
                      )}
                    </span>
                  }
                  checked={selectedAddons.has(addon.id)}
                  onChange={() => toggleAddon(addon.id)}
                  className="addon-picker-check mb-2"
                />
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddonPicker
