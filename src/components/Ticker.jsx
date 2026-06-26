const items = [
  'Content Operations',
  '/',
  'Website Operations',
  '/',
  'Content Infrastructure',
  '/',
  'AI as a Service',
  '/',
  'Integrations',
  '/',
  'Communication Systems',
  '/',
  'Managed Service',
  '/',
  'Operational Maturity',
  '/',
]

const doubled = [...items, ...items]

export default function Ticker() {
  return (
    <div
      className="relative overflow-hidden py-3 border-y"
      style={{
        borderColor: 'rgba(255,255,255,0.1)',
        background: 'rgba(255,255,255,0.03)',
      }}
    >
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-mono text-[10px] tracking-[3px] uppercase px-6"
            style={{ color: item === '/' ? 'var(--pink)' : 'rgba(255,255,255,0.42)' }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
