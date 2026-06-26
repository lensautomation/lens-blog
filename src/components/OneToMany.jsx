import { useState } from 'react'
import { Link } from 'react-router-dom'

const groups = [
  {
    name: 'SMEs',
    needs: ['Consistent publishing', 'Website upkeep', 'Customer communication', 'Lean operational support'],
    capabilities: ['Content Operations', 'Website Operations', 'Communication Systems'],
  },
  {
    name: 'Corporates',
    needs: ['Governed content workflows', 'Executive thought leadership', 'Internal knowledge access', 'Integration across departments'],
    capabilities: ['Content Infrastructure', 'AI as a Service', 'Integrations'],
  },
  {
    name: 'NGOs',
    needs: ['Donor communication', 'Program visibility', 'Knowledge publishing', 'Field-to-office information flow'],
    capabilities: ['Content Operations', 'Communication Systems', 'Website Operations'],
  },
  {
    name: 'Governments',
    featured: true,
    needs: ['Citizen information delivery', 'Service accessibility', 'Public knowledge systems', 'Interdepartmental communication workflows'],
    capabilities: ['Communication Systems', 'AI as a Service', 'Integrations', 'Content Infrastructure'],
  },
]

export default function OneToMany() {
  const [open, setOpen] = useState('Governments')

  return (
    <section id="company" className="section-pad border-y border-white/10">
      <div className="section-container">
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:items-end">
          <div>
            <p className="section-label">Who We Work With</p>
            <h2 className="section-title reveal">Built for organizations with communication responsibility.</h2>
          </div>
          <p className="section-description reveal reveal-delay-1 lg:justify-self-end">
            Lens fits teams that need communication to be active, dependable and operated with maturity.
          </p>
        </div>

        <div className="grid gap-4">
          {groups.map(group => {
            const active = open === group.name

            return (
              <div
                key={group.name}
                className="reveal border transition"
                style={{
                  borderColor: active ? 'rgba(255,73,166,0.6)' : 'rgba(255,255,255,0.1)',
                  background: group.featured
                    ? 'linear-gradient(135deg, rgba(255,255,255,0.09), rgba(255,73,166,0.08))'
                    : 'rgba(255,255,255,0.03)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(active ? '' : group.name)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left md:p-8"
                >
                  <div>
                    <h3 className="font-body text-2xl font-semibold uppercase tracking-normal md:text-4xl">
                      {group.name}
                    </h3>
                    {group.featured && (
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--pink)]">
                        Dedicated public-sector operating model
                      </p>
                    )}
                  </div>
                  <span className="text-2xl text-white/50">{active ? '-' : '+'}</span>
                </button>

                <div className="overflow-hidden transition-all duration-300" style={{ maxHeight: active ? '520px' : '0' }}>
                  <div className="grid gap-8 border-t border-white/10 p-6 md:grid-cols-2 md:p-8">
                    <div>
                      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">Typical needs</p>
                      <ul className="space-y-3">
                        {group.needs.map(need => (
                          <li key={need} className="text-sm leading-relaxed text-white/66">{need}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">Recommended capabilities</p>
                      <div className="flex flex-wrap gap-2">
                        {group.capabilities.map(capability => (
                          <span key={capability} className="border border-white/10 px-3 py-2 text-xs uppercase tracking-[0.14em] text-white/62">
                            {capability}
                          </span>
                        ))}
                      </div>
                      <Link to="/assessment" className="btn-primary mt-8">
                        Start Assessment →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
