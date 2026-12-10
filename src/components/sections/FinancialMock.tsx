import {
  Bell,
  Building2,
  Calendar,
  ChartColumn,
  ChartLine,
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  ClipboardCheck,
  ClipboardList,
  DollarSign,
  Download,
  KeyRound,
  LayoutGrid,
  LogOut,
  MapPin,
  Moon,
  PanelLeftClose,
  Package,
  Plug,
  ShoppingCart,
  Sparkles,
  Store,
  TrendingDown,
  TrendingUp,
  Users,
  UsersRound,
  X,
} from 'lucide-react'
import { product } from '@/content/product'
import { Logo } from '@/components/layout/Logo'
import { cn } from '@/lib/cn'

/**
 * A coded picture of the Financial Analytics "Financial overview" screen, drawn in HTML and CSS so it is
 * sharp at every size and follows the site theme. Sample data only: no client names, logos or real
 * figures. It shows what the real screen shows and nothing more. Styles: .app-mock in product-mock.css.
 */
const kpis = [
  { label: 'Recorded Sales', value: '$482,905.40', delta: '+12.4%', up: true, icon: TrendingUp },
  { label: 'Recorded Orders', value: '18,420', delta: '+9.1%', up: true, icon: ShoppingCart },
  {
    label: 'Sales per Recorded Order',
    value: '$26.22',
    delta: '-2.3%',
    up: false,
    icon: TrendingUp,
  },
] as const

function Delta({ up, children }: { up: boolean; children: string }) {
  const Icon = up ? TrendingUp : TrendingDown
  return (
    <span className={cn('mock-delta', up ? 'is-up' : 'is-down')}>
      <Icon aria-hidden="true" /> {children} vs same dates last year
    </span>
  )
}

export function FinancialMock({ className }: { className?: string }) {
  return (
    <figure
      className={cn('mock-wrap', className)}
      role="img"
      aria-label={`A sample Financial overview screen from ${product.name}, with filters for location, vendor and date range, and sample figures for recorded sales, recorded orders and sales per order. All figures are sample data.`}
    >
      <div className="app-mock on-dark" aria-hidden="true">
        <aside className="mock-side">
          <div className="mock-brand">
            <Logo kind="symbol" width={40} height={40} className="mock-brand-mark" />
            <span>
              <strong>SG2 Technologies</strong>
              <small>Franchise management</small>
            </span>
          </div>
          <p className="mock-group">Business</p>
          <p className="mock-nav">
            <LayoutGrid /> Overview
          </p>
          <p className="mock-group">Workspaces</p>
          <p className="mock-nav is-open">
            <ChartColumn /> Financial Analytics <ChevronDown className="mock-chev" />
          </p>
          <p className="mock-sub is-current">
            <ChartLine /> Financial Overview
          </p>
          <p className="mock-sub">
            <Package /> Orders
          </p>
          <p className="mock-sub">
            <DollarSign /> Royalties &amp; Invoices
          </p>
          <p className="mock-nav">
            <ClipboardList /> Purchases &amp; Expenses <ChevronRight className="mock-chev" />
          </p>
          <p className="mock-nav">
            <ClipboardCheck /> Inspections <ChevronRight className="mock-chev" />
          </p>
          <p className="mock-nav">
            <Users /> Team &amp; Hours <ChevronRight className="mock-chev" />
          </p>
          <p className="mock-group">Settings</p>
          <p className="mock-nav">
            <Store /> Locations
          </p>
          <p className="mock-nav">
            <UsersRound /> Users
          </p>
          <p className="mock-nav">
            <Plug /> Integrations
          </p>
          <p className="mock-nav mock-collapse">
            <PanelLeftClose /> Collapse sidebar
          </p>
        </aside>

        <div className="mock-main">
          <div className="mock-topbar">
            <p className="mock-crumb">
              <span>Financial Analytics</span> / <strong>Financial Overview</strong>
            </p>
            <p className="mock-org">
              <Building2 /> <strong>Sample Restaurant Group</strong> <small>12 locations</small>
            </p>
            <span className="mock-pill">Sample data</span>
            <p className="mock-user">
              <span>
                <strong>Administrator</strong>
                <small>Super-Admin</small>
              </span>
              <i>A</i>
            </p>
            <span className="mock-icon">
              <KeyRound />
            </span>
            <span className="mock-icon">
              <Moon />
            </span>
            <span className="mock-icon mock-logout">
              <LogOut /> Logout
            </span>
          </div>

          <p className="mock-eyebrow">Analytics / Overview</p>
          <p className="mock-title">
            Financial overview{' '}
            <span className="mock-pill">
              <Sparkles /> Sample data
            </span>
          </p>
          <p className="mock-lede">Your sales, platforms and locations, all in one place.</p>

          <div className="mock-card mock-filters">
            <div className="mock-fields">
              <div>
                <small>Location</small>
                <p className="mock-field">
                  <MapPin /> <span>All locations</span> <ChevronsUpDown />
                </p>
              </div>
              <div>
                <small>Vendor</small>
                <p className="mock-field">
                  <Store /> <span>All Vendors</span> <ChevronDown />
                </p>
              </div>
              <div className="mock-wide">
                <small>Date range</small>
                <p className="mock-field">
                  <Calendar /> <span>Jan 1, 2026 - Dec 6, 2026</span>
                </p>
              </div>
              <span className="mock-btn is-primary">
                <Download /> Export
              </span>
              <span className="mock-btn">
                <X /> Clear
              </span>
            </div>
            <p className="mock-ranges">
              <span>Quick ranges</span>
              <b>Year to date</b>
              <span>Month to date</span>
              <span>Last month</span>
              <span>Last 12 months</span>
              <em>Reset demo view</em>
            </p>
          </div>

          <div className="mock-glance">
            <p className="mock-h">Performance at a glance</p>
            <p className="mock-note">
              Compared with the same dates a year earlier: Jan 1, 2025 - Dec 6, 2025
            </p>
          </div>
          <p className="mock-sub-lede">Your selected period, in numbers.</p>
          <p className="mock-fine">
            Changes use recorded data in both periods. A change is shown only when the earlier
            period is fully loaded.
          </p>
          <div className="mock-card mock-kpis">
            <div className="mock-kpi-row">
              {kpis.map(({ label, value, delta, up, icon: Icon }) => (
                <div key={label} className="mock-kpi">
                  <small>{label}</small>
                  <strong>{value}</strong>
                  <Delta up={up}>{delta}</Delta>
                  <span className="mock-icon mock-kpi-icon">
                    <Icon />
                  </span>
                </div>
              ))}
            </div>
            <p className="mock-kpi-foot">
              <span>How these figures are calculated</span>
              <span className="mock-btn">View orders</span>
            </p>
          </div>

          <div className="mock-pair">
            <div className="mock-card mock-attention">
              <span className="mock-icon">
                <Bell />
              </span>
              <p className="mock-eyebrow">Stay on top of it</p>
              <p className="mock-h">Needs attention</p>
              <p>
                <strong>8 overdue invoices</strong> · $2,150.00 outstanding
              </p>
              <p className="mock-fine">
                Invoice history for selected locations; date and platform filters do not apply.
              </p>
            </div>
            <div className="mock-card">
              <p className="mock-eyebrow">Go deeper</p>
              <p className="mock-h">Explore your sales</p>
              <p>See where your recorded sales are coming from.</p>
            </div>
          </div>
        </div>
      </div>
    </figure>
  )
}
