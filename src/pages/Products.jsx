import ContentEngine from '../components/ContentEngine'
import Process from '../components/Process'
import Ticker from '../components/Ticker'

export default function Products() {
  return (
    <main className="pt-24">
      <section className="section-pad">
        <div className="section-container max-w-5xl">
          <p className="section-label">Products</p>
          <h1 className="section-title">Capabilities as a service.</h1>
          <p className="section-description mt-5 max-w-3xl">
            Lens Automation provides AI services that continuously operate an organization&apos;s communications. The customer buys an outcome, not a tool.
          </p>
        </div>
      </section>
      <Ticker />
      <ContentEngine />
      <Process />
    </main>
  )
}
