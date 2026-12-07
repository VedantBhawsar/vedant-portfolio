import { MotionConfig } from 'motion/react'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { About, Education, Experience, Focus, Toolkit, Writing } from './components/Sections'
import { Work } from './components/Work'
import { SmoothScroll } from './lib/smooth'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div className="grain">
          <Nav />
          <main>
            <Hero />
            <About />
            <Work />
            <Experience />
            <Focus />
            <Toolkit />
            <Education />
            <Writing />
            <Contact />
          </main>
        </div>
      </SmoothScroll>
    </MotionConfig>
  )
}
