import { useMemo, useState } from 'react'
import { ArrowRight, CheckCircle2, PhoneCall, Search } from 'lucide-react'
import {
  Alert,
  Button,
  Card,
  EmptyState,
  Input,
  StatusTag,
  Tabs,
} from '../ds'
import type { AppId } from '../ds'
import {
  APP_META,
  ATTENTION_ITEMS,
  CLIENTS,
  ROLE_PRESETS,
  TODAY_LABEL,
} from '../data/sampleData'
import type { RoleId } from '../data/sampleData'

export interface HomePageProps {
  roleId: RoleId
  enabledApps: AppId[]
  onOpenCallBrief: (clientId: string) => void
  onOpenApp: (app: AppId) => void
}

export function HomePage({
  roleId,
  enabledApps,
  onOpenCallBrief,
  onOpenApp,
}: HomePageProps) {
  const [courtTab, setCourtTab] = useState<'all' | 'us' | 'client' | 'blocked'>('all')
  const [appFilter, setAppFilter] = useState<'all' | AppId>('all')
  const [query, setQuery] = useState('')
  const [dismissedCallBanner, setDismissedCallBanner] = useState(false)
  const [doneIds, setDoneIds] = useState<string[]>([])

  const role = ROLE_PRESETS.find((r) => r.id === roleId) ?? ROLE_PRESETS[0]
  const nextCallClient = CLIENTS[0] // Bloom Skincare — In 10 min

  const scopedItems = useMemo(
    () => ATTENTION_ITEMS.filter((item) => enabledApps.includes(item.app) && !doneIds.includes(item.id)),
    [enabledApps, doneIds],
  )

  const counts = useMemo(() => {
    const us = scopedItems.filter((i) => i.court === 'us').length
    const client = scopedItems.filter((i) => i.court === 'client').length
    const blocked = scopedItems.filter((i) => i.court === 'blocked').length
    const overdue = scopedItems.filter((i) => i.overdue).length
    return { total: scopedItems.length, us, client, blocked, overdue }
  }, [scopedItems])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return scopedItems.filter((item) => {
      if (courtTab !== 'all' && item.court !== courtTab) return false
      if (appFilter !== 'all' && item.app !== appFilter) return false
      if (q) {
        const hay = `${item.id} ${item.title} ${item.detail} ${item.clientName || ''} ${item.owner} ${item.app}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [scopedItems, courtTab, appFilter, query])

  const markResolved = (id: string) => {
    setDoneIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  return (
    <div className="stack-5">
      <header className="page-header is-compact">
        <div>
          <p className="page-eyebrow">{TODAY_LABEL} · {role.person} ({role.title})</p>
          <h1 className="page-title">What needs my attention today</h1>
          <p className="page-subtitle">
            {counts.total} open items across {enabledApps.length} {enabledApps.length === 1 ? 'app' : 'apps'} — {counts.us} waiting on us, {counts.client} waiting on clients{counts.blocked ? `, ${counts.blocked} blocked` : ''}.
          </p>
        </div>
        <div className="page-actions">
          <Button
            variant="primary"
            icon={<PhoneCall size={14} />}
            onClick={() => onOpenCallBrief(nextCallClient.id)}
          >
            Open call brief (10m)
          </Button>
        </div>
      </header>

      {/* Role Scope Notice (shows when person only uses a subset of apps) */}
      {enabledApps.length < 5 && (
        <Alert
          tone="info"
          title={`Scoped workspace: showing ${enabledApps.map((a) => APP_META[a].label).join(' + ')} only`}
          description={`This is how Wyrd adapts for ${role.person} (${role.title}). Unrelated modules and attention items are cleanly hidden so there is zero clutter.`}
        />
      )}

      {/* Next Client Call Alert */}
      {!dismissedCallBanner && (
        <Alert
          tone="warning"
          title={`Call in 10 minutes — ${nextCallClient.name} (${nextCallClient.nextCallTime})`}
          description={
            <>
              Last said by <strong>{nextCallClient.lastClientSaid.sender}</strong> ({nextCallClient.lastClientSaid.timestamp}): “
              {nextCallClient.lastClientSaid.text}”
            </>
          }
          action={
            <Button
              size="sm"
              variant="primary"
              icon={<ArrowRight size={13} />}
              onClick={() => onOpenCallBrief(nextCallClient.id)}
            >
              Prep call
            </Button>
          }
          onDismiss={() => setDismissedCallBanner(true)}
        />
      )}

      {/* Primary Ownership Split KPIs */}
      <section className="grid-4" aria-label="Attention summary">
        <Card
          padding="sm"
          tone="us"
          interactive
          onClick={() => setCourtTab(courtTab === 'us' ? 'all' : 'us')}
        >
          <span className="ds-card-eyebrow">Waiting on us</span>
          <div className="kpi-num" style={{ color: 'var(--ds-us)' }}>{counts.us}</div>
          <span className="ds-muted" style={{ fontSize: 12 }}>Our team owes next move</span>
        </Card>

        <Card
          padding="sm"
          tone="client"
          interactive
          onClick={() => setCourtTab(courtTab === 'client' ? 'all' : 'client')}
        >
          <span className="ds-card-eyebrow">Waiting on client</span>
          <div className="kpi-num" style={{ color: 'var(--ds-client)' }}>{counts.client}</div>
          <span className="ds-muted" style={{ fontSize: 12 }}>Approvals, POs &amp; replies</span>
        </Card>

        <Card
          padding="sm"
          tone="danger"
          interactive
          onClick={() => setCourtTab(courtTab === 'blocked' ? 'all' : 'blocked')}
        >
          <span className="ds-card-eyebrow">Blocked</span>
          <div className="kpi-num" style={{ color: 'var(--ds-danger)' }}>{counts.blocked}</div>
          <span className="ds-muted" style={{ fontSize: 12 }}>{counts.overdue} total overdue</span>
        </Card>

        <Card
          padding="sm"
          tone="ink"
          interactive
          onClick={() => {
            setCourtTab('all')
            setAppFilter('all')
          }}
        >
          <span className="ds-card-eyebrow">Active apps</span>
          <div className="kpi-num">{enabledApps.length}</div>
          <span className="ds-muted" style={{ fontSize: 12 }}>
            {enabledApps.length === 5 ? 'All five modules live' : 'Tailored to role'}
          </span>
        </Card>
      </section>

      {/* Module Pulse Strip (every enabled app at a glance) */}
      <section className={enabledApps.length === 2 ? 'grid-2' : enabledApps.length === 3 ? 'grid-3' : 'grid-5'} aria-label="App pulse">
        {enabledApps.map((appId) => {
          const items = scopedItems.filter((i) => i.app === appId)
          const usCount = items.filter((i) => i.court === 'us').length
          const clCount = items.filter((i) => i.court === 'client').length
          const blkCount = items.filter((i) => i.court === 'blocked').length
          return (
            <Card
              key={appId}
              padding="sm"
              interactive
              onClick={() => onOpenApp(appId)}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <StatusTag app={appId} />
                <ArrowRight size={13} className="ds-muted" />
              </div>
              <div className="ds-serif" style={{ fontSize: 22, lineHeight: 1.1 }}>{items.length}</div>
              <div className="ds-muted" style={{ fontSize: 11.5, marginTop: 3 }}>
                {usCount} us · {clCount} client{blkCount ? ` · ${blkCount} blk` : ''}
              </div>
            </Card>
          )
        })}
      </section>

      {/* Unified Cross-App Attention Feed */}
      <Card padding="flush">
        <div
          style={{
            padding: '12px 16px 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <Tabs
            value={courtTab}
            onChange={(v) => setCourtTab(v as typeof courtTab)}
            items={[
              { id: 'all', label: 'All open', count: counts.total },
              { id: 'us', label: 'Waiting on us', count: counts.us },
              { id: 'client', label: 'Waiting on client', count: counts.client },
              { id: 'blocked', label: 'Blocked', count: counts.blocked },
            ]}
          />
          <div style={{ display: 'flex', gap: 8, paddingBottom: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ width: 220 }}>
              <Input
                icon={<Search size={13} />}
                placeholder="Filter attention…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Filter attention items"
              />
            </div>
            <Tabs
              variant="pill"
              value={appFilter}
              onChange={(v) => setAppFilter(v as 'all' | AppId)}
              items={[
                { id: 'all', label: 'All' },
                ...enabledApps.map((id) => ({ id, label: APP_META[id].short })),
              ]}
            />
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--ds-border)' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: 18 }}>
              <EmptyState
                compact
                icon={<CheckCircle2 size={18} />}
                title={doneIds.length > 0 && scopedItems.length === 0 ? 'Inbox zero for today' : 'No matching items'}
                description={
                  doneIds.length > 0 && scopedItems.length === 0
                    ? 'Every open item across your enabled apps has been cleared.'
                    : 'Try switching tabs or clearing the search filter.'
                }
                actions={
                  <>
                    {(query || courtTab !== 'all' || appFilter !== 'all') && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          setQuery('')
                          setCourtTab('all')
                          setAppFilter('all')
                        }}
                      >
                        Reset filters
                      </Button>
                    )}
                    {doneIds.length > 0 && (
                      <Button size="sm" variant="ghost" onClick={() => setDoneIds([])}>
                        Restore {doneIds.length} cleared
                      </Button>
                    )}
                  </>
                }
              />
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className={`attn-row ${item.overdue ? 'is-overdue' : ''}`}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span className="attn-title">{item.title}</span>
                    {item.amount && (
                      <span className="ds-mono" style={{ fontSize: 11.5, fontWeight: 500 }}>
                        {item.amount}
                      </span>
                    )}
                  </div>
                  <div className="attn-sub">
                    <span className="ds-mono" style={{ fontSize: 11 }}>{item.id}</span>
                    {' · '}
                    {item.clientName ? (
                      <button
                        type="button"
                        onClick={() => item.clientId && onOpenCallBrief(item.clientId)}
                        style={{
                          border: 0,
                          background: 'none',
                          padding: 0,
                          color: 'var(--ds-ink-soft)',
                          textDecoration: 'underline',
                          textDecorationColor: 'var(--ds-border-strong)',
                          fontSize: 12,
                        }}
                      >
                        {item.clientName}
                      </button>
                    ) : (
                      <span>Internal</span>
                    )}
                    {' — '}
                    {item.detail}
                  </div>
                </div>

                <div className="attn-row-hide-sm">
                  <StatusTag app={item.app} />
                </div>

                <div>
                  {item.court === 'client' ? (
                    <StatusTag tone="client">Waiting on client</StatusTag>
                  ) : item.court === 'blocked' ? (
                    <StatusTag tone="danger">Blocked</StatusTag>
                  ) : (
                    <StatusTag tone="us">Waiting on us</StatusTag>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'flex-end' }}>
                  <span
                    className="ds-mono"
                    style={{
                      fontSize: 11,
                      color: item.overdue ? 'var(--ds-danger)' : 'var(--ds-muted)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.dueLabel}
                  </span>
                  <Button
                    size="sm"
                    variant="ghost"
                    title="Mark handled for today"
                    onClick={() => markResolved(item.id)}
                  >
                    Done
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  )
}
