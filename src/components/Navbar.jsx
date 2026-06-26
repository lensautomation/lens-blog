import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const productColumns = [
  {
    title: 'Content Operations',
    items: ['Articles', 'Thought Leadership', 'Newsletters', 'Repurposing', 'Publishing'],
  },
  {
    title: 'Content Infrastructure',
    items: ['Workflow Design', 'Editorial Systems', 'Content Governance', 'Publishing Pipelines', 'Asset Management'],
  },
  {
    title: 'Websites',
    items: ['Design', 'Development', 'Maintenance', 'Updates', 'Migration'],
  },
  {
    title: 'AI as a Service',
    items: ['AI Assistants', 'Internal AI', 'Knowledge Systems', 'Workflow Automation', 'AI Content Generation'],
  },
]

const integrations = [
  ['Google Workspace', 'GW'],
  ['Microsoft 365', 'M365'],
  ['Slack', 'SL'],
  ['Notion', 'NO'],
  ['Airtable', 'AT'],
  ['HubSpot', 'HS'],
  ['Salesforce', 'SF'],
  ['WhatsApp Business', 'WA'],
  ['n8n', 'n8n'],
  ['Zapier', 'ZAP'],
  ['Google Drive', 'DRV'],
  ['SharePoint', 'SP'],
  ['Gmail', 'GM'],
  ['Outlook', 'OUT'],
  ['Calendars', 'CAL'],
  ['APIs', 'API'],
  ['Custom Integrations', 'CI'],
]

const navItems = [
  { label: 'Products', to: '/products', hasMenu: true },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Blog', to: '/blog' },
  { label: 'Assessment', to: '/assessment' },
  { label: 'Company', to: '/company' },
]

function MegaMenu({ open }) {
  return (
    <div
      className={`absolute left-1/2 top-[78px] hidden w-[min(1180px,calc(100vw-32px))] -translate-x-1/2 transition duration-200 lg:block ${
        open ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
      }`}
    >
      <div className="grid grid-cols-[1fr_260px] gap-px overflow-hidden border border-white/10 bg-white/10 shadow-2xl backdrop-blur-2xl">
        <div className="grid grid-cols-5 gap-px bg-white/10">
          {productColumns.map(column => (
            <div key={column.title} className="bg-[#090912]/95 p-6">
              <Link to="/products" className="font-mono text-[10px] uppercase tracking-[0.22em] text-white">
                {column.title}
              </Link>
              <ul className="mt-5 space-y-3">
                {column.items.map(item => (
                  <li key={item}>
                    <Link to="/products" className="text-sm text-white/56 transition hover:text-white">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="bg-[#090912]/95 p-6">
            <Link to="/products" className="font-mono text-[10px] uppercase tracking-[0.22em] text-white">
              Integrations
            </Link>
            <div className="mt-5 grid grid-cols-2 gap-2">
              {integrations.map(([name, mark]) => (
                <Link
                  key={name}
                  to="/products"
                  className="flex items-center gap-2 border border-white/10 px-2 py-2 text-[11px] text-white/55 transition hover:border-[var(--pink)] hover:text-white"
                >
                  <span className="font-mono text-[9px] text-white/75">{mark}</span>
                  <span className="truncate">{name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-[#11101a]/95 p-7">
          <p className="font-body text-2xl font-semibold leading-tight text-white">
            Build your communications infrastructure.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/58">
            Everything required to publish, automate and distribute content continuously.
          </p>
          <Link to="/assessment" className="btn-primary mt-8 w-full justify-center">
            Start Assessment →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav
      className="fixed left-0 right-0 top-0 z-50 px-3 py-3"
      onMouseLeave={() => setProductsOpen(false)}
    >
      <div
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 border px-4 shadow-2xl transition-all duration-300 md:px-6"
        style={{
          background: scrolled ? 'rgba(8, 8, 14, 0.78)' : 'rgba(8, 8, 14, 0.5)',
          backdropFilter: 'blur(22px)',
          borderColor: scrolled ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.08)',
          borderRadius: '8px',
        }}
      >
        <Link to="/" className="flex min-w-max items-center gap-2" onClick={closeMenu}>
          <span className="font-body text-sm font-semibold tracking-[0.26em] uppercase text-white">Lens Automation</span>
        </Link>

        <ul className="hidden flex-1 items-center justify-center gap-7 lg:flex">
          {navItems.map(item => (
            <li key={item.label} onMouseEnter={() => setProductsOpen(item.hasMenu || false)}>
              <NavLink
                to={item.to}
                className={({ isActive }) => 'nav-link'}
                data-active={undefined}
                style={({ isActive }) => ({ color: isActive ? 'var(--pink)' : undefined })}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            to="/assessment"
            className="hidden items-center gap-2 border border-white/15 px-4 py-2.5 text-xs font-semibold tracking-[0.16em] text-white transition hover:border-[var(--pink)] hover:bg-white/10 md:inline-flex"
          >
            Start Assessment
            <span aria-hidden="true">→</span>
          </Link>

          <button
            type="button"
            className="flex flex-col gap-1 p-2 text-white lg:hidden"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle navigation"
          >
            <span className="block h-px w-5 bg-current transition-all" style={{ transform: menuOpen ? 'rotate(45deg) translate(3px, 3px)' : '' }} />
            <span className="block h-px w-5 bg-current transition-all" style={{ opacity: menuOpen ? 0 : 1 }} />
            <span className="block h-px w-5 bg-current transition-all" style={{ transform: menuOpen ? 'rotate(-45deg) translate(3px, -3px)' : '' }} />
          </button>
        </div>
      </div>

      <MegaMenu open={productsOpen} />

      <div className="mx-auto max-w-7xl overflow-hidden transition-all duration-300 lg:hidden" style={{ maxHeight: menuOpen ? '430px' : '0' }}>
        <div className="mt-2 flex flex-col gap-2 border border-white/10 bg-[#08080e]/90 p-4 backdrop-blur-xl">
          {navItems.map(item => (
            <NavLink key={item.label} to={item.to} className="nav-link py-3" onClick={closeMenu}>
              {item.label}
            </NavLink>
          ))}
          <Link to="/assessment" onClick={closeMenu} className="btn-primary mt-2 justify-center">
            Start Assessment →
          </Link>
        </div>
      </div>
    </nav>
  )
}
