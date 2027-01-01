import type { PackageSlug } from './PackageThumbnail'

export type PackageCatalogEntry = {
  slug: PackageSlug
  name: string
  description: string
  previewUrl: string
}

/** Website/app/storefront builds that show PackageThumbnail + Live Visual Preview on /services. */
export const VISUAL_BUILD_PREVIEW_SLUGS = [
  'starter',
  'launch',
  'growth',
  'scale',
  'commerce',
] as const

export type VisualBuildPreviewSlug = (typeof VISUAL_BUILD_PREVIEW_SLUGS)[number]

export const isVisualBuildPreviewSlug = (
  slug?: string | null
): slug is VisualBuildPreviewSlug =>
  !!slug && (VISUAL_BUILD_PREVIEW_SLUGS as readonly string[]).includes(slug)

/** Stable visual catalog used for thumbnails + offline fallbacks on /services. */
export const PACKAGE_CATALOG: PackageCatalogEntry[] = [
  {
    slug: 'starter',
    name: 'Starter Website',
    description: 'A polished 6-page local business site with contact form and Google Business Profile setup.',
    previewUrl: '/preview/starter'
  },
  {
    slug: 'launch',
    name: 'Launch Website',
    description: 'Custom-branded multi-page site with blog, SEO foundations, and analytics readiness.',
    previewUrl: '/preview/launch'
  },
  {
    slug: 'growth',
    name: 'Growth Systems',
    description: 'Lead capture, CRM pipeline, and automation workflows that keep follow-ups moving.',
    previewUrl: '/preview/growth'
  },
  {
    slug: 'scale',
    name: 'Scale / Client Portal',
    description: 'Custom web app experience with role-based dashboards, projects, and integrations.',
    previewUrl: '/preview/scale'
  },
  {
    slug: 'commerce',
    name: 'Commerce Storefront',
    description: 'Interactive product catalog, cart, and checkout-ready commerce foundation.',
    previewUrl: '/preview/commerce'
  },
  {
    slug: 'audit',
    name: 'IT & Security Audit',
    description: 'Health score, filterable findings, and a prioritized 30-day remediation roadmap.',
    previewUrl: '/preview/audit'
  },
  {
    slug: 'care',
    name: 'Byteverse Care',
    description: 'Uptime, backups, patch status, and support queue visibility in one care dashboard.',
    previewUrl: '/preview/care'
  },
  {
    slug: 'advisory',
    name: 'Advisory / Fractional CTO',
    description: 'Strategy deliverable with roadmap, cloud cost savings, and architecture review brief.',
    previewUrl: '/preview/advisory'
  },
  {
    slug: 'onsite',
    name: 'On-Site IT Rollout',
    description: 'Network topology, workstation checklist, and on-site sign-off report for field visits.',
    previewUrl: '/preview/onsite'
  }
]

/** Offline /services fallback cards for website/app/storefront builds only. */
export const VISUAL_BUILD_PACKAGE_CATALOG = PACKAGE_CATALOG.filter((pkg) =>
  isVisualBuildPreviewSlug(pkg.slug)
)
