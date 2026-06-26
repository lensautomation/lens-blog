import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { PortableText } from '@portabletext/react'
import { client, queries, urlFor } from '../lib/sanity'

const CATEGORIES = {
  'content-strategy': 'Content Strategy',
  'social-media': 'Social Media Tips',
  'client-stories': 'Client Stories',
  'behind-the-scenes': 'Behind the Scenes',
  'marketing-news': 'Marketing News',
  'industry-trends': 'Industry Trends',
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-KE', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

const portableComponents = {
  block: {
    normal: ({ children }) => (
      <p className="font-body text-base leading-relaxed mb-6" style={{ color: '#aaa' }}>{children}</p>
    ),
    h1: ({ children }) => (
      <h1 className="font-display text-5xl tracking-wide mb-6 mt-10" style={{ color: '#f0f0f0' }}>{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="font-display text-4xl tracking-wide mb-5 mt-10" style={{ color: '#f0f0f0' }}>{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-display text-3xl tracking-wide mb-4 mt-8" style={{ color: '#f0f0f0' }}>{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 pl-6 py-2 my-8 italic" style={{ borderColor: '#00F2FF', color: '#888' }}>
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => <strong style={{ color: '#f0f0f0', fontWeight: 700 }}>{children}</strong>,
    em: ({ children }) => <em style={{ color: '#00F2FF' }}>{children}</em>,
    link: ({ value, children }) => (
      <a href={value?.href} target="_blank" rel="noopener noreferrer" style={{ color: '#00F2FF', textDecoration: 'underline' }}>
        {children}
      </a>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-6 space-y-2 ml-4">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="mb-6 space-y-2 ml-4 list-decimal">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex items-start gap-3 font-body text-base" style={{ color: '#aaa' }}>
        <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#00F2FF' }} />
        {children}
      </li>
    ),
    number: ({ children }) => (
      <li className="font-body text-base" style={{ color: '#aaa' }}>{children}</li>
    ),
  },
  types: {
    image: ({ value }) => {
      const url = urlFor(value).width(1200).url()
      return (
        <figure className="my-10">
          <img src={url} alt={value.alt || ''} className="w-full border border-[#1e1e1e]" />
          {value.caption && (
            <figcaption className="font-mono text-[10px] tracking-[2px] uppercase mt-3 text-center" style={{ color: '#444' }}>
              {value.caption}
            </figcaption>
          )}
        </figure>
      )
    },
  },
}

function RelatedCard({ post }) {
  return (
    <Link to={`/blog/${post.slug.current}`} className="group block border border-[#1e1e1e] hover:border-[#00F2FF] transition-all duration-300 p-6" style={{ background: '#0a0a0a' }}>
      <span className="font-mono text-[8px] tracking-[2px] uppercase" style={{ color: '#00F2FF' }}>
        {CATEGORIES[post.category] || post.category}
      </span>
      <h4 className="font-display text-xl tracking-wide mt-2 mb-3 group-hover:text-[#00F2FF] transition-colors duration-300 leading-tight">
        {post.title}
      </h4>
      <p className="font-body text-xs leading-relaxed" style={{ color: '#555' }}>
        {post.excerpt?.substring(0, 100)}...
      </p>
    </Link>
  )
}

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPost() {
      setLoading(true)
      try {
        const data = await client.fetch(queries.singlePost, { slug })
        setPost(data)
        if (data?.category) {
          const rel = await client.fetch(queries.relatedPosts, {
            category: data.category,
            currentSlug: slug,
          })
          setRelated(rel)
        }
      } catch (err) {
        console.error('Failed to fetch post:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchPost()
    window.scrollTo(0, 0)
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#080808' }}>
        <p className="font-mono text-[10px] tracking-[3px] uppercase" style={{ color: '#444' }}>Loading...</p>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center" style={{ background: '#080808' }}>
        <p className="font-display text-4xl tracking-widest mb-4">Post not found</p>
        <Link to="/blog" className="btn-outline">← Back to Blog</Link>
      </div>
    )
  }

  const imageUrl = post.mainImage ? urlFor(post.mainImage).width(1400).height(600).url() : null

  return (
    <div className="min-h-screen" style={{ background: '#080808', paddingTop: '64px' }}>
      {/* Back nav */}
      <div className="border-b border-[#1e1e1e]">
        <div className="section-container py-4 flex items-center gap-4">
          <Link to="/blog" className="font-mono text-[9px] tracking-[2px] uppercase transition-colors duration-200 hover:text-[#00F2FF]" style={{ color: '#444' }}>
            ← Blog
          </Link>
          <span style={{ color: '#222' }}>/</span>
          <span className="font-mono text-[9px] tracking-[2px] uppercase" style={{ color: '#00F2FF' }}>
            {CATEGORIES[post.category] || post.category}
          </span>
        </div>
      </div>

      {/* Hero image */}
      {imageUrl && (
        <div className="relative overflow-hidden border-b border-[#1e1e1e]" style={{ height: '50vh', maxHeight: '500px' }}>
          <img src={imageUrl} alt={post.title} className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 40%, #080808 100%)' }} />
        </div>
      )}

      {/* Article */}
      <div className="section-container py-16">
        <div className="max-w-3xl mx-auto">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="font-mono text-[9px] tracking-[3px] uppercase border px-3 py-1.5" style={{ borderColor: '#00F2FF', color: '#00F2FF' }}>
              {CATEGORIES[post.category] || post.category}
            </span>
            <span className="font-mono text-[9px] tracking-[2px] uppercase" style={{ color: '#444' }}>
              {formatDate(post.publishedAt)}
            </span>
            <span className="font-mono text-[9px] tracking-[2px] uppercase" style={{ color: '#444' }}>
              By {post.author}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display leading-none tracking-wide mb-8" style={{ fontSize: 'clamp(36px, 6vw, 72px)', color: '#f0f0f0' }}>
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="font-body text-lg leading-relaxed mb-12 pb-12 border-b border-[#1e1e1e]" style={{ color: '#666' }}>
            {post.excerpt}
          </p>

          {/* Body */}
          <div className="prose-lens">
            {post.body && <PortableText value={post.body} components={portableComponents} />}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 pt-12 border-t border-[#1e1e1e]">
            <div className="border border-[#1e1e1e] p-8" style={{ background: '#0a0a0a' }}>
              <p className="font-mono text-[9px] tracking-[3px] uppercase mb-3" style={{ color: 'var(--pink)' }}>
                Assessment
              </p>
              <p className="font-display text-3xl tracking-wide mb-4">
                Map your communication operation
              </p>
              <Link to="/assessment" className="btn-primary">
                Start Assessment →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Related posts */}
      {related.length > 0 && (
        <div className="border-t border-[#1e1e1e]">
          <div className="section-container py-16">
            <p className="section-label mb-8">Related Posts</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: '#111' }}>
              {related.map(r => <RelatedCard key={r._id} post={r} />)}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
