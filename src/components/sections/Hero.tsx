import { motion } from 'framer-motion'
import { ArrowRight, Mail, Download, Cloud, Server, Layers } from 'lucide-react'
import GridBackground from '../ui/GridBackground'
import Button from '../ui/Button'
import { useAnimation } from '../../hooks/useAnimation'
import { useLanguage } from '../../context/LanguageContext'
import { usePortfolio } from '../../context/PortfolioContext'
import type { Lang } from '../../i18n/types'

function getCvPath(portfolioType: 'arch' | 'back', lang: Lang): string {
  if (portfolioType === 'arch') return `/cv-caleb-ventura-${lang}_arch.pdf`
  return `/cv_caleb-ventura_${lang}_bk.pdf`
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  const { staggerContainer, fadeUp } = useAnimation()
  const { lang, t } = useLanguage()
  const { portfolioType } = usePortfolio()
  const container = staggerContainer(0.1, 0.1)
  const item      = fadeUp

  const SPECIALTIES = [
    { icon: Cloud,  label: t.hero.badgeCloud   },
    { icon: Server, label: t.hero.badgeBackend  },
    { icon: Layers, label: t.hero.badgeMicro    },
  ]

  const METRICS = [
    { value: t.hero.metricYearsValue,     label: t.hero.metricYearsLabel,     unit: t.hero.metricYearsUnit },
    { value: t.hero.metricCloudValue,     label: t.hero.metricCloudLabel,     unit: null },
    { value: t.hero.metricPlatformsValue, label: t.hero.metricPlatformsLabel, unit: null },
    { value: t.hero.metricSpecialtyValue, label: t.hero.metricSpecialtyLabel, unit: null },
  ]

  const cvPath = getCvPath(portfolioType, lang)

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      <GridBackground />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, transparent 0%, #0A0F1E 75%)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-container w-full px-4 sm:px-6 lg:px-8 py-20">
        <motion.div variants={container} initial="hidden" animate="show" className="grid lg:grid-cols-[1fr_auto] gap-16 items-center">
        <div className="max-w-2xl">

          {/* Specialty badges */}
          <motion.div variants={item} className="flex flex-wrap gap-2 mb-8">
            {SPECIALTIES.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-mono font-medium"
              >
                <Icon size={12} />
                {label}
              </span>
            ))}
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-text-primary mb-4 leading-none"
          >
            Caleb<span className="text-accent">.</span>
            <br />Ventura
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={item}
            className="text-lg sm:text-xl font-mono text-text-secondary mb-6 tracking-wide"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* Value proposition */}
          <motion.p
            variants={item}
            className="text-text-secondary text-base sm:text-lg leading-relaxed mb-4 max-w-2xl"
          >
            {t.hero.value}
          </motion.p>

          {/* Support text */}
          <motion.p
            variants={item}
            className="text-text-secondary/70 text-sm leading-relaxed mb-10 max-w-xl"
          >
            {t.hero.support}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap gap-3 mb-16">
            <Button variant="primary" size="lg" onClick={() => scrollTo('projects')}>
              {t.hero.ctaProjects}
              <ArrowRight size={16} />
            </Button>
            <Button variant="secondary" size="lg" onClick={() => scrollTo('contact')}>
              <Mail size={16} />
              {t.hero.ctaContact}
            </Button>
            <Button as="a" href={cvPath} variant="ghost" size="lg">
              <Download size={16} />
              {t.hero.ctaCv}
            </Button>
          </motion.div>

          {/* Metrics */}
          <motion.div
            variants={item}
            className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden border border-border"
          >
            {METRICS.map(({ value, label, unit }) => (
              <div
                key={label}
                className="bg-bg-secondary px-5 py-4 text-center hover:bg-surface transition-colors"
              >
                <p className="text-xl sm:text-2xl font-bold text-text-primary font-mono">
                  {value}{unit ? <span className="text-sm text-accent ml-1">{unit}</span> : null}
                </p>
                <p className="text-xs text-text-secondary mt-0.5 leading-tight">{label}</p>
              </div>
            ))}
          </motion.div>

        </div>

          {/* Profile photo — desktop only */}
          <motion.div variants={item} className="hidden lg:flex justify-center items-center">
            <div className="relative">
              <div className="w-52 h-52 rounded-full overflow-hidden border-2 border-accent/40 ring-4 ring-accent/10 shadow-2xl shadow-accent/10">
                <img
                  src="/photo.webp"
                  alt="Caleb Ventura"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 rounded-full bg-accent/5 blur-2xl -z-10 scale-110" aria-hidden="true" />
            </div>
          </motion.div>

        </motion.div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #0A0F1E)' }}
        aria-hidden="true"
      />
    </section>
  )
}
