import React, { useEffect, useMemo, useState } from 'react'
import { Lock, Monitor, Smartphone } from 'lucide-react'
import './TemplatePreviewFrame.scss'

export type PreviewViewport = 'desktop' | 'mobile'

export type PreviewThemeId = 'ocean' | 'slate' | 'warm-gold' | 'emerald'

export type PreviewTheme = {
  id: PreviewThemeId
  label: string
  accent: string
  accentSoft: string
  surface: string
  surfaceAlt: string
  text: string
  muted: string
  border: string
}

export const PREVIEW_THEMES: PreviewTheme[] = [
  {
    id: 'ocean',
    label: 'Ocean',
    accent: '#0b6bcb',
    accentSoft: '#d7ebff',
    surface: '#ffffff',
    surfaceAlt: '#f4f8fc',
    text: '#10233f',
    muted: '#5b6b7f',
    border: '#d7e2ee'
  },
  {
    id: 'slate',
    label: 'Slate',
    accent: '#334155',
    accentSoft: '#e2e8f0',
    surface: '#ffffff',
    surfaceAlt: '#f8fafc',
    text: '#0f172a',
    muted: '#64748b',
    border: '#e2e8f0'
  },
  {
    id: 'warm-gold',
    label: 'Warm Gold',
    accent: '#b7791f',
    accentSoft: '#f6e7c8',
    surface: '#fffdf8',
    surfaceAlt: '#faf3e6',
    text: '#3d2c14',
    muted: '#7a6648',
    border: '#ead9b5'
  },
  {
    id: 'emerald',
    label: 'Emerald',
    accent: '#0f766e',
    accentSoft: '#d5f3ef',
    surface: '#ffffff',
    surfaceAlt: '#f2faf8',
    text: '#12352f',
    muted: '#547a73',
    border: '#cfe8e3'
  }
]

type TemplatePreviewFrameProps = {
  children: React.ReactNode | ((ctx: { theme: PreviewTheme; viewport: PreviewViewport }) => React.ReactNode)
  url?: string
  showThemeSwitcher?: boolean
  initialViewport?: PreviewViewport
  initialTheme?: PreviewThemeId
  className?: string
  contentClassName?: string
}

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return reduced
}

const TemplatePreviewFrame: React.FC<TemplatePreviewFrameProps> = ({
  children,
  url = 'https://yourbusiness.com',
  showThemeSwitcher = true,
  initialViewport = 'desktop',
  initialTheme = 'ocean',
  className = '',
  contentClassName = ''
}) => {
  const [viewport, setViewport] = useState<PreviewViewport>(initialViewport)
  const [themeId, setThemeId] = useState<PreviewThemeId>(initialTheme)
  const reducedMotion = usePrefersReducedMotion()

  const theme = useMemo(
    () => PREVIEW_THEMES.find((t) => t.id === themeId) ?? PREVIEW_THEMES[0],
    [themeId]
  )

  const style = {
    '--preview-accent': theme.accent,
    '--preview-accent-soft': theme.accentSoft,
    '--preview-surface': theme.surface,
    '--preview-surface-alt': theme.surfaceAlt,
    '--preview-text': theme.text,
    '--preview-muted': theme.muted,
    '--preview-border': theme.border
  } as React.CSSProperties

  const content =
    typeof children === 'function' ? children({ theme, viewport }) : children

  return (
    <div
      className={`template-preview-frame ${reducedMotion ? 'is-reduced-motion' : ''} ${className}`.trim()}
      style={style}
    >
      <div className="template-preview-frame__toolbar">
        <div className="template-preview-frame__viewport-toggle" role="group" aria-label="Viewport">
          <button
            type="button"
            className={viewport === 'desktop' ? 'is-active' : ''}
            onClick={() => setViewport('desktop')}
            aria-pressed={viewport === 'desktop'}
          >
            <Monitor size={16} aria-hidden="true" />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            className={viewport === 'mobile' ? 'is-active' : ''}
            onClick={() => setViewport('mobile')}
            aria-pressed={viewport === 'mobile'}
          >
            <Smartphone size={16} aria-hidden="true" />
            <span>Mobile</span>
          </button>
        </div>

        {showThemeSwitcher && (
          <div className="template-preview-frame__themes" role="group" aria-label="Accent theme">
            {PREVIEW_THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`template-preview-frame__theme-swatch ${themeId === t.id ? 'is-active' : ''}`}
                style={{ background: t.accent }}
                onClick={() => setThemeId(t.id)}
                aria-label={`${t.label} theme`}
                aria-pressed={themeId === t.id}
                title={t.label}
              />
            ))}
          </div>
        )}
      </div>

      <div className={`template-preview-frame__chrome is-${viewport}`}>
        <div className="template-preview-frame__titlebar">
          <div className="template-preview-frame__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="template-preview-frame__url" title={url}>
            <Lock size={12} className="template-preview-frame__lock" aria-hidden="true" />
            <span>{url}</span>
          </div>
        </div>

        <div
          className={`template-preview-frame__viewport is-${viewport} ${contentClassName}`.trim()}
          data-viewport={viewport}
        >
          {content}
        </div>
      </div>
    </div>
  )
}

export default TemplatePreviewFrame
