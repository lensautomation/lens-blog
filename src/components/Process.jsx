const systems = [
  ['Google Workspace', 'GW'],
  ['Microsoft 365', 'M365'],
  ['Slack', 'SL'],
  ['WhatsApp', 'WA'],
  ['HubSpot', 'HS'],
  ['Salesforce', 'SF'],
  ['Notion', 'NO'],
  ['Airtable', 'AT'],
  ['n8n', 'n8n'],
  ['Sanity', 'SAN'],
  ['WordPress', 'WP'],
  ['Webflow', 'WF'],
  ['Shopify', 'SHOP'],
  ['SharePoint', 'SP'],
]

export default function Process() {
  return (
    <section id="integrations" className="section-pad">
      <div className="section-container">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="section-label">Integrations</p>
            <h2 className="section-title reveal">Works with your existing systems.</h2>
          </div>
          <p className="section-description reveal reveal-delay-1">
            Lens does not require you to replace the tools your organization already depends on.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-3 lg:grid-cols-7">
          {systems.map(([name, mark]) => (
            <Link
              key={name}
              to="/assessment"
              className="group flex min-h-36 flex-col items-center justify-center gap-4 bg-[#08080e]/72 p-4 text-center transition hover:bg-white/10"
            >
              <span className="flex h-12 min-w-12 items-center justify-center border border-white/10 px-3 font-body text-sm font-semibold text-white/82 transition group-hover:border-[var(--pink)] group-hover:text-white">
                {mark}
              </span>
              <span className="text-xs uppercase tracking-[0.14em] text-white/48 transition group-hover:text-white/80">
                {name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
import { Link } from 'react-router-dom'
