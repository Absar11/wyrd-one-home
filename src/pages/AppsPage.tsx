import { useState } from 'react'
import { ArrowRight, PhoneCall, Search } from 'lucide-react'
import {
  Button,
  Card,
  EmptyState,
  Input,
  StatusTag,
  Table,
  TableRow,
  Tabs,
} from '../ds'
import type { AppId } from '../ds'
import {
  APP_META,
  CANDIDATES_DATA,
  CLIENTS,
  DEALS_DATA,
  INVOICES_DATA,
  PROJECTS_DATA,
  formatMoney,
} from '../data/sampleData'

export interface AppsPageProps {
  app: AppId
  onOpenCallBrief: (clientId: string) => void
}

export function AppsPage({ app, onOpenCallBrief }: AppsPageProps) {
  const [filter, setFilter] = useState<'all' | 'us' | 'client' | 'blocked'>('all')
  const [search, setSearch] = useState('')
  const q = search.trim().toLowerCase()

  const headerDesc: Record<AppId, string> = {
    projects: 'Active deliverables, blockers, and client review gates built on the same table and status system.',
    clients: 'Account health, latest client quotes, and one-click call briefs across every active retainer.',
    finance: 'Invoices, retainer pacing, and billing holds linked directly to blocked deliveries.',
    hiring: 'Candidates mapped directly to studio workload and upcoming client demand.',
    sales: 'Renewals and expansion proposals tied to existing client relationships.',
  }

  return (
    <div className="stack-5">
      <header className="page-header is-compact">
        <div>
          <p className="page-eyebrow">Wyrd Suite · {APP_META[app].short}</p>
          <h1 className="page-title">{APP_META[app].label}</h1>
          <p className="page-subtitle">{headerDesc[app]}</p>
        </div>
        <div className="page-actions">
          <div style={{ width: 220 }}>
            <Input
              icon={<Search size={13} />}
              placeholder={`Search ${APP_META[app].label.toLowerCase()}…`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {app === 'clients' && (
            <Button variant="primary" icon={<PhoneCall size={14} />} onClick={() => onOpenCallBrief('bloom')}>
              Next call brief
            </Button>
          )}
        </div>
      </header>

      {app === 'projects' && (() => {
        const rows = PROJECTS_DATA.filter((r) => {
          if (filter !== 'all' && r.court !== filter) return false
          if (q && !`${r.id} ${r.title} ${r.clientName} ${r.stage}`.toLowerCase().includes(q)) return false
          return true
        })
        return (
          <div className="stack-4">
            <Tabs
              value={filter}
              onChange={(v) => setFilter(v as typeof filter)}
              items={[
                { id: 'all', label: 'All jobs', count: PROJECTS_DATA.length },
                { id: 'us', label: 'Waiting on us', count: PROJECTS_DATA.filter((p) => p.court === 'us').length },
                { id: 'client', label: 'Waiting on client', count: PROJECTS_DATA.filter((p) => p.court === 'client').length },
                { id: 'blocked', label: 'Blocked', count: PROJECTS_DATA.filter((p) => p.court === 'blocked').length },
              ]}
            />
            {rows.length === 0 ? (
              <EmptyState compact title="No matching deliverables" description="Try another tab or clear search." />
            ) : (
              <Table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Deliverable</th>
                    <th>Client</th>
                    <th>Stage</th>
                    <th>Court</th>
                    <th className="is-num">Due</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((p) => (
                    <TableRow
                      key={p.id}
                      interactive
                      tone={p.overdue ? 'danger' : p.court === 'done' ? 'done' : 'default'}
                      onClick={() => onOpenCallBrief(p.clientId)}
                    >
                      <td className="ds-mono">{p.id}</td>
                      <td><strong>{p.title}</strong></td>
                      <td>{p.clientName}</td>
                      <td className="ds-muted">{p.stage}</td>
                      <td>
                        {p.court === 'blocked' ? <StatusTag tone="danger">Blocked</StatusTag>
                          : p.court === 'client' ? <StatusTag tone="client">Waiting on client</StatusTag>
                          : p.court === 'done' ? <StatusTag tone="success">Done</StatusTag>
                          : <StatusTag tone="us">Waiting on us</StatusTag>}
                      </td>
                      <td className="is-num ds-mono" style={p.overdue ? { color: 'var(--ds-danger)' } : undefined}>{p.due}</td>
                    </TableRow>
                  ))}
                </tbody>
              </Table>
            )}
          </div>
        )
      })()}

      {app === 'clients' && (
        <div className="grid-3">
          {CLIENTS.filter((c) => !q || `${c.name} ${c.primaryContact} ${c.brands.join(' ')}`.toLowerCase().includes(q)).map((c) => (
            <Card key={c.id} padding="md" className="stack-3" tone={c.health === 'At risk' ? 'danger' : c.health === 'Needs nudge' ? 'us' : 'success'}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <h2 className="ds-card-title" style={{ fontSize: 20 }}>{c.name}</h2>
                <StatusTag tone={c.health === 'At risk' ? 'danger' : c.health === 'Needs nudge' ? 'us' : 'success'}>{c.health}</StatusTag>
              </div>
              <div className="ds-muted" style={{ fontSize: 12.5 }}>
                {c.primaryContact} · {c.contactRole}<br />
                Next call: <strong style={{ color: 'var(--ds-ink)' }}>{c.nextCallCountdown}</strong>
              </div>
              <Card quote padding="sm" subtle>
                <div className="ds-card-eyebrow" style={{ marginBottom: 4 }}>Last said · {c.lastClientSaid.channel}</div>
                <div className="ds-serif" style={{ fontStyle: 'italic', fontSize: 14, lineHeight: 1.35 }}>
                  “{c.lastClientSaid.text.slice(0, 120)}{c.lastClientSaid.text.length > 120 ? '…' : ''}”
                </div>
              </Card>
              <Button variant="secondary" size="sm" icon={<ArrowRight size={13} />} onClick={() => onOpenCallBrief(c.id)}>
                Open call brief
              </Button>
            </Card>
          ))}
        </div>
      )}

      {app === 'finance' && (
        <div className="stack-4">
          <div className="grid-3">
            <Card padding="sm" tone="danger">
              <span className="ds-card-eyebrow">Overdue receivables</span>
              <div className="kpi-num" style={{ color: 'var(--ds-danger)' }}>{formatMoney(14500)}</div>
              <span className="ds-muted" style={{ fontSize: 12 }}>Holding WRD-121 delivery</span>
            </Card>
            <Card padding="sm" tone="client">
              <span className="ds-card-eyebrow">Awaiting client PO</span>
              <div className="kpi-num" style={{ color: 'var(--ds-client)' }}>{formatMoney(6400)}</div>
              <span className="ds-muted" style={{ fontSize: 12 }}>Bloom PO #8841</span>
            </Card>
            <Card padding="sm" tone="success">
              <span className="ds-card-eyebrow">Collected (Nov)</span>
              <div className="kpi-num" style={{ color: 'var(--ds-success)' }}>{formatMoney(42500)}</div>
              <span className="ds-muted" style={{ fontSize: 12 }}>2 retainers paid on time</span>
            </Card>
          </div>

          <Table>
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Client</th>
                <th>Description</th>
                <th>Status</th>
                <th className="is-num">Amount</th>
              </tr>
            </thead>
            <tbody>
              {INVOICES_DATA.filter((i) => !q || `${i.id} ${i.clientName} ${i.description}`.toLowerCase().includes(q)).map((inv) => (
                <TableRow key={inv.id} interactive tone={inv.status === 'overdue' ? 'danger' : 'default'} onClick={() => onOpenCallBrief(inv.clientId)}>
                  <td className="ds-mono">{inv.id}</td>
                  <td><strong>{inv.clientName}</strong></td>
                  <td>{inv.description}{inv.blocksRef ? <span className="ds-muted"> · blocks {inv.blocksRef}</span> : null}</td>
                  <td>
                    {inv.status === 'overdue' ? <StatusTag tone="danger">Overdue</StatusTag>
                      : inv.status === 'awaiting_po' ? <StatusTag tone="client">Waiting on client</StatusTag>
                      : inv.status === 'paid' ? <StatusTag tone="success">Paid</StatusTag>
                      : <StatusTag tone="us">Draft (on us)</StatusTag>}
                  </td>
                  <td className="is-num ds-mono">{formatMoney(inv.amount)}</td>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </div>
      )}

      {app === 'hiring' && (
        <Table>
          <thead>
            <tr>
              <th>Ref</th>
              <th>Candidate</th>
              <th>Role</th>
              <th>Stage</th>
              <th>Court</th>
              <th>Linked client</th>
              <th>Next step</th>
            </tr>
          </thead>
          <tbody>
            {CANDIDATES_DATA.filter((c) => !q || `${c.name} ${c.role} ${c.nextStep}`.toLowerCase().includes(q)).map((c) => (
              <TableRow key={c.id} interactive={!!c.linkedClientId} onClick={() => c.linkedClientId && onOpenCallBrief(c.linkedClientId)}>
                <td className="ds-mono">{c.id}</td>
                <td><strong>{c.name}</strong></td>
                <td>{c.role}</td>
                <td><StatusTag tone="neutral">{c.stage}</StatusTag></td>
                <td>{c.court === 'client' ? <StatusTag tone="client">On candidate</StatusTag> : <StatusTag tone="us">On us</StatusTag>}</td>
                <td>{c.linkedClientName || <span className="ds-muted">Studio-wide</span>}</td>
                <td className="ds-muted">{c.nextStep}</td>
              </TableRow>
            ))}
          </tbody>
        </Table>
      )}

      {app === 'sales' && (
        <Table>
          <thead>
            <tr>
              <th>Ref</th>
              <th>Opportunity</th>
              <th>Client</th>
              <th>Stage</th>
              <th>Court</th>
              <th className="is-num">Value</th>
            </tr>
          </thead>
          <tbody>
            {DEALS_DATA.filter((d) => !q || `${d.title} ${d.clientName} ${d.stage}`.toLowerCase().includes(q)).map((d) => (
              <TableRow key={d.id} interactive tone={d.court === 'done' ? 'done' : 'default'} onClick={() => onOpenCallBrief(d.clientId)}>
                <td className="ds-mono">{d.id}</td>
                <td><strong>{d.title}</strong></td>
                <td>{d.clientName}</td>
                <td>{d.stage}</td>
                <td>
                  {d.court === 'client' ? <StatusTag tone="client">Waiting on client</StatusTag>
                    : d.court === 'done' ? <StatusTag tone="success">Closed won</StatusTag>
                    : <StatusTag tone="us">Waiting on us</StatusTag>}
                </td>
                <td className="is-num ds-mono">{formatMoney(d.value)}</td>
              </TableRow>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  )
}
