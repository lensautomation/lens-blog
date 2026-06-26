import { Link } from 'react-router-dom'

const tiers = [
  ['Content Operations', 'Assessment Required', 'Articles, newsletters, thought leadership, publishing and repurposing operated continuously.'],
  ['Content Infrastructure', 'Assessment Required', 'Workflow design, editorial systems, governance, publishing pipelines and asset management.'],
  ['Websites', 'Assessment Required', 'Design, development, maintenance, updates and migration as an ongoing operational capability.'],
  ['AI as a Service', 'Assessment Required', 'AI assistants, knowledge systems, workflow automation and internal AI adoption.'],
  ['Integrations', 'Assessment Required', 'Business systems connected so communication and knowledge move with less manual work.'],
  ['Communication Systems', 'Assessment Required', 'Customer, internal and public communication systems operated with consistency.'],
  ['Enterprise', 'Contact Us', 'Multi-team communication infrastructure, governance and managed service programs.'],
  ['Government', 'Contact Us', 'Public-sector communication, publishing, AI and workflow services adapted for government organizations.'],
]

export default function Pricing() {
  return (
    <main className="pt-24">
      <section className="section-pad">
        <div className="section-container">
          <div className="mb-14 max-w-4xl">
            <p className="section-label">Pricing</p>
            <h1 className="section-title">Pricing follows the operating scope.</h1>
            <p className="section-description mt-5 max-w-3xl">
              Lens does not sell seats or software subscriptions. We operate communication capabilities, so exact costs are confirmed after assessment.
            </p>
          </div>

          <div className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {tiers.map(([name, price, description]) => (
              <div key={name} className="flex min-h-72 flex-col justify-between bg-[#08080e]/78 p-7">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/36">Service tier</p>
                  <h2 className="mt-4 font-body text-2xl font-semibold uppercase tracking-normal">{name}</h2>
                  <p className="mt-4 text-sm leading-relaxed text-white/56">{description}</p>
                </div>
                <div className="mt-8">
                  <p className="mb-5 text-sm uppercase tracking-[0.16em] text-[var(--pink)]">{price}</p>
                  <Link to="/assessment" className="btn-outline w-full justify-center">Start Assessment</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-white/10">
        <div className="section-container grid gap-10 lg:grid-cols-[0.38fr_0.62fr]">
          <div>
            <p className="section-label">For Governments</p>
            <h2 className="section-title">Public-sector capability, adapted.</h2>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-white/70">
              Lens provides the same managed communication and AI services for public sector organizations, adapted for accessibility, accountability and long-term operations.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {['Government websites', 'Citizen communication', 'Knowledge systems', 'AI assistants', 'Workflow automation', 'Publishing operations', 'Internal communication'].map(item => (
                <div key={item} className="border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/62">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
