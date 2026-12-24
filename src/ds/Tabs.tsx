import React from 'react'

export interface TabItem {
  id: string
  label: string
  count?: number
  icon?: React.ReactNode
}

export interface TabsProps {
  items: TabItem[]
  value: string
  onChange: (id: string) => void
  variant?: 'underline' | 'pill'
  ariaLabel?: string
}

export function Tabs({
  items,
  value,
  onChange,
  variant = 'underline',
  ariaLabel = 'Tabs',
}: TabsProps) {
  return (
    <div className={`ds-tabs--${variant}`} role="tablist" aria-label={ariaLabel}>
      {items.map((item) => {
        const active = item.id === value
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={`ds-tab--${variant} ${active ? 'is-active' : ''}`.trim()}
            onClick={() => onChange(item.id)}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span className="ds-tab-count">{item.count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
