import { useEffect, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Portfolio from './components/Portfolio'
import Skills from './components/Skills'
import { navItems } from './data'
import './App.css'

export default function App() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    const visibleHeights = new Map()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleHeights.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRect.height : 0,
          )
        })

        let nextActive = null
        let maxHeight = 0
        visibleHeights.forEach((height, id) => {
          if (height > maxHeight) {
            maxHeight = height
            nextActive = id
          }
        })

        if (nextActive) {
          setActive(nextActive)
        }
      },
      {
        rootMargin: '-28% 0px -42% 0px',
        threshold: [0, 0.05, 0.1, 0.2, 0.35, 0.5, 0.75, 1],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="app-shell">
      <Navbar active={active} />
      <main className="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Portfolio />
        <Contact />
        <footer className="site-footer">
          <p>© {new Date().getFullYear()} Vikas Dubey · Senior React Native Engineer</p>
        </footer>
      </main>
    </div>
  )
}
