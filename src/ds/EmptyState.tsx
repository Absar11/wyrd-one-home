import React from 'react'

export interface EmptyStateProps {
  icon?: React.ReactNode
  title: string
  description: string
  actions?: React.ReactNode
  compact?: boolean
}

export function EmptyState({
  icon,
  title,
  description,
  actions,
  compact = false,
}: EmptyStateProps) {
  return (
    <div className={`ds-empty ${compact ? 'ds-empty--compact' : ''}`.trim()}>
      {icon && <div className="ds-empty-icon" aria-hidden="true">{icon}</div>}
      <h3 className="ds-empty-title">{title}</h3>
      <p className="ds-empty-body">{description}</p>
      {actions && <div className="ds-empty-actions">{actions}</div>}
    </div>
  )
}
