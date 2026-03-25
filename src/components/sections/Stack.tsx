import { motion } from 'framer-motion'
import {
  Cloud, Code2, Network, Database,
  Box, GitBranch, ShieldCheck,
} from 'lucide-react'
import { stackCategories } from '../../data/stack'
import { useAnimation } from '../../hooks/useAnimation'

const ICON_MAP: Record<string, React.ElementType> = {
  Cloud, Code2, Network, Database, Box, GitBranch, ShieldCheck,
}

export default function Stack() {
  const { fadeUp, staggerContainer, cardHover, viewport } = useAnimation()
  const container = staggerContainer(0.07)
  const cardAnim  = fadeUp
  return (
    <section id="stack" className="section-padding bg-bg-secondary border-y border-border">
      <div className="max-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.4 }}
          className="mb-12"
        >
          <p className="font-mono text-xs text-accent uppercase tracking-widest mb-4">
            Stack y especialidades
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary leading-tight">
              Tecnologías por dominio
            </h2>
            <p className="text-text-secondary text-sm max-w-sm">
              Tecnologías y prácticas con las que diseño, integro y opero soluciones
              cloud modernas.
            </p>
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {stackCategories.map((cat) => {
            const Icon = ICON_MAP[cat.icon] ?? Cloud
            return (
              <motion.div
                key={cat.id}
                variants={cardAnim}
                whileHover={cardHover}
                className="card-base group flex flex-col gap-4 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-200"
              >
                {/* Category header */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/15 transition-colors">
                    <Icon size={16} className="text-accent" />
                  </div>
                  <h3 className="font-semibold text-text-primary text-sm">
                    {cat.label}
                  </h3>
                </div>

                {/* Tech items */}
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded font-mono text-xs text-text-secondary bg-bg-primary border border-border/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
