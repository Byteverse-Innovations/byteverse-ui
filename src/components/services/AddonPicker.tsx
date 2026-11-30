import React, { useState, useEffect } from 'react'
import { Form, Card } from 'react-bootstrap'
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

const AddonPicker: React.FC<AddonPickerProps> = ({ 
  serviceId,
  packagePrice, 
  packageRateType,
  graphqlClient, 
  onSelectionChange 
}) => {
  const [selectedAddons, setSelectedAddons] = useState<Set<string>>(new Set())
  const { data } = useListMainSiteServicesQuery(graphqlClient)
  
  const addons = (data?.listMainSiteServices as Service[] || [])
    .filter(s => s && (s.isAddOn || s.section === 'ADDONS'))

  useEffect(() => {
    calculateTotal()
  }, [selectedAddons, packagePrice])

  const calculateTotal = () => {
    if (!packagePrice || selectedAddons.size === 0) {
      onSelectionChange(Array.from(selectedAddons), [], 0, '')
      return
    }

    let additionalCost = 0
    let percentMultiplier = 1
    let isStartingAt = packageRateType === 'STARTING_AT'
    let hasStartingAtAddon = false
    const addonNames: string[] = []

    selectedAddons.forEach(addonId => {
      const addon = addons.find(a => a.id === addonId)
      if (!addon) return

      addonNames.push(addon.name)

      if (addon.rateType === 'STARTING_AT') {
        hasStartingAtAddon = true
        if (addon.chargeAmount) {
          additionalCost += addon.chargeAmount
        }
      } else if (addon.rateType === 'PERCENT' && addon.chargeAmount) {
        percentMultiplier += addon.chargeAmount / 100
      } else if (addon.rateType === 'FLAT' || addon.rateType === 'MONTHLY' || addon.rateType === 'HOURLY' || addon.rateType === 'PER_UNIT') {
        if (addon.chargeAmount) {
          additionalCost += addon.chargeAmount
        }
      } else if (addon.chargeAmount) {
        additionalCost += addon.chargeAmount
      }
    })

    const baseWithPercent = packagePrice * percentMultiplier
    const total = baseWithPercent + additionalCost
    const showFromPrice = isStartingAt || hasStartingAtAddon
    const displayTotal = showFromPrice ? `from ${formatMoney(total)}` : formatMoney(total)

    onSelectionChange(Array.from(selectedAddons), addonNames, total, displayTotal)
  }

  const toggleAddon = (addonId: string) => {
    const newSelected = new Set(selectedAddons)
    if (newSelected.has(addonId)) {
      newSelected.delete(addonId)
    } else {
      newSelected.add(addonId)
    }
    setSelectedAddons(newSelected)
  }

  if (!addons.length) return null

  return (
    <Card className="mt-3 bg-dark-subtle border-secondary">
      <Card.Body>
        <h6 className="text-white mb-3">Customize with Add-ons</h6>
        <div className="addon-picker-list">
          {addons.map(addon => {
            const checkboxId = `addon-${serviceId}-${addon.id}`
            return (
              <Form.Check
                key={addon.id}
                type="checkbox"
                id={checkboxId}
                label={
                  <span className="text-white">
                    {addon.name}
                    {addon.price && <span className="text-primary ms-2">{addon.price}</span>}
                  </span>
                }
                checked={selectedAddons.has(addon.id)}
                onChange={() => toggleAddon(addon.id)}
                className="mb-2 text-white"
              />
            )
          })}
        </div>
      </Card.Body>
    </Card>
  )
}

export default AddonPicker
