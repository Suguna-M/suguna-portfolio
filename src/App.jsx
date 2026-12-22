import { Suspense, lazy } from 'react'
import { MotionConfig } from 'motion/react'
import { marquee } from './data/portfolio'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

const RoamingMascot = lazy(() => import('./components/RoamingMascot'))

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <Suspense fallback={null}>
        <RoamingMascot />
      </Suspense>
      <main id="main">
        <Hero />
        <Marquee items={marquee} />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
