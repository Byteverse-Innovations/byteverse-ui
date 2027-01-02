/** Shared identifiers for the quote-based Website Repair catalog offer (BYT-34). */

export const WEBSITE_REPAIR_SERVICE_NAME = 'Website Repair, Update & Refresh'
export const WEBSITE_REPAIR_TYPE_SLUG = 'website-repair'

export const WEBSITE_REPAIR_ATTENTION_OPTIONS = [
  'Broken layout or bugs',
  'SSL / security / downtime',
  'Slow speed or SEO',
  'Design & content refresh',
  'New features / integrations',
  'Other',
] as const

export const WEBSITE_REPAIR_PLATFORM_OPTIONS = [
  'Not sure',
  'WordPress',
  'Wix',
  'Squarespace',
  'Shopify',
  'Custom / React / Next.js',
  'Other',
] as const

const normalizeServiceKey = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

export const isWebsiteRepairServiceName = (name?: string | null): boolean => {
  if (!name) return false
  const key = normalizeServiceKey(name)
  return (
    key === normalizeServiceKey(WEBSITE_REPAIR_SERVICE_NAME) ||
    key.includes('website repair')
  )
}

export const isWebsiteRepairTypeSlug = (type?: string | null): boolean =>
  (type || '').trim().toLowerCase() === WEBSITE_REPAIR_TYPE_SLUG

/** Quote-based catalog items: CONSULT without a fixed charge, or explicit QUOTE markers. */
export const isQuoteBasedService = (service: {
  purchaseMode?: string | null
  rateType?: string | null
  pricingModel?: string | null
  chargeAmount?: number | null
  price?: string | null
  name?: string | null
}): boolean => {
  if (isWebsiteRepairServiceName(service.name)) return true
  const purchaseMode = (service.purchaseMode || '').toUpperCase()
  const rateType = (service.rateType || '').toUpperCase()
  const pricingModel = (service.pricingModel || '').toUpperCase()
  if (rateType === 'QUOTE' || pricingModel === 'QUOTE') return true
  if (purchaseMode === 'CONSULT' && !service.chargeAmount) return true
  return false
}

export const websiteRepairContactPath = (opts?: { addons?: string; addonNames?: string; total?: string }) => {
  const params = new URLSearchParams()
  params.set('service', WEBSITE_REPAIR_SERVICE_NAME)
  params.set('type', WEBSITE_REPAIR_TYPE_SLUG)
  if (opts?.addons) params.set('addons', opts.addons)
  if (opts?.addonNames) params.set('addonNames', opts.addonNames)
  if (opts?.total) params.set('total', opts.total)
  return `/contact?${params.toString()}`
}

export type WebsiteRepairIntake = {
  websiteUrl: string
  attentionAreas: string[]
  platform: string
}

export const formatWebsiteRepairIntakeMessage = (
  intake: WebsiteRepairIntake,
  userMessage: string
): string => {
  const lines = [
    '--- Website Repair Quote Intake ---',
    `Current Website URL: ${intake.websiteUrl.trim() || '(not provided)'}`,
    `What needs attention?: ${
      intake.attentionAreas.length > 0 ? intake.attentionAreas.join(', ') : '(not provided)'
    }`,
    `Platform / Host: ${intake.platform.trim() || '(not provided)'}`,
    '48-Hour Quote SLA: Quote delivered within 48 hours once access/permissions to the website\'s internal services/functions are arranged. Do not collect passwords via this form.',
    '------------------------------------',
    '',
    userMessage.trim(),
  ]
  return lines.join('\n')
}
