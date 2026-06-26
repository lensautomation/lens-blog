import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
)

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  const delay = (ms) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(24px)',
    transition: `opacity 0.9s ease ${ms}ms, transform 0.9s ease ${ms}ms`,
  })

  const fadeDelay = (ms) => ({
    opacity: visible ? 1 : 0,
    transition: `opacity 0.9s ease ${ms}ms`,
  })

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden text-center"
      style={{ paddingTop: '96px', paddingBottom: '80px' }}
    >
      <div className="section-container relative z-10 flex flex-col items-center">
        <div
          className="flex items-center gap-3 mb-10"
          style={fadeDelay(200)}
        >
          <span className="block w-8 h-px" style={{ background: 'var(--pink)' }} />
          <span className="font-mono text-[10px] tracking-[4px] uppercase" style={{ color: 'rgba(255,255,255,0.62)' }}>
            AI-native service company
          </span>
          <span className="block w-8 h-px" style={{ background: 'var(--pink)' }} />
        </div>

        <h1
          className="max-w-6xl font-body font-semibold uppercase leading-[0.92] tracking-normal"
          style={{
            fontSize: 'clamp(48px, 8vw, 118px)',
            ...delay(300),
          }}
        >
          Build a better communication operation
        </h1>

        <p
          className="max-w-3xl font-body text-lg leading-relaxed md:text-xl"
          style={{ color: 'rgba(255,255,255,0.72)', marginTop: '32px', ...delay(550) }}
        >
          Lens becomes your organization&apos;s communication team.
          We manage content operations, websites, AI services, integrations and communication systems so your organization stays active, consistent and accessible.
        </p>

        <div
          className="flex flex-col items-center gap-4 sm:flex-row"
          style={{ marginTop: '40px', ...delay(800) }}
        >
          <Link to="/assessment" className="btn-primary">
            Start Assessment
            <ArrowIcon />
          </Link>
          <Link to="/products" className="btn-outline">
            Explore Capabilities
          </Link>
        </div>

        <div
          className="grid w-full max-w-4xl grid-cols-1 gap-px border border-white/10 sm:grid-cols-3"
          style={{ marginTop: '72px', background: 'rgba(255,255,255,0.06)', ...fadeDelay(1100) }}
        >
          {[
            ['Managed service', 'No platform subscription'],
            ['Operational capabilities', 'Run by Lens, embedded with you'],
            ['Modern organizations', 'SMEs, corporates, NGOs and governments'],
          ].map(([title, text]) => (
            <div key={title} className="bg-[#08080e]/70 p-5 text-left">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: 'var(--pink)' }}>
                {title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/58">{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={fadeDelay(1800)}
      >
        <span className="font-mono text-[9px] tracking-[3px] uppercase" style={{ color: '#444' }}>Scroll</span>
        <div
          className="w-px h-8"
          style={{
            background: 'linear-gradient(to bottom, #444, transparent)',
          }}
        />
      </div>
    </section>
  )
}
