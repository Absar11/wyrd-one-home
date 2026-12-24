import { useEffect, useMemo, useState } from 'react'
import { Check, Copy, Lock, MessageSquareQuote, PhoneCall, Send } from 'lucide-react'
import {
  Alert,
  Button,
  Card,
  EmptyState,
  Select,
  StatusTag,
  Table,
  TableRow,
  Tabs,
  Textarea,
} from '../ds'
import type { AppId } from '../ds'
import {
  ATTENTION_ITEMS,
  CANDIDATES_DATA,
  CLIENTS,
  DEALS_DATA,
  INVOICES_DATA,
  PROJECTS_DATA,
  formatMoney,
} from '../data/sampleData'

export interface ClientCallPageProps {
  clientId: string
  onSelectClient: (clientId: string) => void
  enabledApps: AppId[]
  onOpenApp: (app: AppId) => void
}

export function ClientCallPage({
  clientId,
  onSelectClient,
  enabledApps,
  onOpenApp,
}: ClientCallPageProps) {
  const client = CLIENTS.find((c) => c.id === clientId) ?? CLIENTS[0]
  const [contextTab, setContextTab] = useState<'all' | 'projects' | 'messages' | 'finance' | 'sales' | 'hiring'>('all')
  const [copiedAgenda, setCopiedAgenda] = useState(false)
  const [note, setNote] = useState('')
  const [savedNotes, setSavedNotes] = useState<Array<{ text: string; time: string }>>([])

  const storageKey = `wyrd-call-notes-${client.id}`

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      setSavedNotes(raw ? JSON.parse(raw) : [])
    } catch {
      setSavedNotes([])
    }
    setNote('')
    setContextTab('all')
  }, [storageKey])

  const saveNote = () => {
    if (!note.trim()) return
    const next = [{ text: note.trim(), time: 'Just now' }, ...savedNotes]
    setSavedNotes(next)
    setNote('')
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      // ignore storage errors
    }
  }

  const copyAgenda = () => {
    const text = `${client.name} — ${client.nextCallTime}\n` + client.callAgenda.map((a, i) => `${i + 1}. ${a}`).join('\n')
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopiedAgenda(true)
    setTimeout(() => setCopiedAgenda(false), 1600)
  }

  const canSee = (app: AppId) => enabledApps.includes(app)

  const clientAttention = useMemo(
    () => ATTENTION_ITEMS.filter((i) => i.clientId === client.id && enabledApps.includes(i.app)),
    [client.id, enabledApps],
  )
  const waitingOnUs = clientAttention.filter((i) => i.court === 'us' || i.court === 'blocked')
  const waitingOnClient = clientAttention.filter((i) => i.court === 'client')

  const projects = PROJECTS_DATA.filter((p) => p.clientId === client.id)
  const invoices = INVOICES_DATA.filter((inv) => inv.clientId === client.id)
  const deals = DEALS_DATA.filter((d) => d.clientId === client.id)
  const candidates = CANDIDATES_DATA.filter((c) => c.linkedClientId === client.id)

  const healthTone = client.health === 'At risk' ? 'danger' : client.health === 'Needs nudge' ? 'us' : 'success'

  const tabs = [
    { id: 'all', label: 'All context' },
    canSee('projects') && { id: 'projects', label: 'Projects', count: projects.length },
    canSee('clients') && { id: 'messages', label: 'Messages', count: client.messages.length },
    canSee('finance') && { id: 'finance', label: 'Finance', count: invoices.length },
    canSee('sales') && { id: 'sales', label: 'Sales', count: deals.length },
    canSee('hiring') && { id: 'hiring', label: 'Hiring', count: candidates.length },
  ].filter(Boolean) as { id: string; label: string; count?: number }[]

  return (
    <div className="stack-4">
      {/* Compact Header — keeps Last Said + Waiting Split strictly ABOVE the fold */}
      <header className="page-header is-compact" style={{ marginBottom: 4 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <StatusTag tone="us">{client.nextCallLabel}</StatusTag>
            <span className="ds-mono ds-muted" style={{ fontSize: 11.5 }}>{client.nextCallTime}</span>
            <StatusTag tone={healthTone}>{client.health}</StatusTag>
          </div>
          <h1 className="page-title" style={{ marginTop: 6 }}>{client.name}</h1>
          <p className="page-subtitle">
            {client.primaryContact} ({client.contactRole}) · Brands: {client.brands.join(', ')}
          </p>
        </div>

        <div className="page-actions">
          <div style={{ width: 185 }}>
            <Select
              aria-label="Switch client call brief"
              value={client.id}
              onChange={(e) => onSelectClient(e.target.value)}
            >
              {CLIENTS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.nextCallLabel})
                </option>
              ))}
            </Select>
          </div>
          <Button
            variant="secondary"
            icon={copiedAgenda ? <Check size={14} /> : <Copy size={14} />}
            onClick={copyAgenda}
          >
            {copiedAgenda ? 'Copied' : 'Copy agenda'}
          </Button>
          <Button
            variant="primary"
            icon={<PhoneCall size={14} />}
            onClick={copyAgenda}
          >
            Join call
          </Button>
        </div>
      </header>

      {/* ABOVE THE FOLD #1: Last thing the client said (always visible WITHOUT scrolling) */}
      <Card quote padding="md">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
          <span className="ds-card-eyebrow" style={{ color: 'var(--ds-client)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <MessageSquareQuote size={13} />
            Last thing the client said
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <StatusTag tone="client">{client.lastClientSaid.channel}</StatusTag>
            {client.lastClientSaid.linkedRef && (
              <span className="ds-mono ds-muted" style={{ fontSize: 11 }}>{client.lastClientSaid.linkedRef}</span>
            )}
          </div>
        </div>
        <p className="call-quote-text">“{client.lastClientSaid.text}”</p>
        <div className="call-quote-meta">
          <strong>{client.lastClientSaid.sender}</strong>
          <span>{client.lastClientSaid.role}</span>
          <span>·</span>
          <span className="ds-mono">{client.lastClientSaid.timestamp}</span>
        </div>
      </Card>

      {/* ABOVE THE FOLD #2: Clear Waiting on us vs Waiting on client split */}
      <section className="grid-2" aria-label="Ownership split">
        <Card padding="md" tone="us">
          <div className="ds-card-head">
            <div>
              <span className="ds-card-eyebrow" style={{ color: 'var(--ds-us)' }}>Waiting on us</span>
              <h2 className="ds-card-title">What we owe {client.primaryContact.split(' ')[0]}</h2>
            </div>
            <StatusTag tone="us">{waitingOnUs.length}</StatusTag>
          </div>
          {waitingOnUs.length === 0 ? (
            <EmptyState compact title="Nothing pending on us" description="Our side is completely clear heading into this call." />
          ) : (
            <div>
              {waitingOnUs.map((item) => (
                <div key={item.id} className="call-split-item">
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 500, fontSize: 13 }}>{item.title}</div>
                    <div className="ds-muted" style={{ fontSize: 12, marginTop: 2 }}>
                      <StatusTag app={item.app} className="mr-1" />{' '}
                      <span className="ds-mono" style={{ fontSize: 11 }}>{item.id}</span> · {item.dueLabel}
                    </div>
                  </div>
                  <StatusTag tone={item.court === 'blocked' ? 'danger' : 'us'}>
                    {item.court === 'blocked' ? 'Blocked' : 'On us'}
                  </StatusTag>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card padding="md" tone="client">
          <div className="ds-card-head">
            <div>
              <span className="ds-card-eyebrow" style={{ color: 'var(--ds-client)' }}>Waiting on client</span>
              <h2 className="ds-card-title">What to ask for on this call</h2>
            </div>
            <StatusTag tone="client">{waitingOnClient.length}</StatusTag>
          </div>
          {waitingOnClient.length === 0 ? (
            <EmptyState compact title="Nothing waiting on client" description="No approvals, POs, or assets currently held by the client." />
          ) : (
            <div>
              {waitingOnClient.map((item) => (
                <div key={item.id} className="call-split-item">
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 500, fontSize: 13 }}>{item.title}</div>
                    <div className="ds-muted" style={{ fontSize: 12, marginTop: 2 }}>
                      <StatusTag app={item.app} />{' '}
                      <span className="ds-mono" style={{ fontSize: 11 }}>{item.id}</span>
                      {item.amount ? ` · ${item.amount}` : ''} · {item.dueLabel}
                    </div>
                  </div>
                  <StatusTag tone="client">Ask client</StatusTag>
                </div>
              ))}
            </div>
          )}
        </Card>
      </section>

      {/* Cross-app Finance Warning Banner (only if role has Finance access & balance > 0) */}
      {canSee('finance') && client.outstandingAmount > 0 && (
        <Alert
          tone="danger"
          title={`${formatMoney(client.outstandingAmount)} overdue — holding linked delivery`}
          description="Mention PO #8841 politely on the call so Bloom Men final exports can ship immediately."
          action={<Button size="sm" variant="secondary" onClick={() => onOpenApp('finance')}>Open Finance</Button>}
        />
      )}

      {/* Scoped role privacy note if Editor / limited role */}
      {enabledApps.length < 5 && (
        <Alert
          tone="info"
          title="Role-restricted sections hidden"
          description={
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Lock size={12} />
              Finance, Hiring, and Sales blocks are hidden for your current 2-app / limited role lens.
            </span>
          }
        />
      )}

      {/* Cross-App Deep Context */}
      <Tabs
        value={contextTab}
        onChange={(v) => setContextTab(v as typeof contextTab)}
        items={tabs}
        ariaLabel="Client cross-app context"
      />

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="stack-4" style={{ gridColumn: contextTab === 'all' ? 'span 1' : 'span 2' }}>
          {/* Projects */}
          {canSee('projects') && (contextTab === 'all' || contextTab === 'projects') && (
            <Card padding="flush">
              <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--ds-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <StatusTag app="projects" />
                  <span className="ds-card-eyebrow">Active deliverables</span>
                </div>
                <Button size="sm" variant="ghost" onClick={() => onOpenApp('projects')}>Open Projects</Button>
              </div>
              <Table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Deliverable</th>
                    <th>Court</th>
                    <th className="is-num">Due</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((p) => (
                    <TableRow key={p.id} compact tone={p.overdue ? 'danger' : p.court === 'done' ? 'done' : 'default'}>
                      <td className="ds-mono">{p.id}</td>
                      <td><strong>{p.title}</strong></td>
                      <td>
                        {p.court === 'blocked' ? <StatusTag tone="danger">Blocked</StatusTag>
                          : p.court === 'client' ? <StatusTag tone="client">Client</StatusTag>
                          : p.court === 'done' ? <StatusTag tone="success">Done</StatusTag>
                          : <StatusTag tone="us">On us</StatusTag>}
                      </td>
                      <td className="is-num ds-mono">{p.due}</td>
                    </TableRow>
                  ))}
                </tbody>
              </Table>
            </Card>
          )}

          {/* Finance */}
          {canSee('finance') && (contextTab === 'all' || contextTab === 'finance') && (
            <Card padding="flush">
              <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--ds-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <StatusTag app="finance" />
                  <span className="ds-card-eyebrow">Retainer &amp; invoices</span>
                </div>
                <span className="ds-mono ds-muted" style={{ fontSize: 11.5 }}>
                  {formatMoney(client.retainerMonthly)}/mo · {client.retainerUsedPct}% used
                </span>
              </div>
              <Table>
                <thead>
                  <tr>
                    <th>Invoice</th>
                    <th>Line item</th>
                    <th>Status</th>
                    <th className="is-num">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((inv) => (
                    <TableRow key={inv.id} compact tone={inv.status === 'overdue' ? 'danger' : 'default'}>
                      <td className="ds-mono">{inv.id}</td>
                      <td>{inv.description}</td>
                      <td>
                        {inv.status === 'overdue' ? <StatusTag tone="danger">Overdue</StatusTag>
                          : inv.status === 'awaiting_po' ? <StatusTag tone="client">Awaiting PO</StatusTag>
                          : inv.status === 'paid' ? <StatusTag tone="success">Paid</StatusTag>
                          : <StatusTag tone="neutral">Draft</StatusTag>}
                      </td>
                      <td className="is-num ds-mono">{formatMoney(inv.amount)}</td>
                    </TableRow>
                  ))}
                </tbody>
              </Table>
            </Card>
          )}

          {/* Messages */}
          {canSee('clients') && (contextTab === 'all' || contextTab === 'messages') && (
            <Card padding="md" className="stack-3">
              <div className="ds-card-head" style={{ marginBottom: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <StatusTag app="clients" />
                  <span className="ds-card-eyebrow">Recent thread history</span>
                </div>
              </div>
              <div className="stack-3">
                {client.messages.map((m) => (
                  <div key={m.id} style={{ borderBottom: '1px solid var(--ds-border)', paddingBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                      <strong style={{ fontSize: 13 }}>{m.sender} <span className="ds-muted" style={{ fontWeight: 400 }}>· {m.channel}</span></strong>
                      <span className="ds-mono ds-muted" style={{ fontSize: 11 }}>{m.timestamp}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: 13, color: 'var(--ds-ink-soft)' }}>{m.text}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        {/* Right Context Column (Agenda, Sales, Hiring, Live Call Notes) */}
        {contextTab === 'all' && (
          <div className="stack-4">
            <Card padding="md" className="stack-3">
              <div className="ds-card-head" style={{ marginBottom: 0 }}>
                <span className="ds-card-eyebrow">Suggested call agenda</span>
                <span className="ds-mono ds-muted" style={{ fontSize: 11 }}>{client.nextCallAttendees.length} attending</span>
              </div>
              <ol style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
                {client.callAgenda.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
              <div className="ds-muted" style={{ fontSize: 12, borderTop: '1px solid var(--ds-border)', paddingTop: 8 }}>
                <strong>Working note:</strong> {client.preferences}
              </div>
            </Card>

            {canSee('sales') && (
              <Card padding="md" className="stack-2">
                <div className="ds-card-head" style={{ marginBottom: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <StatusTag app="sales" />
                    <span className="ds-card-eyebrow">Expansion &amp; renewal</span>
                  </div>
                  <span className="ds-mono ds-muted" style={{ fontSize: 11 }}>Renews {client.renewalDate}</span>
                </div>
                {deals.length === 0 ? (
                  <EmptyState compact title="No open deals" description="No active pipeline opportunities for this client." />
                ) : (
                  deals.map((d) => (
                    <div key={d.id} className="call-split-item">
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 13 }}>{d.title}</div>
                        <div className="ds-muted" style={{ fontSize: 12 }}>{d.nextAction}</div>
                      </div>
                      <span className="ds-mono" style={{ fontWeight: 500, fontSize: 12.5 }}>{formatMoney(d.value)}</span>
                    </div>
                  ))
                )}
              </Card>
            )}

            {canSee('hiring') && (
              <Card padding="md" className="stack-2">
                <div className="ds-card-head" style={{ marginBottom: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <StatusTag app="hiring" />
                    <span className="ds-card-eyebrow">Staffing tied to account</span>
                  </div>
                  <Button size="sm" variant="ghost" onClick={() => onOpenApp('hiring')}>Pipeline</Button>
                </div>
                {candidates.length === 0 ? (
                  <EmptyState compact title="Fully staffed" description="No open hiring roles tied specifically to this account." />
                ) : (
                  candidates.map((c) => (
                    <div key={c.id} className="call-split-item">
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 13 }}>{c.name} <span className="ds-muted" style={{ fontWeight: 400 }}>· {c.role}</span></div>
                        <div className="ds-muted" style={{ fontSize: 12 }}>{c.nextStep}</div>
                      </div>
                      <StatusTag tone="us">{c.stage}</StatusTag>
                    </div>
                  ))
                )}
              </Card>
            )}

            <Card padding="md" className="stack-3">
              <span className="ds-card-eyebrow">Quick call notes (saved locally)</span>
              <Textarea
                placeholder={`Capture decisions from the ${client.name} call…`}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button size="sm" variant="primary" icon={<Send size={13} />} onClick={saveNote}>
                  Save note
                </Button>
              </div>
              {savedNotes.length > 0 && (
                <div className="stack-2" style={{ borderTop: '1px solid var(--ds-border)', paddingTop: 10 }}>
                  {savedNotes.map((n, i) => (
                    <div key={i} style={{ fontSize: 12.5 }}>
                      <div>{n.text}</div>
                      <div className="ds-mono ds-muted" style={{ fontSize: 10.5 }}>{n.time}</div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        )}

        {/* Single-tab Sales / Hiring views */}
        {contextTab === 'sales' && canSee('sales') && (
          <Card padding="flush" style={{ gridColumn: 'span 2' }}>
            <Table>
              <thead>
                <tr>
                  <th>Deal</th>
                  <th>Stage</th>
                  <th>Next action</th>
                  <th className="is-num">Value</th>
                </tr>
              </thead>
              <tbody>
                {deals.map((d) => (
                  <TableRow key={d.id}>
                    <td><strong>{d.title}</strong></td>
                    <td><StatusTag tone={d.court === 'done' ? 'success' : d.court === 'client' ? 'client' : 'us'}>{d.stage}</StatusTag></td>
                    <td>{d.nextAction}</td>
                    <td className="is-num ds-mono">{formatMoney(d.value)}</td>
                  </TableRow>
                ))}
              </tbody>
            </Table>
          </Card>
        )}

        {contextTab === 'hiring' && canSee('hiring') && (
          <Card padding="flush" style={{ gridColumn: 'span 2' }}>
            {candidates.length === 0 ? (
              <div style={{ padding: 20 }}>
                <EmptyState compact title="No linked candidates" description="No open hiring roles tied specifically to this account." />
              </div>
            ) : (
              <Table>
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Role</th>
                    <th>Stage</th>
                    <th>Next step</th>
                  </tr>
                </thead>
                <tbody>
                  {candidates.map((c) => (
                    <TableRow key={c.id}>
                      <td><strong>{c.name}</strong></td>
                      <td>{c.role}</td>
                      <td><StatusTag tone="us">{c.stage}</StatusTag></td>
                      <td>{c.nextStep}</td>
                    </TableRow>
                  ))}
                </tbody>
              </Table>
            )}
          </Card>
        )}
      </div>
    </div>
  )
}
