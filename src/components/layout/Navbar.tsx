import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { useLanguage } from '../../context/LanguageContext'
import { usePortfolio } from '../../context/PortfolioContext'
import Button from '../ui/Button'
import { FlagES, FlagEN } from '../ui/FlagIcons'

const SECTION_IDS = ['hero', 'about', 'stack', 'projects', 'principles', 'experience', 'contact']

function LangToggle({ lang, onClick }: { lang: 'es' | 'en'; onClick: () => void }) {
  const next = lang === 'es' ? 'en' : 'es'
  return (
    <button
      onClick={onClick}
      aria-label={`Cambiar idioma a ${next.toUpperCase()}`}
      title={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
      className="group flex items-center gap-2 font-mono text-xs px-2.5 py-1.5 rounded-lg border border-border hover:border-accent/50 hover:bg-surface transition-all duration-200"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={lang}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.15 }}
          className="flex items-center gap-1.5"
        >
          {lang === 'es' ? <FlagES size={16} /> : <FlagEN size={16} />}
          <span className="text-text-primary">{lang.toUpperCase()}</span>
        </motion.span>
      </AnimatePresence>
      <span className="text-border group-hover:text-accent/50 transition-colors">↕</span>
    </button>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId                = useScrollSpy(SECTION_IDS)
  const { lang, t, toggleLang } = useLanguage()
  const { portfolioType }       = usePortfolio()

  const otherPath  = portfolioType === 'arch' ? '/back' : '/arch'
  const otherLabel = portfolioType === 'arch' ? 'Backend' : 'Arch'

  const NAV_LINKS = [
    { label: t.nav.about,      href: '#about' },
    { label: t.nav.stack,      href: '#stack' },
    { label: t.nav.projects,   href: '#projects' },
    { label: t.nav.principles, href: '#principles' },
    { label: t.nav.experience, href: '#experience' },
  ] as const

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNavClick = (href: string) => {
    setMenuOpen(false)
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-bg-primary/80 backdrop-blur-md border-b border-border shadow-xl shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-container flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          {/* Logo + portfolio switcher */}
          <div className="flex items-center gap-2">
            <a
              href="#hero"
              onClick={(e) => { e.preventDefault(); handleNavClick('#hero') }}
              className="font-semibold text-text-primary hover:text-accent transition-colors text-sm tracking-wide"
            >
              Caleb<span className="text-accent">.</span>
            </a>
            <a
              href={otherPath}
              title={`Ver portafolio ${otherLabel}`}
              className="font-mono text-xs px-1.5 py-0.5 rounded border border-border/60 text-text-secondary/50 hover:text-accent hover:border-accent/40 transition-all duration-200"
            >
              {otherLabel} →
            </a>
          </div>

          {/* Desktop nav */}
          <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ label, href }) => {
              const sectionId = href.replace('#', '')
              const isActive  = activeId === sectionId
              return (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(href) }}
                  className={`relative px-3 py-1.5 text-sm rounded-md transition-colors duration-200 ${
                    isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 bg-surface border border-border rounded-md"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </a>
              )
            })}
          </nav>

          {/* Desktop: lang toggle + CTA */}
          <div className="hidden md:flex items-center gap-3">
            <LangToggle lang={lang} onClick={toggleLang} />
            <Button
              as="a"
              href="#contact"
              variant="primary"
              size="sm"
              onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
            >
              {t.nav.contact}
            </Button>
          </div>

          {/* Mobile: lang toggle + hamburger — always visible */}
          <div className="md:hidden flex items-center gap-2">
            <LangToggle lang={lang} onClick={toggleLang} />
            <button
              className="p-2 text-text-secondary hover:text-text-primary transition-colors"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              key="panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-bg-secondary border-l border-border flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between h-16 px-6 border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-text-primary text-sm">
                    Caleb<span className="text-accent">.</span>
                  </span>
                  <a
                    href={otherPath}
                    onClick={() => setMenuOpen(false)}
                    className="font-mono text-xs px-1.5 py-0.5 rounded border border-border/60 text-text-secondary/50 hover:text-accent hover:border-accent/40 transition-all duration-200"
                  >
                    {otherLabel} →
                  </a>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 text-text-secondary hover:text-text-primary transition-colors"
                  aria-label="Cerrar menú"
                >
                  <X size={20} />
                </button>
              </div>

              <nav aria-label="Navegación móvil" className="flex flex-col gap-1 p-4 flex-1">
                {NAV_LINKS.map(({ label, href }) => {
                  const sectionId = href.replace('#', '')
                  const isActive  = activeId === sectionId
                  return (
                    <a
                      key={href}
                      href={href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(href) }}
                      className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-surface border border-border text-text-primary'
                          : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                      }`}
                    >
                      {label}
                    </a>
                  )
                })}
              </nav>

              <div className="p-6 border-t border-border">
                <Button
                  as="a"
                  href="#contact"
                  variant="primary"
                  size="md"
                  className="w-full justify-center"
                  onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
                >
                  {t.nav.contact}
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
