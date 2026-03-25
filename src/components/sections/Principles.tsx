import { motion } from 'framer-motion'
import {
  RefreshCw, Unlink, TrendingUp,
  Eye, Shield, Target, Minimize2,
} from 'lucide-react'
import { principles } from '../../data/principles'
import SectionHeader from '../ui/SectionHeader'
import { useAnimation } from '../../hooks/useAnimation'

const ICON_MAP: Record<string, React.ElementType> = {
  RefreshCw, Unlink, TrendingUp, Eye, Shield, Target, Minimize2,
}

export default function Principles() {
  const { fadeUp, staggerContainer, cardHover, viewport } = useAnimation()
  const container = staggerContainer(0.08)
  const cardAnim  = fadeUp
  return (
    <section id="principles" className="section-padding bg-bg-secondary border-y border-border">
      <div className="max-container">
        <SectionHeader
          label="Principios arquitectónicos"
          title={
            <>
              Cómo pienso antes{' '}
              <span className="text-gradient">de diseñar</span>
            </>
          }
          description="Mi enfoque parte de principios prácticos: construir sistemas que resuelvan hoy, pero que también puedan evolucionar mañana."
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {principles.map((p, i) => {
            const Icon = ICON_MAP[p.icon] ?? Shield
            // Last card spans 2 cols on xl to fill the row evenly (7 items)
            const isLast = i === principles.length - 1

            return (
              <motion.div
                key={p.id}
                variants={cardAnim}
                whileHover={cardHover}
                className={`card-base flex flex-col gap-4 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-200 group ${
                  isLast ? 'sm:col-span-2 lg:col-span-1 xl:col-span-2' : ''
                }`}
              >
                {/* Icon + number */}
                <div className="flex items-start justify-between">
                  <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent/15 transition-colors">
                    <Icon size={18} className="text-accent" />
                  </div>
                  <span className="font-mono text-xs text-border group-hover:text-accent/40 transition-colors select-none">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-semibold text-text-primary text-sm leading-snug">
                  {p.title}
                </h3>

                {/* Description */}
                <p className="text-text-secondary text-sm leading-relaxed mt-auto">
                  {p.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
