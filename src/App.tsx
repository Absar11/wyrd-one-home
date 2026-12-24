import { useEffect, useState } from 'react'
import {
  Briefcase,
  ChevronRight,
  FolderKanban,
  Home,
  Layers,
  Menu,
  Moon,
  Palette,
  PhoneCall,
  Receipt,
  Search,
  Sun,
  TrendingUp,
  UserPlus,
  Users,
  X,
} from 'lucide-react'
import type { AppId } from './ds'
import { Select } from './ds'
import {
  APP_META,
  ATTENTION_ITEMS,
  CLIENTS,
  ROLE_PRESETS,
} from './data/sampleData'
import type { RoleId } from './data/sampleData'
import { HomePage } from './pages/HomePage'
import { ClientCallPage } from './pages/ClientCallPage'
import { DesignSystemPage } from './pages/DesignSystemPage'
import { AppsPage } from './pages/AppsPage'
import { CommandPalette } from './components/CommandPalette'

type Route = 'home' | 'call' | 'design-system' | `app:${AppId}`

const APP_ICONS: Record<AppId, React.ReactNode> = {
  projects: <FolderKanban size={15} />,
  clients: <Users size={15} />,
  finance: <Receipt size={15} />,
  hiring: <UserPlus size={15} />,
  sales: <TrendingUp size={15} />,
}

function readInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem('wyrd-p2-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // ignore
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function App() {
  const [route, setRoute] = useState<Route>('home')
  const [clientId, setClientId] = useState<string>('bloom')
  const [roleId, setRoleId] = useState<RoleId>('producer')
  const [theme, setTheme] = useState<'light' | 'dark'>(readInitialTheme)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [cmdOpen, setCmdOpen] = useState(false)

  const role = ROLE_PRESETS.find((r) => r.id === roleId) ?? ROLE_PRESETS[0]
  const enabledApps = role.apps

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('wyrd-p2-theme', theme)
    } catch {
      // ignore
    }
  }, [theme])

  // Keep user inside an allowed route if they switch to a narrower role (e.g. Editor: 2 apps only)
  useEffect(() => {
    if (route.startsWith('app:')) {
      const appId = route.slice(4) as AppId
      if (!enabledApps.includes(appId)) {
        setRoute('home')
      }
    }
  }, [enabledApps, route])

  // Global Cmd/Ctrl+K command jumper
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const navigate = (next: string) => {
    setRoute(next as Route)
    setMobileNavOpen(false)
    window.scrollTo({ top: 0 })
  }

  const openCallBrief = (targetClientId: string) => {
    setClientId(targetClientId)
    setRoute('call')
    setMobileNavOpen(false)
    window.scrollTo({ top: 0 })
  }

  const activeClient = CLIENTS.find((c) => c.id === clientId) ?? CLIENTS[0]

  const getBadgeCount = (appId: AppId) =>
    ATTENTION_ITEMS.filter((i) => i.app === appId).length

  const homeAttentionCount = ATTENTION_ITEMS.filter((i) => enabledApps.includes(i.app)).length

  const renderBreadcrumb = () => {
    if (route === 'home') {
      return (
        <>
          <Layers size={13} />
          <strong>Home</strong>
        </>
      )
    }
    if (route === 'call') {
      return (
        <>
          <button type="button" onClick={() => navigate('home')}>Home</button>
          <ChevronRight size={13} />
          {enabledApps.includes('clients') && (
            <>
              <button type="button" onClick={() => navigate('app:clients')}>Clients</button>
              <ChevronRight size={13} />
            </>
          )}
          <strong>{activeClient.name} · Call brief</strong>
        </>
      )
    }
    if (route === 'design-system') {
      return (
        <>
          <button type="button" onClick={() => navigate('home')}>Home</button>
          <ChevronRight size={13} />
          <strong>Design System</strong>
        </>
      )
    }
    const appId = route.slice(4) as AppId
    return (
      <>
        <button type="button" onClick={() => navigate('home')}>Home</button>
        <ChevronRight size={13} />
        <strong>{APP_META[appId].label}</strong>
      </>
    )
  }

  return (
    <div className="shell">
      <div
        className={`sidebar-backdrop ${mobileNavOpen ? 'is-open' : ''}`}
        onClick={() => setMobileNavOpen(false)}
      />

      {/* Persistent Unified Sidebar */}
      <aside className={`sidebar ${mobileNavOpen ? 'is-open' : ''}`} aria-label="Wyrd navigation">
        <div className="sidebar-brand">
          <button type="button" className="brand-link" onClick={() => navigate('home')}>
            <span className="brand-gem" aria-hidden="true" />
            <span>Wyrd</span>
            <span className="brand-sub">home</span>
          </button>
          <button
            type="button"
            className="ds-btn ds-btn--ghost ds-btn--sm mobile-only"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close navigation"
          >
            <X size={16} />
          </button>
        </div>

        <p className="nav-section-label">One home</p>
        <button
          type="button"
          className={`nav-item ${route === 'home' ? 'is-active' : ''}`}
          onClick={() => navigate('home')}
        >
          <Home size={15} />
          <span className="nav-item-label">Home</span>
          <span className="nav-badge">{homeAttentionCount}</span>
        </button>

        <button
          type="button"
          className={`nav-item ${route === 'call' ? 'is-active' : ''}`}
          style={{ '--nav-accent': 'var(--ds-client)' } as React.CSSProperties}
          onClick={() => openCallBrief('bloom')}
        >
          <PhoneCall size={15} />
          <span className="nav-item-label">Before client call</span>
          <span className="nav-badge is-client">10m</span>
        </button>

        <p className="nav-section-label">
          Workspace apps ({enabledApps.length} of 5)
        </p>
        {enabledApps.map((appId) => {
          const isActive = route === `app:${appId}`
          const count = getBadgeCount(appId)
          return (
            <button
              key={appId}
              type="button"
              className={`nav-item ${isActive ? 'is-active' : ''}`}
              style={{ '--nav-accent': APP_META[appId].color } as React.CSSProperties}
              onClick={() => navigate(`app:${appId}`)}
            >
              <span style={{ color: APP_META[appId].color, display: 'inline-flex' }}>
                {APP_ICONS[appId]}
              </span>
              <span className="nav-item-label">{APP_META[appId].label}</span>
              <span className={`nav-badge ${appId === 'projects' || appId === 'finance' ? 'is-danger' : ''}`}>
                {count}
              </span>
            </button>
          )
        })}

        <p className="nav-section-label">System</p>
        <button
          type="button"
          className={`nav-item ${route === 'design-system' ? 'is-active' : ''}`}
          onClick={() => navigate('design-system')}
        >
          <Palette size={15} />
          <span className="nav-item-label">Design System</span>
          <span className="nav-badge">8</span>
        </button>

        {/* Adaptive Role Lens Switcher (Demonstrates 2-app Editor vs 5-app Producer!) */}
        <div className="sidebar-role">
          <div className="role-card">
            <div className="role-card-head">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Briefcase size={11} />
                Preview role
              </span>
              <span className="ds-mono">{enabledApps.length}/5</span>
            </div>
            <Select
              aria-label="Preview navigation for role"
              value={roleId}
              onChange={(e) => setRoleId(e.target.value as RoleId)}
            >
              {ROLE_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.label}
                </option>
              ))}
            </Select>
            <div className="role-hint">
              <strong>{role.person}</strong> — {role.description}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="shell-main">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="ds-btn ds-btn--secondary ds-btn--sm mobile-only"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={16} />
            </button>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              {renderBreadcrumb()}
            </nav>
          </div>

          <div className="topbar-right">
            <button
              type="button"
              className="cmd-trigger"
              onClick={() => setCmdOpen(true)}
              aria-label="Open quick jump"
            >
              <Search size={13} />
              <span className="cmd-label">Jump anywhere…</span>
              <span className="cmd-kbd">⌘K</span>
            </button>
            <button
              type="button"
              className="ds-btn ds-btn--secondary ds-btn--sm"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle light and dark theme"
              title="Toggle light/dark theme"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </header>

        <main className="content">
          {route === 'home' && (
            <HomePage
              roleId={roleId}
              enabledApps={enabledApps}
              onOpenCallBrief={openCallBrief}
              onOpenApp={(app) => navigate(`app:${app}`)}
            />
          )}
          {route === 'call' && (
            <ClientCallPage
              clientId={clientId}
              onSelectClient={setClientId}
              enabledApps={enabledApps}
              onOpenApp={(app) => navigate(`app:${app}`)}
            />
          )}
          {route === 'design-system' && <DesignSystemPage />}
          {route.startsWith('app:') && (
            <AppsPage
              app={route.slice(4) as AppId}
              onOpenCallBrief={openCallBrief}
            />
          )}
        </main>
      </div>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        enabledApps={enabledApps}
        onNavigate={navigate}
        onOpenCallBrief={openCallBrief}
      />
    </div>
  )
}
export default App
