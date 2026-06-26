export default function Booking() {
  return (
    <section id="pricing" className="section-pad border-y border-white/10">
      <div className="section-container">
        <div className="grid gap-8 lg:grid-cols-[0.48fr_0.52fr] lg:items-center">
          <div>
            <p className="section-label">Pricing</p>
            <h2 className="section-title reveal">Custom engagement.</h2>
          </div>
          <div className="reveal reveal-delay-1 border border-white/10 bg-white/[0.04] p-8">
            <p className="text-xl leading-relaxed text-white/76">
              Pricing depends on organization size, systems and scope.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-white/52">
              Lens does not expose project costs before assessment because the service is an operating responsibility, not a software package.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/pricing" className="btn-outline justify-center">View Pricing Model</Link>
              <Link to="/assessment" className="btn-primary justify-center">Start Assessment →</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
import { Link } from 'react-router-dom'
