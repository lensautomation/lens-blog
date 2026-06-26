const metrics = [
  ['Content Published', '0'],
  ['Reach', 'Pending'],
  ['Website Health', 'Pending'],
  ['Automation Status', 'Pending'],
  ['AI Usage', 'Pending'],
]

const cards = [
  ['Current Stage', 'Assessment received'],
  ['Assigned Team', 'Operations review pending'],
  ['Next Step', 'Capability mapping'],
  ['Active Services', 'To be confirmed'],
]

export default function Dashboard() {
  return (
    <main className="min-h-screen pt-24">
      <section className="section-pad">
        <div className="section-container">
          <div className="mb-12">
            <p className="section-label">Client Portal</p>
            <h1 className="section-title">Hello Samil</h1>
            <p className="section-description mt-4">Organization: Lens Automation</p>
            <p className="mt-3 inline-flex border border-[var(--pink)] bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.18em] text-white">
              Status: Assessment received
            </p>
          </div>

          <div className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-4">
            {cards.map(([title, value]) => (
              <div key={title} className="bg-[#08080e]/78 p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">{title}</p>
                <p className="mt-5 text-xl font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-px border border-white/10 bg-white/10 md:grid-cols-5">
            {metrics.map(([title, value]) => (
              <div key={title} className="bg-[#08080e]/78 p-6">
                <p className="text-2xl font-semibold text-white">{value}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.16em] text-white/42">{title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
