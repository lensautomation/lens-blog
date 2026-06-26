export default function Careers() {
  return (
    <main className="pt-24">
      <section className="section-pad">
        <div className="section-container grid gap-12 lg:grid-cols-[0.42fr_0.58fr]">
          <div>
            <p className="section-label">Careers</p>
            <h1 className="section-title">Build AI services for real operations.</h1>
            <p className="section-description mt-5">
              There are no open positions right now, but Lens is building a permanent team across content, engineering, automation and client operations.
            </p>
          </div>
          <form className="glass-panel grid gap-4 p-6 md:p-8">
            <h2 className="text-2xl font-semibold">General application</h2>
            <input className="assessment-input" placeholder="Name" />
            <input className="assessment-input" placeholder="Email" />
            <input className="assessment-input" placeholder="Area of interest" />
            <input className="assessment-input" placeholder="Portfolio URL" />
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.18em] text-white/45">
              Upload CV
              <input className="assessment-input" type="file" />
            </label>
            <textarea className="assessment-input min-h-36 resize-none" placeholder="Tell us how you want to contribute." />
            <button type="button" className="btn-primary justify-center">Submit Interest</button>
          </form>
        </div>
      </section>
    </main>
  )
}
