import React from 'react'

export type CardTone = 'none' | 'client' | 'us' | 'danger' | 'success' | 'ink'

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  padding?: 'sm' | 'md' | 'lg' | 'flush'
  subtle?: boolean
  elevated?: boolean
  quote?: boolean
  tone?: CardTone
  interactive?: boolean
  onClick?: () => void
}

export function Card({
  padding = 'md',
  subtle = false,
  elevated = false,
  quote = false,
  tone = 'none',
  interactive = false,
  className = '',
  children,
  onClick,
  ...props
}: CardProps) {
  const classes = [
    'ds-card',
    padding === 'sm' ? 'ds-card--pad-sm' : padding === 'lg' ? 'ds-card--pad-lg' : padding === 'flush' ? 'ds-card--flush' : '',
    subtle ? 'ds-card--subtle' : '',
    elevated ? 'ds-card--elevated' : '',
    quote ? 'ds-card--quote' : '',
    tone !== 'none' ? `ds-card--tone-${tone}` : '',
    interactive ? 'ds-card--interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (interactive) {
    return (
      <button type="button" className={classes} onClick={onClick} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
        {children}
      </button>
    )
  }

  return (
    <div className={classes} onClick={onClick} {...props}>
      {children}
    </div>
  )
}
