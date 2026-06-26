import { Link } from 'react-router-dom'

const values = ['Operate the capability', 'Build for continuity', 'Prefer clarity over noise', 'Make AI useful in real work']
const timeline = [
  ['01', 'Lens begins with a simple belief: communication should be operated, not improvised.'],
  ['02', 'The company expands from content operations into websites, systems and automation.'],
  ['03', 'Lens becomes an AI Services company for organizations that need continuous communication capability.'],
]

export default function Company() {
  return (
    <main className="pt-24">
      <section className="section-pad">
        <div className="section-container max-w-5xl">
          <p className="section-label">Company</p>
          <h1 className="section-title">Lens exists to make organizational communication continuously operational.</h1>
          <p className="section-description mt-6 max-w-3xl">
            We do not sell software. We operate the systems, publishing rhythm, websites, integrations and AI services that keep modern organizations active, consistent and accessible.
          </p>
        </div>
      </section>

      <section className="section-pad border-y border-white/10">
        <div className="section-container grid gap-10 md:grid-cols-3">
          {['Mission', 'Story', 'Why Lens Exists'].map((title, index) => (
            <div key={title} className="border border-white/10 bg-white/[0.03] p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--pink)]">{title}</p>
              <p className="mt-5 text-sm leading-relaxed text-white/62">
                {index === 0 && 'Operate communication capabilities for organizations that need dependable public, customer and internal information flows.'}
                {index === 1 && 'Lens grew from content execution into the broader infrastructure required to publish, automate and distribute communication continuously.'}
                {index === 2 && 'Most organizations do not need another tool. They need the capability operated with maturity and clear ownership.'}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="section-container grid gap-12 lg:grid-cols-2">
          <div>
            <p className="section-label">Timeline</p>
            <div className="space-y-5">
              {timeline.map(([num, text]) => (
                <div key={num} className="border border-white/10 bg-white/[0.03] p-5">
                  <p className="font-mono text-[10px] text-white/35">{num}</p>
                  <p className="mt-3 text-white/66">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="section-label">Leadership & Values</p>
            <div className="border border-white/10 bg-white/[0.03] p-7">
              <h2 className="text-3xl font-semibold">Leadership</h2>
              <p className="mt-4 text-sm leading-relaxed text-white/58">
                Lens is led as an operations-first AI services company, with future team expansion across content, engineering, automation and client operations.
              </p>
              <div className="mt-8 grid gap-3">
                {values.map(value => (
                  <div key={value} className="border border-white/10 px-4 py-3 text-sm text-white/62">{value}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-white/10">
        <div className="section-container grid gap-6 md:grid-cols-3">
          <Link to="/careers" className="border border-white/10 bg-white/[0.04] p-7 transition hover:border-[var(--pink)]">
            <p className="section-label">Join Team</p>
            <h2 className="text-2xl font-semibold">Careers</h2>
            <p className="mt-4 text-sm text-white/56">Future hiring across operations, content, engineering and AI services.</p>
          </Link>
          <a href="mailto:lensautomation@gmail.com" className="border border-white/10 bg-white/[0.04] p-7 transition hover:border-[var(--pink)]">
            <p className="section-label">Contact</p>
            <h2 className="text-2xl font-semibold">Email</h2>
            <p className="mt-4 text-sm text-white/56">lensautomation@gmail.com</p>
          </a>
          <a href="https://wa.me/254795019206" className="border border-white/10 bg-white/[0.04] p-7 transition hover:border-[var(--pink)]">
            <p className="section-label">Contact</p>
            <h2 className="text-2xl font-semibold">WhatsApp</h2>
            <p className="mt-4 text-sm text-white/56">Operational inquiries and follow-up.</p>
          </a>
        </div>
      </section>
    </main>
  )
}
