const capabilities = [
  {
    title: 'Content Operations',
    description: 'Lens operates the publishing rhythm that keeps leadership, teams and audiences informed.',
    items: ['Articles', 'Newsletters', 'Thought Leadership', 'Publishing', 'Repurposing'],
  },
  {
    title: 'Content Infrastructure',
    description: 'We build the standards, workflows and governance behind reliable communication output.',
    items: ['Editorial workflows', 'Publishing systems', 'Content governance', 'Knowledge organization', 'Operational standards'],
  },
  {
    title: 'Website Operations',
    description: 'Your website becomes a maintained communication system rather than an occasional project.',
    items: ['Design', 'Development', 'Maintenance', 'Migration', 'Updates', 'Hosting support'],
  },
  {
    title: 'AI as a Service',
    description: 'Lens deploys and operates practical AI capability inside real organizational workflows.',
    items: ['Internal AI assistants', 'Knowledge systems', 'Document intelligence', 'Workflow automation', 'Content generation'],
  },
  {
    title: 'Integrations',
    description: 'We connect your existing tools so information moves through the organization with less manual effort.',
    items: ['Google Workspace', 'Microsoft 365', 'WhatsApp', 'HubSpot', 'Salesforce', 'Notion', 'Airtable', 'n8n', 'Sanity', 'Custom APIs'],
  },
  {
    title: 'Communication Systems',
    description: 'We operate the channels and workflows that keep people informed, supported and aligned.',
    items: ['Customer communication', 'Internal communication', 'Information delivery', 'Knowledge publishing', 'Digital communication workflows'],
  },
]

export default function ContentEngine() {
  return (
    <section id="capabilities" className="section-pad">
      <div className="section-container">
        <div className="mb-16 max-w-3xl">
          <p className="section-label">Capabilities</p>
          <h2 className="section-title reveal">Operational capabilities, managed by Lens.</h2>
          <p className="section-description reveal reveal-delay-1 mt-5">
            These are not software modules or agency deliverables. They are communication functions Lens operates for your organization.
          </p>
        </div>

        <div className="border-y border-white/10">
          {capabilities.map((capability, index) => (
            <div
              key={capability.title}
              className="reveal grid gap-8 border-b border-white/10 py-10 last:border-b-0 lg:grid-cols-[0.18fr_0.42fr_0.4fr]"
            >
              <p className="font-mono text-xs tracking-[0.24em] text-white/35">
                {String(index + 1).padStart(2, '0')}
              </p>
              <div>
                <h3 className="font-body text-3xl font-semibold uppercase tracking-normal md:text-4xl">
                  {capability.title}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/58">
                  {capability.description}
                </p>
              </div>
              <div className="grid content-start gap-2 sm:grid-cols-2">
                {capability.items.map(item => (
                  <Link
                    key={item}
                    to="/assessment"
                    className="border border-white/10 px-4 py-3 text-left text-xs uppercase tracking-[0.14em] text-white/58 transition hover:border-[var(--pink)] hover:bg-white/10 hover:text-white"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-10 flex flex-col items-start justify-between gap-5 border border-white/10 bg-white/[0.03] p-6 md:flex-row md:items-center">
          <p className="max-w-2xl text-base leading-relaxed text-white/64">
            Start with the capabilities you need now. Lens can operate a single function or a full communication program.
          </p>
          <Link to="/assessment" className="btn-primary shrink-0">
            Start Assessment →
          </Link>
        </div>
      </div>
    </section>
  )
}
import { Link } from 'react-router-dom'
