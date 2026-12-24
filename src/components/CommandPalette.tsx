import { useEffect, useMemo, useRef, useState } from 'react'
import { CornerDownLeft, Search } from 'lucide-react'
import { StatusTag } from '../ds'
import type { AppId } from '../ds'
import { APP_META, CLIENTS, PROJECTS_DATA } from '../data/sampleData'

export interface CommandEntry {
  id: string
  label: string
  sub: string
  app?: AppId
  action: () => void
}

export interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  enabledApps: AppId[]
  onNavigate: (route: string) => void
  onOpenCallBrief: (clientId: string) => void
}

export function CommandPalette({
  open,
  onClose,
  enabledApps,
  onNavigate,
  onOpenCallBrief,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  const entries = useMemo<CommandEntry[]>(() => {
    const list: CommandEntry[] = [
      { id: 'go-home', label: 'Home — What needs my attention today', sub: 'VIEW', action: () => onNavigate('home') },
      { id: 'go-call', label: 'Before the client call — Bloom Skincare (10m)', sub: 'CALL BRIEF', action: () => onOpenCallBrief('bloom') },
      { id: 'go-ds', label: 'Design System — tokens & 8 components', sub: 'SYSTEM', action: () => onNavigate('design-system') },
      ...enabledApps.map((appId) => ({
        id: `app-${appId}`,
        label: `Open ${APP_META[appId].label}`,
        sub: APP_META[appId].short,
        app: appId,
        action: () => onNavigate(`app:${appId}`),
      })),
      ...CLIENTS.map((c) => ({
        id: `client-${c.id}`,
        label: `${c.name} — Call brief (${c.nextCallLabel})`,
        sub: 'CLIENT',
        app: 'clients' as AppId,
        action: () => onOpenCallBrief(c.id),
      })),
      ...(enabledApps.includes('projects')
        ? PROJECTS_DATA.slice(0, 5).map((p) => ({
            id: `prj-${p.id}`,
            label: `${p.id}: ${p.title}`,
            sub: p.clientName,
            app: 'projects' as AppId,
            action: () => onOpenCallBrief(p.clientId),
          }))
        : []),
    ]

    const q = query.trim().toLowerCase()
    if (!q) return list
    return list.filter((e) => `${e.label} ${e.sub}`.toLowerCase().includes(q))
  }, [enabledApps, onNavigate, onOpenCallBrief, query])

  if (!open) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Quick jump">
      <div className="cmd-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <Search size={16} className="ds-muted" />
          <input
            ref={inputRef}
            className="cmd-input"
            placeholder="Jump to app, client call brief, or deliverable…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose()
              if (e.key === 'Enter' && entries[0]) {
                entries[0].action()
                onClose()
              }
            }}
          />
          <span className="cmd-kbd">ESC</span>
        </div>

        <div className="cmd-list">
          {entries.length === 0 ? (
            <div className="ds-muted" style={{ padding: '20px 14px', textAlign: 'center', fontSize: 13 }}>
              No matching apps or records for your current role.
            </div>
          ) : (
            entries.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className="cmd-item"
                onClick={() => {
                  entry.action()
                  onClose()
                }}
              >
                {entry.app ? <StatusTag app={entry.app} /> : <CornerDownLeft size={13} className="ds-muted" />}
                <span>{entry.label}</span>
                <span className="cmd-item-sub">{entry.sub}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
