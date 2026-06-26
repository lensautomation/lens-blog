const footerLinks = {
  Navigation: [
    { label: 'Products', href: '/products' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
    { label: 'Assessment', href: '/assessment' },
    { label: 'Company', href: '/company' },
  ],
  Legal: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
  ],
  Social: [
    { label: 'GitHub', href: '#', icon: 'GH' },
    { label: 'LinkedIn', href: '#', icon: 'IN' },
    { label: 'YouTube', href: '#', icon: 'YT' },
    { label: 'Instagram', href: '#', icon: 'IG' },
    { label: 'X', href: '#', icon: 'X' },
    { label: 'RSS', href: '#', icon: 'RSS' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050507]/70">
      <div className="border-b border-white/10">
        <div className="section-container flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <div>
            <p className="font-body text-3xl font-semibold uppercase tracking-normal md:text-4xl">
              Ready to clarify the operating model?
            </p>
            <p className="mt-2 text-sm text-white/48">
              Start with the assessment. Lens will map the right capabilities from there.
            </p>
          </div>
          <a href="/assessment" className="btn-primary whitespace-nowrap">
            Start Assessment →
          </a>
        </div>
      </div>

      <div className="section-container py-16">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <div className="mb-5">
              <span className="font-body text-2xl font-semibold tracking-[0.22em] uppercase text-white">Lens Automation</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/52">
              Content operations, websites, AI services and communication systems managed for modern organizations.
            </p>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="mb-5 font-mono text-[10px] uppercase tracking-[0.24em] text-white/35">
                {heading}
              </h4>
              {heading === 'Social' ? (
                <div className="flex flex-wrap gap-2">
                  {links.map(link => (
                    <a
                      key={link.label}
                      href={link.href}
                      aria-label={link.label}
                      className="flex h-9 min-w-9 items-center justify-center border border-white/10 px-2 font-mono text-[10px] text-white/52 transition hover:border-[var(--pink)] hover:text-white"
                    >
                      {link.icon}
                    </a>
                  ))}
                </div>
              ) : (
                <ul className="flex flex-col gap-3">
                  {links.map(link => (
                    <li key={link.label}>
                      <a href={link.href} className="text-sm text-white/58 transition hover:text-white">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/30">
            Lens Automation Ltd. © 2026. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/30">
            <span className="text-[var(--pink)]">●</span> All systems operational
          </p>
        </div>
      </div>
    </footer>
  )
}
