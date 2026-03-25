import { motion } from 'framer-motion'
import { Cloud, Layers, GitMerge, Zap } from 'lucide-react'
import Card from '../ui/Card'
import { useAnimation } from '../../hooks/useAnimation'
import { useLanguage } from '../../context/LanguageContext'

const ICONS = [Cloud, Layers, GitMerge, Zap]

export default function About() {
  const { fadeUp, staggerContainer, viewport } = useAnimation()
  const { t } = useLanguage()
  const container = staggerContainer(0.1)
  const cardAnim  = fadeUp

  return (
    <section id="about" className="section-padding">
      <div className="max-container">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.4 }}
          className="font-mono text-xs text-accent uppercase tracking-widest mb-4"
        >
          {t.about.label}
        </motion.p>

        <div className="grid lg:grid-cols-[auto_1fr_1fr] gap-10 lg:gap-14 items-start">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex justify-center lg:justify-start"
          >
            <div className="w-44 h-44 lg:w-52 lg:h-52 rounded-2xl overflow-hidden border border-border/60 shadow-lg shadow-black/20 flex-shrink-0">
              <img
                src="/photo.webp"
                alt="Caleb Ventura"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-6 leading-tight">
              {t.about.heading}{' '}
              <span className="text-gradient">{t.about.headingGradient}</span>
            </h2>

            <p className="text-text-secondary leading-relaxed mb-5">{t.about.p1}</p>
            <p className="text-text-secondary leading-relaxed mb-5">{t.about.p2}</p>

            <p className="text-text-secondary leading-relaxed">
              {t.about.p3Prefix}{' '}
              <span className="text-text-primary">{t.about.p3Sector1}</span>
              {t.about.p3Mid}
              <span className="text-text-primary">{t.about.p3Sector2}</span>
              {t.about.p3Suffix}
            </p>
          </motion.div>

          {/* Focus area cards */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="grid sm:grid-cols-2 gap-4"
          >
            {t.about.focus.map(({ title, desc }, i) => {
              const Icon = ICONS[i]
              return (
                <motion.div key={title} variants={cardAnim}>
                  <Card className="h-full flex flex-col gap-3">
                    <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-accent" />
                    </div>
                    <h3 className="font-semibold text-text-primary text-sm leading-snug">{title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{desc}</p>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
