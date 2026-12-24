import React from 'react'

export type StatusTone = 'client' | 'us' | 'danger' | 'success' | 'neutral' | 'app'
export type AppId = 'projects' | 'clients' | 'finance' | 'hiring' | 'sales'

const APP_COLORS: Record<AppId, string> = {
  projects: 'var(--ds-app-projects)',
  clients: 'var(--ds-app-clients)',
  finance: 'var(--ds-app-finance)',
  hiring: 'var(--ds-app-hiring)',
  sales: 'var(--ds-app-sales)',
}

const APP_LABELS: Record<AppId, string> = {
  projects: 'Projects',
  clients: 'Clients',
  finance: 'Finance',
  hiring: 'Hiring',
  sales: 'Sales',
}

export interface StatusTagProps {
  tone?: StatusTone
  app?: AppId
  shape?: 'dot' | 'ring' | 'diamond' | 'none'
  children?: React.ReactNode
  className?: string
}

export function StatusTag({
  tone = 'neutral',
  app,
  shape,
  children,
  className = '',
}: StatusTagProps) {
  if (app) {
    return (
      <span
        className={`ds-tag ds-tag--app ${className}`.trim()}
        style={{ '--app-color': APP_COLORS[app] } as React.CSSProperties}
      >
        <span className="ds-tag-dot" aria-hidden="true" />
        {children || APP_LABELS[app]}
      </span>
    )
  }

  const resolvedShape =
    shape ??
    (tone === 'client' ? 'ring' : tone === 'danger' ? 'diamond' : 'dot')

  return (
    <span className={`ds-tag ds-tag--${tone} ${className}`.trim()}>
      {resolvedShape !== 'none' && (
        <span
          className={`ds-tag-dot ${resolvedShape === 'ring' ? 'is-ring' : resolvedShape === 'diamond' ? 'is-diamond' : ''}`.trim()}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
}
