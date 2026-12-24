import { useState } from 'react'
import { FolderOpen, Mail, Search, Send, Trash2 } from 'lucide-react'
import {
  Alert,
  Button,
  Card,
  EmptyState,
  Input,
  Select,
  StatusTag,
  Table,
  TableRow,
  Tabs,
} from '../ds'

const SWATCHES = [
  { name: 'Surface / Paper', token: '--ds-bg', usage: 'Page canvas & warm editorial ground' },
  { name: 'Card Surface', token: '--ds-surface', usage: 'Elevated cards, tables, modals' },
  { name: 'Sidebar Rail', token: '--ds-sidebar', usage: 'Persistent navigation background' },
  { name: 'Border Rule', token: '--ds-border', usage: 'Hairlines, rows, card outlines' },
  { name: 'Primary Ink', token: '--ds-ink', usage: 'Headings, titles, active controls' },
  { name: 'Waiting on us', token: '--ds-us', usage: 'Internal action items & ochre cues' },
  { name: 'Waiting on client', token: '--ds-client', usage: 'Client review, PO, feedback holds' },
  { name: 'Blocked / Overdue', token: '--ds-danger', usage: 'Late items, blockers, overdue invoices' },
  { name: 'Healthy / Done', token: '--ds-success', usage: 'Paid invoices, signed deals, shipped' },
]

const APP_SWATCHES = [
  { name: 'Projects', token: '--ds-app-projects' },
  { name: 'Clients', token: '--ds-app-clients' },
  { name: 'Finance', token: '--ds-app-finance' },
  { name: 'Hiring', token: '--ds-app-hiring' },
  { name: 'Sales', token: '--ds-app-sales' },
]

const SPACE_STEPS = [
  { token: '--ds-space-1', px: 4, note: 'Tight icon-to-label gap' },
  { token: '--ds-space-2', px: 8, note: 'Compact controls & chips' },
  { token: '--ds-space-3', px: 12, note: 'Grid gutters & form rows' },
  { token: '--ds-space-4', px: 16, note: 'Default card padding' },
  { token: '--ds-space-5', px: 20, note: 'Section rhythm & quote cards' },
  { token: '--ds-space-6', px: 24, note: 'Major content stack gap' },
  { token: '--ds-space-8', px: 32, note: 'Page section breaks' },
]

export function DesignSystemPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [pillTab, setPillTab] = useState('comfort')
  const [showAlert, setShowAlert] = useState(true)
  const [copied, setCopied] = useState<string | null>(null)
  const [sampleText, setSampleText] = useState('')

  const copyToken = (token: string) => {
    navigator.clipboard?.writeText(`var(${token})`).catch(() => {})
    setCopied(token)
    setTimeout(() => setCopied((cur) => (cur === token ? null : cur)), 1400)
  }

  return (
    <div className="stack-6">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Design System · v1.0</p>
          <h1 className="page-title">One visual language</h1>
          <p className="page-subtitle">
            Tokens and 8 core components shared across Projects, Clients, Finance, Hiring, and Sales.
          </p>
        </div>
        <div className="page-actions">
          <StatusTag tone="success">8 components</StatusTag>
          <StatusTag tone="client">Light + Dark</StatusTag>
        </div>
      </header>

      {/* Colors */}
      <section className="stack-3">
        <div>
          <p className="page-eyebrow">01 · Foundations</p>
          <h2 className="ds-card-title" style={{ fontSize: 22, marginTop: 2 }}>Colours &amp; semantic ownership</h2>
        </div>

        <div className="grid-3">
          {SWATCHES.map((sw) => (
            <Card key={sw.token} padding="sm" interactive onClick={() => copyToken(sw.token)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 'var(--ds-radius-sm)',
                    background: `var(${sw.token})`,
                    border: '1px solid var(--ds-border-strong)',
                    flexShrink: 0,
                  }}
                />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontWeight: 500, fontSize: 13 }}>{sw.name}</div>
                  <div className="ds-mono ds-muted" style={{ fontSize: 11 }}>
                    {copied === sw.token ? 'Copied var(...)' : sw.token}
                  </div>
                  <div className="ds-muted" style={{ fontSize: 11.5, marginTop: 2 }}>{sw.usage}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card padding="sm" subtle>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between' }}>
            <span className="ds-card-eyebrow">Subtle app markers (never rainbow chrome)</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {APP_SWATCHES.map((a) => (
                <StatusTag key={a.token} app={a.name.toLowerCase() as 'projects' | 'clients' | 'finance' | 'hiring' | 'sales'}>
                  {a.name}
                </StatusTag>
              ))}
            </div>
          </div>
        </Card>
      </section>

      {/* Type Scale & Spacing */}
      <div className="grid-2">
        <Card padding="lg" className="stack-4">
          <div>
            <p className="ds-card-eyebrow">02 · Typography</p>
            <h2 className="ds-card-title" style={{ fontSize: 22, marginTop: 2 }}>Type scale</h2>
          </div>

          <div className="stack-3">
            <div style={{ borderBottom: '1px solid var(--ds-border)', paddingBottom: 8 }}>
              <div className="ds-serif" style={{ fontSize: 36, lineHeight: 1.05 }}>Newsreader 40/32</div>
              <div className="ds-mono ds-muted" style={{ fontSize: 11, marginTop: 3 }}>--ds-text-3xl · Page titles &amp; KPI numbers</div>
            </div>
            <div style={{ borderBottom: '1px solid var(--ds-border)', paddingBottom: 8 }}>
              <div className="ds-serif" style={{ fontSize: 19, fontStyle: 'italic', lineHeight: 1.3 }}>
                “Client quotes stay in italic serif so voices read clearly.”
              </div>
              <div className="ds-mono ds-muted" style={{ fontSize: 11, marginTop: 3 }}>--ds-text-lg · Client call quote &amp; subtitles</div>
            </div>
            <div style={{ borderBottom: '1px solid var(--ds-border)', paddingBottom: 8 }}>
              <div style={{ fontSize: 13.5, fontWeight: 500 }}>Inter 13.5px — UI labels, actions, body copy</div>
              <div className="ds-mono ds-muted" style={{ fontSize: 11, marginTop: 3 }}>--ds-text-base · Default interface text</div>
            </div>
            <div>
              <div className="ds-mono" style={{ fontSize: 12 }}>WRD-128 · INV-2041 · $14,500.00</div>
              <div className="ds-mono ds-muted" style={{ fontSize: 11, marginTop: 3 }}>--ds-font-mono · IDs, dates, tabular currency</div>
            </div>
          </div>
        </Card>

        <Card padding="lg" className="stack-4">
          <div>
            <p className="ds-card-eyebrow">03 · Rhythm</p>
            <h2 className="ds-card-title" style={{ fontSize: 22, marginTop: 2 }}>Spacing scale (4px base)</h2>
          </div>

          <div className="stack-3">
            {SPACE_STEPS.map((s) => (
              <div key={s.token} style={{ display: 'grid', gridTemplateColumns: '108px 44px 1fr', alignItems: 'center', gap: 10 }}>
                <span className="ds-mono" style={{ fontSize: 11.5 }}>{s.token.replace('--ds-', '')}</span>
                <span className="ds-mono ds-muted" style={{ fontSize: 11 }}>{s.px}px</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: s.px * 3.2, height: 10, borderRadius: 2, background: 'var(--ds-us)', flexShrink: 0 }} />
                  <span className="ds-muted" style={{ fontSize: 11.5 }}>{s.note}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* 8 Core Components */}
      <section className="stack-4">
        <div>
          <p className="page-eyebrow">04 · Core Components</p>
          <h2 className="ds-card-title" style={{ fontSize: 22, marginTop: 2 }}>
            All 8 primitives (every screen uses only these)
          </h2>
        </div>

        {/* 1. Button & 4. Status Tag */}
        <div className="grid-2">
          <Card padding="lg" className="stack-3">
            <div className="ds-card-head" style={{ marginBottom: 0 }}>
              <span className="ds-card-eyebrow">1 · Button</span>
              <span className="ds-mono ds-muted" style={{ fontSize: 11 }}>4 variants · 3 sizes</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <Button variant="primary" icon={<Send size={14} />}>Send follow-up</Button>
              <Button variant="secondary">Save draft</Button>
              <Button variant="ghost">Cancel</Button>
              <Button variant="danger" icon={<Trash2 size={14} />}>Flag blocker</Button>
              <Button variant="primary" disabled>Disabled</Button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <Button size="sm" variant="secondary">Small</Button>
              <Button size="md" variant="secondary">Medium</Button>
              <Button size="lg" variant="secondary">Large</Button>
            </div>
          </Card>

          <Card padding="lg" className="stack-3">
            <div className="ds-card-head" style={{ marginBottom: 0 }}>
              <span className="ds-card-eyebrow">4 · Status Tag</span>
              <span className="ds-mono ds-muted" style={{ fontSize: 11 }}>Shape + colour paired</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <StatusTag tone="client">Waiting on client</StatusTag>
              <StatusTag tone="us">Waiting on us</StatusTag>
              <StatusTag tone="danger">Blocked</StatusTag>
              <StatusTag tone="danger">Overdue</StatusTag>
              <StatusTag tone="success">Paid</StatusTag>
              <StatusTag tone="success">Signed</StatusTag>
              <StatusTag tone="neutral">Draft</StatusTag>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <StatusTag app="projects" />
              <StatusTag app="clients" />
              <StatusTag app="finance" />
              <StatusTag app="hiring" />
              <StatusTag app="sales" />
            </div>
          </Card>
        </div>

        {/* 2. Input */}
        <Card padding="lg" className="stack-3">
          <div className="ds-card-head" style={{ marginBottom: 0 }}>
            <span className="ds-card-eyebrow">2 · Input &amp; Select</span>
            <span className="ds-mono ds-muted" style={{ fontSize: 11 }}>Search, helper, error states</span>
          </div>
          <div className="grid-3">
            <Input
              label="Search"
              icon={<Search size={14} />}
              placeholder="Client, invoice, deliverable…"
              value={sampleText}
              onChange={(e) => setSampleText(e.target.value)}
              helper="Instant filter across enabled apps"
            />
            <Select label="Ownership filter" defaultValue="all">
              <option value="all">Both sides</option>
              <option value="us">Waiting on us</option>
              <option value="client">Waiting on client</option>
            </Select>
            <Input
              label="PO Number"
              defaultValue="PO-???"
              error="PO number is required to release final delivery."
            />
          </div>
        </Card>

        {/* 3. Table Row */}
        <Card padding="flush">
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--ds-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="ds-card-eyebrow">3 · Table Row</span>
            <span className="ds-mono ds-muted" style={{ fontSize: 11 }}>Standard · Danger · Selected · Done</span>
          </div>
          <Table>
            <thead>
              <tr>
                <th>Ref</th>
                <th>Item</th>
                <th>App</th>
                <th>Status</th>
                <th className="is-num">Value / Due</th>
              </tr>
            </thead>
            <tbody>
              <TableRow tone="danger" interactive>
                <td className="ds-mono">WRD-128</td>
                <td><strong>Location + props list for Bloom Men shoot</strong></td>
                <td><StatusTag app="projects" /></td>
                <td><StatusTag tone="danger">Blocked</StatusTag></td>
                <td className="is-num ds-mono" style={{ color: 'var(--ds-danger)' }}>4d late</td>
              </TableRow>
              <TableRow selected interactive>
                <td className="ds-mono">INV-2041</td>
                <td>Bloom Men Hero Film — Final 40%</td>
                <td><StatusTag app="finance" /></td>
                <td><StatusTag tone="client">Waiting on client</StatusTag></td>
                <td className="is-num ds-mono">$14,500</td>
              </TableRow>
              <TableRow interactive>
                <td className="ds-mono">DEAL-409</td>
                <td>Q1 Glow Serum 6-cutdown bundle</td>
                <td><StatusTag app="sales" /></td>
                <td><StatusTag tone="us">Waiting on us</StatusTag></td>
                <td className="is-num ds-mono">$18,000</td>
              </TableRow>
              <TableRow tone="done">
                <td className="ds-mono">WRD-114</td>
                <td style={{ textDecoration: 'line-through' }}>Final sound mix — Kestrel EV 30s</td>
                <td><StatusTag app="projects" /></td>
                <td><StatusTag tone="success">Done</StatusTag></td>
                <td className="is-num ds-mono">Nov 27</td>
              </TableRow>
            </tbody>
          </Table>
        </Card>

        {/* 5. Card & 6. Tabs */}
        <div className="grid-2">
          <Card padding="lg" className="stack-3">
            <span className="ds-card-eyebrow">5 · Card</span>
            <div className="grid-2">
              <Card padding="sm" tone="us">
                <span className="ds-card-eyebrow">Waiting on us</span>
                <div className="kpi-num" style={{ color: 'var(--ds-us)' }}>5</div>
                <span className="ds-muted" style={{ fontSize: 12 }}>2 overdue items</span>
              </Card>
              <Card padding="sm" tone="client">
                <span className="ds-card-eyebrow">Waiting on client</span>
                <div className="kpi-num" style={{ color: 'var(--ds-client)' }}>5</div>
                <span className="ds-muted" style={{ fontSize: 12 }}>$14,500 held</span>
              </Card>
            </div>
            <Card quote padding="sm">
              <span className="ds-card-eyebrow">Quote callout variant</span>
              <p className="call-quote-text" style={{ fontSize: 15.5, marginBottom: 0 }}>
                “Love the warmth — dial back skin contrast slightly in the first 4 seconds.”
              </p>
            </Card>
          </Card>

          <Card padding="lg" className="stack-4">
            <span className="ds-card-eyebrow">6 · Tabs</span>
            <div className="stack-2">
              <span className="ds-muted" style={{ fontSize: 12 }}>Underline editorial tabs</span>
              <Tabs
                value={activeTab}
                onChange={setActiveTab}
                items={[
                  { id: 'all', label: 'All', count: 11 },
                  { id: 'us', label: 'Waiting on us', count: 5 },
                  { id: 'client', label: 'Waiting on client', count: 5 },
                  { id: 'blocked', label: 'Blocked', count: 1 },
                ]}
              />
            </div>
            <div className="stack-2">
              <span className="ds-muted" style={{ fontSize: 12 }}>Segmented pill tabs</span>
              <div>
                <Tabs
                  variant="pill"
                  value={pillTab}
                  onChange={setPillTab}
                  items={[
                    { id: 'comfort', label: 'Comfortable' },
                    { id: 'compact', label: 'Compact' },
                    { id: 'board', label: 'Grouped' },
                  ]}
                />
              </div>
            </div>
          </Card>
        </div>

        {/* 7. Empty State & 8. Alert */}
        <div className="grid-2">
          <Card padding="lg" className="stack-3">
            <span className="ds-card-eyebrow">7 · Empty State</span>
            <EmptyState
              compact
              icon={<FolderOpen size={18} />}
              title="All clear for now"
              description="No unreviewed items match this view across your active apps."
              actions={<Button size="sm" variant="secondary">Reset filter</Button>}
            />
          </Card>

          <Card padding="lg" className="stack-3">
            <div className="ds-card-head" style={{ marginBottom: 0 }}>
              <span className="ds-card-eyebrow">8 · Alert</span>
              {!showAlert && (
                <Button size="sm" variant="ghost" onClick={() => setShowAlert(true)}>Restore</Button>
              )}
            </div>
            {showAlert && (
              <Alert
                tone="info"
                title="Client call in 10 minutes — Bloom Skincare"
                description="Everything from Projects, Clients, Finance, Hiring, and Sales is pulled into one brief."
                action={<Button size="sm" variant="secondary" icon={<Mail size={13} />}>Brief</Button>}
                onDismiss={() => setShowAlert(false)}
              />
            )}
            <Alert tone="danger" title="Invoice INV-2041 is holding final delivery" description="Bloom Men exports are blocked until PO #8841 clears." />
            <Alert tone="warning" title="2 deliverables overdue on our team" />
            <Alert tone="success" title="Q4 retainer invoice INV-2046 paid on time" />
          </Card>
        </div>
      </section>
    </div>
  )
}
