import React from 'react'
import './PackageThumbnail.scss'

export type PackageSlug =
  | 'starter'
  | 'launch'
  | 'growth'
  | 'scale'
  | 'commerce'
  | 'audit'
  | 'care'
  | 'advisory'
  | 'onsite'

type PackageThumbnailProps = {
  slug: PackageSlug | string
  className?: string
}

const isPackageSlug = (value: string): value is PackageSlug =>
  ['starter', 'launch', 'growth', 'scale', 'commerce', 'audit', 'care', 'advisory', 'onsite'].includes(value)

const PackageThumbnail: React.FC<PackageThumbnailProps> = ({ slug, className = '' }) => {
  const safeSlug = isPackageSlug(slug) ? slug : 'starter'

  return (
    <div className={`package-thumbnail package-thumbnail--${safeSlug} ${className}`.trim()} aria-hidden="true">
      <div className="package-thumbnail__chrome">
        <div className="package-thumbnail__dots">
          <span />
          <span />
          <span />
        </div>
        <div className="package-thumbnail__url" />
      </div>
      <div className="package-thumbnail__screen">
        {safeSlug === 'starter' && (
          <>
            <div className="package-thumbnail__nav" />
            <div className="package-thumbnail__hero" />
            <div className="package-thumbnail__rows">
              <span />
              <span />
            </div>
          </>
        )}
        {safeSlug === 'launch' && (
          <>
            <div className="package-thumbnail__nav" />
            <div className="package-thumbnail__hero package-thumbnail__hero--tall" />
            <div className="package-thumbnail__blog">
              <span />
              <span />
              <span />
            </div>
          </>
        )}
        {safeSlug === 'growth' && (
          <>
            <div className="package-thumbnail__metrics">
              <span />
              <span />
              <span />
            </div>
            <div className="package-thumbnail__kanban">
              <span />
              <span />
              <span />
            </div>
          </>
        )}
        {safeSlug === 'scale' && (
          <>
            <div className="package-thumbnail__portal">
              <div className="package-thumbnail__sidebar" />
              <div className="package-thumbnail__portal-main">
                <div className="package-thumbnail__metrics">
                  <span />
                  <span />
                </div>
                <div className="package-thumbnail__table-lines">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </>
        )}
        {safeSlug === 'commerce' && (
          <>
            <div className="package-thumbnail__nav" />
            <div className="package-thumbnail__products">
              <span />
              <span />
              <span />
              <span />
            </div>
          </>
        )}
        {safeSlug === 'audit' && (
          <>
            <div className="package-thumbnail__score" />
            <div className="package-thumbnail__findings">
              <span className="is-critical" />
              <span className="is-warning" />
              <span className="is-passed" />
            </div>
          </>
        )}
        {safeSlug === 'care' && (
          <>
            <div className="package-thumbnail__uptime" />
            <div className="package-thumbnail__table-lines">
              <span />
              <span />
              <span />
            </div>
          </>
        )}
        {safeSlug === 'advisory' && (
          <>
            <div className="package-thumbnail__roadmap">
              <span />
              <span />
              <span />
              <span />
            </div>
          </>
        )}
        {safeSlug === 'onsite' && (
          <>
            <div className="package-thumbnail__topo">
              <span />
              <i />
              <span />
              <i />
              <span />
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export const slugFromPreviewUrl = (previewUrl?: string | null): PackageSlug | null => {
  if (!previewUrl) return null
  const match = previewUrl.match(/\/preview\/([a-z-]+)/i)
  if (!match) return null
  return isPackageSlug(match[1].toLowerCase()) ? (match[1].toLowerCase() as PackageSlug) : null
}

export default PackageThumbnail
