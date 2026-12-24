import type { AppId } from '../ds'

export type OwnerCourt = 'us' | 'client' | 'blocked'
export type RoleId = 'producer' | 'editor' | 'account'

export interface RolePreset {
  id: RoleId
  label: string
  person: string
  title: string
  apps: AppId[]
  description: string
}

export const ROLE_PRESETS: RolePreset[] = [
  {
    id: 'producer',
    label: 'Producer (All 5)',
    person: 'Riya Menon',
    title: 'Executive Producer',
    apps: ['projects', 'clients', 'finance', 'hiring', 'sales'],
    description: 'Sees all 5 apps, full revenue, hiring pipeline, and sales renewals.',
  },
  {
    id: 'editor',
    label: 'Editor (2 apps)',
    person: 'Sana Dutt',
    title: 'Senior Editor',
    apps: ['projects', 'clients'],
    description: 'Scoped to Projects and Clients only — Finance, Hiring, and Sales disappear cleanly.',
  },
  {
    id: 'account',
    label: 'Account Lead (3 apps)',
    person: 'Arjun Kale',
    title: 'Account Manager',
    apps: ['clients', 'finance', 'sales'],
    description: 'Focused on Clients, Finance, and Sales for renewals, billing, and follow-ups.',
  },
]

export const APP_META: Record<AppId, { label: string; color: string; short: string }> = {
  projects: { label: 'Projects', color: 'var(--ds-app-projects)', short: 'PRJ' },
  clients: { label: 'Clients', color: 'var(--ds-app-clients)', short: 'CLI' },
  finance: { label: 'Finance', color: 'var(--ds-app-finance)', short: 'FIN' },
  hiring: { label: 'Hiring', color: 'var(--ds-app-hiring)', short: 'HIR' },
  sales: { label: 'Sales', color: 'var(--ds-app-sales)', short: 'SLS' },
}

export interface ClientMessage {
  id: string
  sender: string
  role: string
  channel: 'Email' | 'Frame.io' | 'WhatsApp' | 'Slack'
  timestamp: string
  text: string
  linkedRef?: string
}

export interface ClientRecord {
  id: string
  name: string
  brands: string[]
  health: 'At risk' | 'Needs nudge' | 'On track'
  primaryContact: string
  contactRole: string
  contactEmail: string
  accountOwner: string
  nextCallLabel: string
  nextCallCountdown: string
  nextCallTime: string
  nextCallAttendees: string[]
  callAgenda: string[]
  retainerMonthly: number
  retainerUsedPct: number
  renewalDate: string
  outstandingAmount: number
  preferences: string
  lastClientSaid: ClientMessage
  messages: ClientMessage[]
}

export const TODAY_LABEL = 'Fri, Nov 20, 2026'

export const CLIENTS: ClientRecord[] = [
  {
    id: 'bloom',
    name: 'Bloom Skincare',
    brands: ['Bloom Glow', 'Bloom Men'],
    health: 'At risk',
    primaryContact: 'Ananya Mehta',
    contactRole: 'VP Brand Marketing',
    contactEmail: 'ananya@bloomskincare.co',
    accountOwner: 'Arjun Kale',
    nextCallLabel: 'In 10 min',
    nextCallCountdown: '10:15 AM · Today',
    nextCallTime: '10:15 – 10:45 AM IST',
    nextCallAttendees: ['Ananya Mehta (VP Brand)', 'Dev Rao (Brand Lead)', 'Riya Menon', 'Arjun Kale', 'Sana Dutt'],
    callAgenda: [
      'Confirm Bloom Glow hero opening-shot grade tweak',
      'Unblock Bloom Men shoot props list (4d overdue)',
      'Get PO #8841 status to release Final Delivery + clear INV-2041',
      'Walk through Q1 Glow Serum campaign expansion ($18k)',
    ],
    retainerMonthly: 24000,
    retainerUsedPct: 86,
    renewalDate: 'Dec 15, 2026',
    outstandingAmount: 14500,
    preferences: 'Prefers concise Frame.io timecodes over long decks. Approves final exports within 24h once Finance signs PO.',
    lastClientSaid: {
      id: 'm-b1',
      sender: 'Ananya Mehta',
      role: 'VP Brand Marketing',
      channel: 'Frame.io',
      timestamp: 'Today, 9:42 AM',
      text: 'We love the warmth on the Bloom Glow colour pass — just dial back skin contrast slightly in the first 4 seconds. Also hold Bloom Men final delivery until our finance team sends PO #8841 later today.',
      linkedRef: 'WRD-123 · WRD-121',
    },
    messages: [
      {
        id: 'm-b1',
        sender: 'Ananya Mehta',
        role: 'VP Brand Marketing',
        channel: 'Frame.io',
        timestamp: 'Today, 9:42 AM',
        text: 'We love the warmth on the Bloom Glow colour pass — just dial back skin contrast slightly in the first 4 seconds. Also hold Bloom Men final delivery until our finance team sends PO #8841 later today.',
        linkedRef: 'WRD-123 · WRD-121',
      },
      {
        id: 'm-b2',
        sender: 'Dev Rao',
        role: 'Brand Lead',
        channel: 'Slack',
        timestamp: 'Yesterday, 6:18 PM',
        text: 'Still confirming the bathroom stone backdrop for the Bloom Men shoot — will drop two options before noon.',
        linkedRef: 'WRD-128',
      },
      {
        id: 'm-b3',
        sender: 'Ananya Mehta',
        role: 'VP Brand Marketing',
        channel: 'Email',
        timestamp: 'Nov 18, 11:05 AM',
        text: 'Interested in bundling 6 vertical cutdowns into Q1. Can you bring a ball-park figure to Friday’s sync?',
        linkedRef: 'DEAL-409',
      },
    ],
  },
  {
    id: 'sunrise',
    name: 'Sunrise Foods',
    brands: ['Sunrise Chai', 'Sunrise Oats'],
    health: 'Needs nudge',
    primaryContact: 'Kabir Deshmukh',
    contactRole: 'Head of Digital',
    contactEmail: 'kabir@sunrisefoods.in',
    accountOwner: 'Riya Menon',
    nextCallLabel: '2:30 PM',
    nextCallCountdown: 'Today · 2:30 PM',
    nextCallTime: '2:30 – 3:00 PM IST',
    nextCallAttendees: ['Kabir Deshmukh', 'Meera Joshi (Social)', 'Riya Menon', 'Mihir Kapoor'],
    callAgenda: [
      'Sign off on urgent Sunrise Oats reel captions (3d overdue)',
      'Share updated timeline for Chai 30s sound mix',
      'Review storyboard v2 feedback window',
    ],
    retainerMonthly: 18500,
    retainerUsedPct: 72,
    renewalDate: 'Jan 31, 2027',
    outstandingAmount: 0,
    preferences: 'Fast on WhatsApp approvals, slow on email threads. Keep copy options to max 3 variants.',
    lastClientSaid: {
      id: 'm-s1',
      sender: 'Kabir Deshmukh',
      role: 'Head of Digital',
      channel: 'WhatsApp',
      timestamp: 'Today, 8:55 AM',
      text: 'Captions look mostly great — legal flagged one claim on reel #2 ("zero crash"). Swap that line and we’ll approve all three right after lunch.',
      linkedRef: 'WRD-104',
    },
    messages: [
      {
        id: 'm-s1',
        sender: 'Kabir Deshmukh',
        role: 'Head of Digital',
        channel: 'WhatsApp',
        timestamp: 'Today, 8:55 AM',
        text: 'Captions look mostly great — legal flagged one claim on reel #2 ("zero crash"). Swap that line and we’ll approve all three right after lunch.',
        linkedRef: 'WRD-104',
      },
      {
        id: 'm-s2',
        sender: 'Meera Joshi',
        role: 'Social Lead',
        channel: 'Email',
        timestamp: 'Nov 19, 4:10 PM',
        text: 'Storyboard v2 has good pacing — sending consolidated leadership notes by Monday morning.',
        linkedRef: 'WRD-109',
      },
    ],
  },
  {
    id: 'kestrel',
    name: 'Kestrel Motors',
    brands: ['Kestrel EV'],
    health: 'On track',
    primaryContact: 'Vikram Nair',
    contactRole: 'Marketing Director',
    contactEmail: 'v.nair@kestrelmotors.com',
    accountOwner: 'Arjun Kale',
    nextCallLabel: 'Mon, Nov 23',
    nextCallCountdown: 'Mon · 11:00 AM',
    nextCallTime: '11:00 – 11:30 AM IST',
    nextCallAttendees: ['Vikram Nair', 'Arjun Kale', 'Sana Dutt', 'Mihir Kapoor'],
    callAgenda: [
      'Unblock EV 30s script draft pending battery range stats',
      'Preview Online Cut v2 delivered today',
    ],
    retainerMonthly: 32000,
    retainerUsedPct: 61,
    renewalDate: 'Mar 1, 2027',
    outstandingAmount: 8200,
    preferences: 'Technical accuracy matters — engineering signs off on every spec claim before VO lock.',
    lastClientSaid: {
      id: 'm-k1',
      sender: 'Vikram Nair',
      role: 'Marketing Director',
      channel: 'Email',
      timestamp: 'Yesterday, 5:14 PM',
      text: 'Engineering is finalizing the cold-weather range number tonight. Hold the script lock until I send the verified sheet tomorrow morning.',
      linkedRef: 'WRD-113',
    },
    messages: [
      {
        id: 'm-k1',
        sender: 'Vikram Nair',
        role: 'Marketing Director',
        channel: 'Email',
        timestamp: 'Yesterday, 5:14 PM',
        text: 'Engineering is finalizing the cold-weather range number tonight. Hold the script lock until I send the verified sheet tomorrow morning.',
        linkedRef: 'WRD-113',
      },
    ],
  },
]

export interface AttentionItem {
  id: string
  app: AppId
  clientId?: string
  clientName?: string
  title: string
  detail: string
  court: OwnerCourt
  owner: string
  dueLabel: string
  overdue?: boolean
  urgent?: boolean
  amount?: string
}

export const ATTENTION_ITEMS: AttentionItem[] = [
  {
    id: 'WRD-128',
    app: 'projects',
    clientId: 'bloom',
    clientName: 'Bloom Skincare',
    title: 'Location + props list for Bloom Men shoot',
    detail: 'Blocked on stone backdrop options from Dev Rao; shoot prep is 4 days late.',
    court: 'blocked',
    owner: 'Mihir Kapoor · Arjun Kale',
    dueLabel: '4d overdue',
    overdue: true,
    urgent: true,
  },
  {
    id: 'INV-2041',
    app: 'finance',
    clientId: 'bloom',
    clientName: 'Bloom Skincare',
    title: 'Milestone invoice INV-2041 overdue',
    detail: 'Holding WRD-121 Final Delivery until PO #8841 clears and payment is scheduled.',
    court: 'client',
    owner: 'Arjun Kale',
    dueLabel: '6d overdue',
    overdue: true,
    amount: '$14,500',
  },
  {
    id: 'WRD-104',
    app: 'projects',
    clientId: 'sunrise',
    clientName: 'Sunrise Foods',
    title: 'Revise legal claim on Sunrise Oats reel #2 caption',
    detail: 'Client responded on WhatsApp 90 min ago — swap "zero crash" line to unlock approval.',
    court: 'us',
    owner: 'Mihir Kapoor · Pranav Shah',
    dueLabel: '3d overdue',
    overdue: true,
    urgent: true,
  },
  {
    id: 'MSG-882',
    app: 'clients',
    clientId: 'bloom',
    clientName: 'Bloom Skincare',
    title: 'Confirm Bloom Glow opening-shot colour tweak before call',
    detail: 'Ananya commented on Frame.io at 9:42 AM — confirm Sana can deliver before 5 PM.',
    court: 'us',
    owner: 'Sana Dutt',
    dueLabel: 'Today · 10:15 AM',
    urgent: true,
  },
  {
    id: 'WRD-123',
    app: 'projects',
    clientId: 'bloom',
    clientName: 'Bloom Skincare',
    title: 'Bloom Glow hero film colour pass approval',
    detail: 'Waiting on Ananya’s final sign-off after opening contrast adjustment.',
    court: 'client',
    owner: 'Sana Dutt',
    dueLabel: '1d overdue',
    overdue: true,
  },
  {
    id: 'HIR-19',
    app: 'hiring',
    clientId: 'bloom',
    clientName: 'Bloom Skincare',
    title: 'Submit portfolio scorecard for Senior Colourist finalist',
    detail: 'Nisha Kulkarni & Omar Patel are both waiting on debrief feedback; eases Q1 colour load.',
    court: 'us',
    owner: 'Riya Menon',
    dueLabel: 'Due today',
    urgent: true,
  },
  {
    id: 'DEAL-409',
    app: 'sales',
    clientId: 'bloom',
    clientName: 'Bloom Skincare',
    title: 'Send Q1 Glow Serum cutdown bundle pricing',
    detail: 'Client asked for a ball-park figure on today’s 10:15 AM call.',
    court: 'us',
    owner: 'Arjun Kale',
    dueLabel: 'Today · 10:15 AM',
    amount: '$18,000',
  },
  {
    id: 'WRD-113',
    app: 'projects',
    clientId: 'kestrel',
    clientName: 'Kestrel Motors',
    title: 'Kestrel EV 30s script draft waiting on spec sheet',
    detail: 'Engineering verifying cold-weather range figure before VO lock.',
    court: 'client',
    owner: 'Mihir Kapoor · Neha Verma',
    dueLabel: 'Nov 25',
  },
  {
    id: 'INV-2050',
    app: 'finance',
    clientId: 'kestrel',
    clientName: 'Kestrel Motors',
    title: 'Kestrel EV shoot travel reimbursement draft',
    detail: 'Receipts uploaded; awaiting partner review before sending to client.',
    court: 'us',
    owner: 'Riya Menon',
    dueLabel: 'Due Monday',
    amount: '$8,200',
  },
  {
    id: 'HIR-22',
    app: 'hiring',
    title: 'Offer letter awaiting candidate signature (Motion Designer)',
    detail: 'Sent to Tenzin Dorje on Wednesday; follow-up scheduled if unsigned by EOD.',
    court: 'client',
    owner: 'Riya Menon',
    dueLabel: 'Waiting 2d',
  },
  {
    id: 'DEAL-414',
    app: 'sales',
    clientId: 'sunrise',
    clientName: 'Sunrise Foods',
    title: 'Follow up on FY27 retainer renewal proposal',
    detail: 'Viewed 3 times by Kabir’s procurement lead; no reply yet.',
    court: 'client',
    owner: 'Riya Menon',
    dueLabel: 'Nov 24',
    amount: '$22,000/mo',
  },
]

export interface ProjectRow {
  id: string
  title: string
  clientId: string
  clientName: string
  stage: string
  court: OwnerCourt | 'done'
  owner: string
  due: string
  overdue?: boolean
}

export const PROJECTS_DATA: ProjectRow[] = [
  { id: 'WRD-128', title: 'Location + props list for Bloom Men shoot', clientId: 'bloom', clientName: 'Bloom Skincare', stage: 'Shoot Prep', court: 'blocked', owner: 'MK · AK', due: 'Nov 16', overdue: true },
  { id: 'WRD-123', title: 'Colour grade pass — Bloom Glow hero film', clientId: 'bloom', clientName: 'Bloom Skincare', stage: 'Colour Grade', court: 'client', owner: 'SD', due: 'Nov 19', overdue: true },
  { id: 'WRD-121', title: 'Export + deliver all formats — Bloom Men', clientId: 'bloom', clientName: 'Bloom Skincare', stage: 'Final Delivery', court: 'blocked', owner: 'AK', due: 'Nov 28' },
  { id: 'WRD-104', title: 'Instagram captions — Sunrise Oats reels', clientId: 'sunrise', clientName: 'Sunrise Foods', stage: 'Caption Copy', court: 'us', owner: 'MK · PS', due: 'Nov 17', overdue: true },
  { id: 'WRD-109', title: 'Storyboard v2 — Sunrise Oats launch film', clientId: 'sunrise', clientName: 'Sunrise Foods', stage: 'Storyboard', court: 'client', owner: 'NV · RM', due: 'Dec 2' },
  { id: 'WRD-119', title: 'Online Cut v2 — Kestrel EV 60s', clientId: 'kestrel', clientName: 'Kestrel Motors', stage: 'Online Cut', court: 'us', owner: 'SD', due: 'Nov 20' },
  { id: 'WRD-113', title: 'Script draft — Kestrel EV 30s film', clientId: 'kestrel', clientName: 'Kestrel Motors', stage: 'Script', court: 'client', owner: 'MK · NV', due: 'Nov 25' },
  { id: 'WRD-114', title: 'Final sound mix — Kestrel EV 30s', clientId: 'kestrel', clientName: 'Kestrel Motors', stage: 'Sound Mix', court: 'done', owner: 'PS', due: 'Nov 27' },
]

export interface InvoiceRow {
  id: string
  clientId: string
  clientName: string
  description: string
  amount: number
  status: 'overdue' | 'awaiting_po' | 'draft' | 'paid'
  due: string
  blocksRef?: string
}

export const INVOICES_DATA: InvoiceRow[] = [
  { id: 'INV-2041', clientId: 'bloom', clientName: 'Bloom Skincare', description: 'Bloom Men Hero Film — Final 40%', amount: 14500, status: 'overdue', due: 'Nov 14', blocksRef: 'WRD-121' },
  { id: 'INV-2046', clientId: 'bloom', clientName: 'Bloom Skincare', description: 'Bloom Glow Retainer — November', amount: 24000, status: 'paid', due: 'Nov 5' },
  { id: 'INV-2050', clientId: 'kestrel', clientName: 'Kestrel Motors', description: 'EV Shoot Travel Reimbursement', amount: 8200, status: 'draft', due: 'Nov 23' },
  { id: 'INV-2044', clientId: 'sunrise', clientName: 'Sunrise Foods', description: 'Sunrise Chai + Oats Retainer — Nov', amount: 18500, status: 'paid', due: 'Nov 8' },
  { id: 'INV-2048', clientId: 'bloom', clientName: 'Bloom Skincare', description: 'Q4 Cutdowns Add-on (PO #8841)', amount: 6400, status: 'awaiting_po', due: 'Nov 29' },
]

export interface CandidateRow {
  id: string
  name: string
  role: string
  linkedClientId?: string
  linkedClientName?: string
  stage: 'Offer sent' | 'Finalist review' | 'Portfolio screen'
  court: OwnerCourt
  nextStep: string
  updated: string
}

export const CANDIDATES_DATA: CandidateRow[] = [
  { id: 'HIR-19', name: 'Nisha Kulkarni', role: 'Senior Colourist', linkedClientId: 'bloom', linkedClientName: 'Bloom Skincare', stage: 'Finalist review', court: 'us', nextStep: 'Submit scorecard after test grade', updated: 'Today' },
  { id: 'HIR-20', name: 'Omar Patel', role: 'Senior Colourist', linkedClientId: 'bloom', linkedClientName: 'Bloom Skincare', stage: 'Finalist review', court: 'us', nextStep: 'Compare reel against Bloom Glow ref', updated: 'Yesterday' },
  { id: 'HIR-22', name: 'Tenzin Dorje', role: 'Motion Designer', stage: 'Offer sent', court: 'client', nextStep: 'Waiting on signed offer letter', updated: '2d ago' },
  { id: 'HIR-25', name: 'Maya Subramanian', role: 'Junior Producer', linkedClientId: 'sunrise', linkedClientName: 'Sunrise Foods', stage: 'Portfolio screen', court: 'us', nextStep: 'Schedule 20m intro call', updated: 'Nov 18' },
]

export interface DealRow {
  id: string
  clientId: string
  clientName: string
  title: string
  value: number
  stage: 'Proposal sent' | 'Negotiation' | 'Renewal prep' | 'Closed won'
  court: OwnerCourt | 'done'
  nextAction: string
  closeDate: string
}

export const DEALS_DATA: DealRow[] = [
  { id: 'DEAL-409', clientId: 'bloom', clientName: 'Bloom Skincare', title: 'Q1 Glow Serum 6-cutdown bundle', value: 18000, stage: 'Proposal sent', court: 'us', nextAction: 'Share pricing tier on 10:15 AM call', closeDate: 'Dec 15' },
  { id: 'DEAL-414', clientId: 'sunrise', clientName: 'Sunrise Foods', title: 'FY27 Retainer Renewal (12 mo)', value: 264000, stage: 'Negotiation', court: 'client', nextAction: 'Procurement reviewing scope addendum', closeDate: 'Dec 20' },
  { id: 'DEAL-417', clientId: 'kestrel', clientName: 'Kestrel Motors', title: 'Dealer showroom loop package', value: 24500, stage: 'Renewal prep', court: 'us', nextAction: 'Draft treatment once EV 30s locks', closeDate: 'Jan 12' },
  { id: 'DEAL-401', clientId: 'bloom', clientName: 'Bloom Skincare', title: 'Bloom Men launch film addendum', value: 12000, stage: 'Closed won', court: 'done', nextAction: 'Signed — linked to WRD-121', closeDate: 'Nov 2' },
]

export function formatMoney(n: number) {
  return '$' + n.toLocaleString('en-US')
}
