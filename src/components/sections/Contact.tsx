import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, Download, ArrowRight } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { usePortfolio } from '../../context/PortfolioContext'
import type { Lang } from '../../i18n/types'

function getCvPath(portfolioType: 'arch' | 'back', lang: Lang): string {
  if (portfolioType === 'arch') return `/cv-caleb-ventura-${lang}_arch.pdf`
  return `/cv_caleb-ventura_${lang}_bk.pdf`
}

const VARIANT_STYLES = {
  primary:   'bg-accent hover:bg-accent-hover text-white shadow-lg shadow-accent/20',
  secondary: 'border border-border hover:border-accent text-text-secondary hover:text-text-primary bg-transparent',
  ghost:     'text-text-secondary hover:text-text-primary bg-transparent hover:bg-surface',
}

export default function Contact() {
  const { lang, t } = useLanguage()
  const { portfolioType } = usePortfolio()

  const CONTACT_LINKS = [
    { labelKey: 'email'    as const, href: 'mailto:caleb.ventura.v@gmail.com',     icon: Mail,     variant: 'primary'   as const, external: false },
    { labelKey: 'linkedin' as const, href: 'https://www.linkedin.com/in/caleb-ventura', icon: Linkedin, variant: 'secondary' as const, external: true  },
    { labelKey: 'github'   as const, href: 'https://github.com/calebventura',      icon: Github,   variant: 'secondary' as const, external: true  },
    { labelKey: 'cv'       as const, href: getCvPath(portfolioType, lang),          icon: Download, variant: 'ghost'     as const, external: false },
  ]

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(59,130,246,0.06) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="max-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-2xl mx-auto text-center flex flex-col items-center gap-8"
        >
          <p className="font-mono text-xs text-accent uppercase tracking-widest">
            {t.contact.label}
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
            {t.contact.heading}{' '}
            <span className="text-gradient">{t.contact.headingGradient}</span>?
          </h2>

          <p className="text-text-secondary text-lg leading-relaxed max-w-xl">
            {t.contact.subtext}
          </p>

          <div className="w-16 h-px bg-border" />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="flex flex-wrap justify-center gap-3 w-full"
          >
            {CONTACT_LINKS.map(({ labelKey, href, icon: Icon, variant, external }) => (
              <a
                key={labelKey}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${VARIANT_STYLES[variant]}`}
              >
                <Icon size={16} />
                {t.contact[labelKey]}
                {external && <ArrowRight size={13} className="opacity-60" />}
              </a>
            ))}
          </motion.div>

          <p className="font-mono text-xs text-text-secondary">{t.contact.note}</p>
        </motion.div>
      </div>
    </section>
  )
}
