import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollProgressBar from './components/ui/ScrollProgressBar'
import BackToTop from './components/ui/BackToTop'
import Hero from './components/sections/Hero'
import ExecutiveSummary from './components/sections/ExecutiveSummary'
import About from './components/sections/About'
import Stack from './components/sections/Stack'
import Projects from './components/sections/Projects'
import Principles from './components/sections/Principles'
import Experience from './components/sections/Experience'
import Impact from './components/sections/Impact'
import Contact from './components/sections/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <ScrollProgressBar />
      <Navbar />
      <main>
        <Hero />
        <ExecutiveSummary />
        <About />
        <Stack />
        <Projects />
        <Principles />
        <Experience />
        <Impact />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
