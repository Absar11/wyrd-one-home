import React from 'react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helper?: string
  error?: string
  icon?: React.ReactNode
}

export function Input({
  label,
  helper,
  error,
  icon,
  className = '',
  id,
  ...props
}: InputProps) {
  const inputId = id || (label ? `inp-${label.toLowerCase().replace(/\W+/g, '-')}` : undefined)
  return (
    <label className={`ds-field ${error ? 'is-error' : ''} ${className}`.trim()} htmlFor={inputId}>
      {label && <span className="ds-field-label">{label}</span>}
      <span className="ds-input-wrap">
        {icon && <span className="ds-input-icon" aria-hidden="true">{icon}</span>}
        <input
          id={inputId}
          className={`ds-input ${icon ? 'has-icon' : ''}`.trim()}
          {...props}
        />
      </span>
      {(error || helper) && <span className="ds-field-helper">{error || helper}</span>}
    </label>
  )
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  helper?: string
  error?: string
}

export function Select({
  label,
  helper,
  error,
  className = '',
  id,
  children,
  ...props
}: SelectProps) {
  const selectId = id || (label ? `sel-${label.toLowerCase().replace(/\W+/g, '-')}` : undefined)
  return (
    <label className={`ds-field ${error ? 'is-error' : ''} ${className}`.trim()} htmlFor={selectId}>
      {label && <span className="ds-field-label">{label}</span>}
      <select id={selectId} className="ds-select" {...props}>
        {children}
      </select>
      {(error || helper) && <span className="ds-field-helper">{error || helper}</span>}
    </label>
  )
}

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  helper?: string
  error?: string
}

export function Textarea({
  label,
  helper,
  error,
  className = '',
  id,
  ...props
}: TextareaProps) {
  const areaId = id || (label ? `txt-${label.toLowerCase().replace(/\W+/g, '-')}` : undefined)
  return (
    <label className={`ds-field ${error ? 'is-error' : ''} ${className}`.trim()} htmlFor={areaId}>
      {label && <span className="ds-field-label">{label}</span>}
      <textarea id={areaId} className="ds-textarea" {...props} />
      {(error || helper) && <span className="ds-field-helper">{error || helper}</span>}
    </label>
  )
}
