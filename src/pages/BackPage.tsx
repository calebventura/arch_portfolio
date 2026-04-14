import { LanguageProvider } from '../context/LanguageContext'
import { PortfolioProvider } from '../context/PortfolioContext'
import { translationsBack }  from '../i18n'
import { projects }          from '../data/back/projects'
import { experiences }       from '../data/back/experience'
import { stackCategories }   from '../data/back/stack'
import { principles }        from '../data/back/principles'
import Navbar                from '../components/layout/Navbar'
import Footer                from '../components/layout/Footer'
import ScrollProgressBar     from '../components/ui/ScrollProgressBar'
import BackToTop             from '../components/ui/BackToTop'
import Hero                  from '../components/sections/Hero'
import ExecutiveSummary      from '../components/sections/ExecutiveSummary'
import About                 from '../components/sections/About'
import Stack                 from '../components/sections/Stack'
import Projects              from '../components/sections/Projects'
import Principles            from '../components/sections/Principles'
import Experience            from '../components/sections/Experience'
import Impact                from '../components/sections/Impact'
import Contact               from '../components/sections/Contact'

export default function BackPage() {
  return (
    <LanguageProvider translationsMap={translationsBack}>
      <PortfolioProvider
        portfolioType="back"
        projects={projects}
        experiences={experiences}
        stackCategories={stackCategories}
        principles={principles}
      >
        <div className="min-h-screen bg-bg-primary text-text-primary">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
          >
            Saltar al contenido
          </a>
          <ScrollProgressBar />
          <Navbar />
          <main id="main-content">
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
      </PortfolioProvider>
    </LanguageProvider>
  )
}
