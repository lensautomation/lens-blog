import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { client, queries, urlFor } from '../lib/sanity'

export default function Signals() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchSignals() {
      try {
        const data = await client.fetch(queries.homepageSignals)
        setPosts(data || [])
      } catch (err) {
        console.error('Failed to fetch homepage signals:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchSignals()
  }, [])

  return (
    <section id="signals" className="section-pad">
      <div className="section-container">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="section-label">Signals</p>
            <h2 className="section-title reveal">Publishing consistently.</h2>
          </div>
          <Link to="/blog" className="btn-outline w-fit">
            View All Signals →
          </Link>
        </div>

        {loading ? (
          <div className="border border-white/10 p-10 text-sm uppercase tracking-[0.18em] text-white/40">
            Loading signals...
          </div>
        ) : (
          <div className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
            {posts.map(post => {
              const imageUrl = post.mainImage ? urlFor(post.mainImage).width(720).height(480).url() : null

              return (
                <Link
                  key={post._id}
                  to="/blog"
                  className="group block bg-[#08080e]/78"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-white/5">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={post.title}
                        className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                      />
                    ) : (
                      <div className="h-full w-full bg-white/[0.04]" />
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="min-h-20 font-body text-xl font-semibold leading-tight tracking-normal text-white transition group-hover:text-[var(--pink)]">
                      {post.title}
                    </h3>
                    <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                      Read →
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
