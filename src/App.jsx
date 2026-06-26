import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useScrollReveal } from './hooks/useScrollReveal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import ContentEngine from './components/ContentEngine'
import OneToMany from './components/OneToMany'
import Process from './components/Process'
import Booking from './components/Booking'
import Signals from './components/Signals'
import Footer from './components/Footer'
import Products from './pages/Products'
import Pricing from './pages/Pricing'
import Assessment from './pages/Assessment'
import Dashboard from './pages/Dashboard'
import Company from './pages/Company'
import Careers from './pages/Careers'
import BlogListing from './pages/BlogListing'
import BlogPost from './pages/BlogPost'

function SiteBackground() {
  useEffect(() => {
    const handleMouseMove = event => {
      const x = Math.round((event.clientX / window.innerWidth) * 100)
      const y = Math.round((event.clientY / window.innerHeight) * 100)
      document.documentElement.style.setProperty('--mouse-x', `${x}%`)
      document.documentElement.style.setProperty('--mouse-y', `${y}%`)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return <div className="site-background" aria-hidden="true" />
}

function HomePage() {
  useScrollReveal()

  return (
    <>
      <Hero />
      <Ticker />
      <ContentEngine />
      <OneToMany />
      <Process />
      <Booking />
      <Signals />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteBackground />

      <div className="relative z-10 min-h-screen">
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<Products />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/company" element={<Company />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/blog" element={<BlogListing />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  )
}
