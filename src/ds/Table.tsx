import React from 'react'

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  children: React.ReactNode
}

export function Table({ children, className = '', ...props }: TableProps) {
  return (
    <div className="ds-table-wrap">
      <table className={`ds-table ${className}`.trim()} {...props}>
        {children}
      </table>
    </div>
  )
}

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  interactive?: boolean
  selected?: boolean
  tone?: 'default' | 'danger' | 'done'
  compact?: boolean
}

export function TableRow({
  interactive = false,
  selected = false,
  tone = 'default',
  compact = false,
  className = '',
  children,
  ...props
}: TableRowProps) {
  const classes = [
    'ds-tr',
    interactive ? 'is-interactive' : '',
    selected ? 'is-selected' : '',
    tone === 'danger' ? 'is-danger' : '',
    tone === 'done' ? 'is-done' : '',
    compact ? 'is-compact' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <tr className={classes} {...props}>
      {children}
    </tr>
  )
}
