import { useState, useEffect } from 'react'
import { client, queries, urlFor } from '../lib/sanity'
import { Link } from 'react-router-dom'

const CATEGORIES = [
  { label: 'All', value: 'all' },
  { label: 'Content Strategy', value: 'content-strategy' },
  { label: 'Social Media Tips', value: 'social-media' },
  { label: 'Client Stories', value: 'client-stories' },
  { label: 'Behind the Scenes', value: 'behind-the-scenes' },
  { label: 'Marketing News', value: 'marketing-news' },
  { label: 'Industry Trends', value: 'industry-trends' },
]

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-KE', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

function readingTime(excerpt) {
  const words = excerpt?.split(' ').length || 0
  return Math.max(1, Math.ceil(words / 200))
}

function PostCard({ post, featured = false }) {
  const imageUrl = post.mainImage ? urlFor(post.mainImage).width(800).height(500).url() : null

  if (featured) {
    return (
      <Link to={`/blog/${post.slug.current}`} className="group block">
        <div className="grid grid-cols-1 lg:grid-cols-2 border border-[#1e1e1e] hover:border-[#00F2FF] transition-all duration-300">
          {/* Image */}
          <div className="relative overflow-hidden bg-[#111] aspect-video lg:aspect-auto" style={{ minHeight: '320px' }}>
            {imageUrl ? (
              <img src={imageUrl} alt={post.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
            ) : (
              <div className="w-full h-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #111 0%, #1a1a1a 100%)' }}>
                <span style={{ color: '#00F2FF', fontSize: '48px', opacity: 0.2 }}>✦</span>
              </div>
            )}
            <div className="absolute top-4 left-4">
              <span className="font-mono text-[9px] tracking-[3px] uppercase px-3 py-1.5" style={{ background: '#00F2FF', color: '#000' }}>
                Featured
              </span>
            </div>
          </div>
          {/* Content */}
          <div className="p-8 md:p-12 flex flex-col justify-center" style={{ background: '#0a0a0a' }}>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-[9px] tracking-[3px] uppercase" style={{ color: '#00F2FF' }}>
                {CATEGORIES.find(c => c.value === post.category)?.label || post.category}
              </span>
              <span style={{ color: '#333' }}>·</span>
              <span className="font-mono text-[9px] tracking-[2px] uppercase" style={{ color: '#444' }}>
                {formatDate(post.publishedAt)}
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-wide leading-tight mb-4 group-hover:text-[#00F2FF] transition-colors duration-300">
              {post.title}
            </h2>
            <p className="font-body text-sm leading-relaxed mb-6" style={{ color: '#666' }}>
              {post.excerpt}
            </p>
            <div className="flex items-center gap-4">
              <span className="font-mono text-[10px] tracking-[2px] uppercase" style={{ color: '#555' }}>
                {post.author}
              </span>
              <span style={{ color: '#333' }}>·</span>
              <span className="font-mono text-[10px] tracking-[2px] uppercase" style={{ color: '#555' }}>
                {readingTime(post.excerpt)} min read
              </span>
            </div>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link to={`/blog/${post.slug.current}`} className="group block border border-[#1e1e1e] hover:border-[#00F2FF] transition-all duration-300" style={{ background: '#0a0a0a' }}>
      {/* Image */}
      <div className="relative overflow-hidden aspect-video" style={{ background: '#111' }}>
        {imageUrl ? (
          <img src={imageUrl} alt={post.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #111 0%, #161616 100%)' }}>
            <span style={{ color: '#00F2FF', fontSize: '32px', opacity: 0.15 }}>✦</span>
          </div>
        )}
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,242,255,0), transparent)', transition: 'all 0.3s' }} />
      </div>
      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="font-mono text-[8px] tracking-[2px] uppercase border px-2 py-1" style={{ borderColor: '#1e1e1e', color: '#00F2FF' }}>
            {CATEGORIES.find(c => c.value === post.category)?.label || post.category}
          </span>
        </div>
        <h3 className="font-display text-2xl tracking-wide leading-tight mb-3 group-hover:text-[#00F2FF] transition-colors duration-300">
          {post.title}
        </h3>
        <p className="font-body text-xs leading-relaxed mb-4" style={{ color: '#666' }}>
          {post.excerpt?.substring(0, 120)}...
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-[#1a1a1a]">
          <span className="font-mono text-[9px] tracking-[1px] uppercase" style={{ color: '#444' }}>
            {formatDate(post.publishedAt)}
          </span>
          <span className="font-mono text-[9px] tracking-[1px] uppercase" style={{ color: '#00F2FF' }}>
            Read →
          </span>
        </div>
      </div>
    </Link>
  )
}

function EmptyState({ category }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-24 border border-dashed border-[#1e1e1e]">
      <div className="font-display text-6xl mb-4" style={{ color: '#1a1a1a' }}>✦</div>
      <p className="font-display text-2xl tracking-widest mb-2" style={{ color: '#333' }}>
        No posts yet
      </p>
      <p className="font-mono text-[10px] tracking-[2px] uppercase" style={{ color: '#444' }}>
        {category === 'all' ? 'Check back soon' : `No ${category} posts yet`}
      </p>
    </div>
  )
}

export default function BlogListing() {
  const [posts, setPosts] = useState([])
  const [featured, setFeatured] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    async function fetchPosts() {
      setLoading(true)
      try {
        const [allPosts, featuredPost] = await Promise.all([
          client.fetch(queries.allPosts),
          client.fetch(queries.featuredPost),
        ])
        setPosts(allPosts)
        setFeatured(featuredPost)
      } catch (err) {
        console.error('Failed to fetch posts:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchPosts()
  }, [])

  const filteredPosts = posts.filter(post => {
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory
    const haystack = `${post.title || ''} ${post.excerpt || ''} ${post.author || ''}`.toLowerCase()
    const matchesSearch = haystack.includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const gridPosts = featured
    ? filteredPosts.filter(p => p._id !== featured._id)
    : filteredPosts

  return (
    <div className="min-h-screen" style={{ background: '#080808', paddingTop: '64px' }}>
      {/* Hero header */}
      <div className="relative border-b border-[#1e1e1e] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: `linear-gradient(rgba(0,242,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,242,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
        <div className="section-container py-20 relative z-10">
          <p className="section-label">The Lens Blog</p>
          <h1 className="font-display text-6xl md:text-8xl tracking-widest leading-none mb-4">
            LENS<br /><span style={{ color: 'var(--pink)' }}>SIGNALS</span>
          </h1>
          <p className="font-body text-base max-w-lg" style={{ color: '#666' }}>
            Published thinking from an AI-native service company operating communication systems for modern organizations.
          </p>
        </div>
      </div>

      {/* Category filter */}
      <div className="border-b border-[#1e1e1e] overflow-x-auto">
        <div className="section-container flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-0 overflow-x-auto">
            {CATEGORIES.map(cat => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className="flex-shrink-0 font-mono text-[9px] tracking-[2px] uppercase px-5 py-4 border-r border-[#1e1e1e] transition-all duration-200"
                style={{
                  background: activeCategory === cat.value ? 'var(--pink)' : 'transparent',
                  color: activeCategory === cat.value ? '#fff' : '#555',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <input
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="Search articles"
            className="assessment-input max-w-sm"
          />
        </div>
      </div>

      <div className="section-container py-16">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32">
            <div className="w-px h-16 mb-8" style={{ background: 'linear-gradient(to bottom, transparent, #00F2FF, transparent)', animation: 'pulse 1.5s ease-in-out infinite' }} />
            <p className="font-mono text-[10px] tracking-[3px] uppercase" style={{ color: '#444' }}>Loading posts...</p>
          </div>
        ) : (
          <>
            {/* Featured post */}
            {featured && activeCategory === 'all' && (
              <div className="mb-8">
                <PostCard post={featured} featured />
              </div>
            )}

            {/* Grid */}
            {filteredPosts.length === 0 ? (
              <div className="grid grid-cols-1">
                <EmptyState category={activeCategory} />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: '#111' }}>
                {gridPosts.map(post => (
                  <PostCard key={post._id} post={post} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Write for us CTA */}
      <div className="section-container pb-20">
        <div className="border border-[#1e1e1e] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6" style={{ background: '#0a0a0a' }}>
          <div>
            <p className="font-display text-2xl md:text-3xl tracking-wider mb-1">
              Ready to assess your communication operation?
            </p>
            <p className="font-body text-sm" style={{ color: '#666' }}>
              Share the operating challenge and Lens will map the right capabilities.
            </p>
          </div>
          <Link to="/assessment" className="btn-primary whitespace-nowrap">
            Start Assessment →
          </Link>
        </div>
      </div>
    </div>
  )
}
