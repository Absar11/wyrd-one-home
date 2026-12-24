import React from 'react'
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from 'lucide-react'

export type AlertTone = 'info' | 'warning' | 'danger' | 'success'

export interface AlertProps {
  tone?: AlertTone
  title: string
  description?: React.ReactNode
  action?: React.ReactNode
  onDismiss?: () => void
  className?: string
}

const ICONS: Record<AlertTone, React.ReactNode> = {
  info: <Info size={16} />,
  warning: <TriangleAlert size={16} />,
  danger: <AlertCircle size={16} />,
  success: <CheckCircle2 size={16} />,
}

export function Alert({
  tone = 'info',
  title,
  description,
  action,
  onDismiss,
  className = '',
}: AlertProps) {
  return (
    <div className={`ds-alert ds-alert--${tone} ${className}`.trim()} role={tone === 'danger' ? 'alert' : 'status'}>
      <span className="ds-alert-icon" aria-hidden="true">{ICONS[tone]}</span>
      <div className="ds-alert-content">
        <div className="ds-alert-title">{title}</div>
        {description && <div className="ds-alert-desc">{description}</div>}
      </div>
      {(action || onDismiss) && (
        <div className="ds-alert-actions">
          {action}
          {onDismiss && (
            <button
              type="button"
              className="ds-btn ds-btn--ghost ds-btn--sm"
              onClick={onDismiss}
              aria-label="Dismiss alert"
              style={{ padding: '0 6px' }}
            >
              <X size={14} />
            </button>
          )}
        </div>
      )}
    </div>
  )
}
