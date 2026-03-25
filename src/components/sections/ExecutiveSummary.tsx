import { motion } from 'framer-motion'
import Badge from '../ui/Badge'

const HIGHLIGHTS = [
  'AWS', 'Microservices', 'Distributed Systems',
  'Node.js', 'TypeScript', 'Containers', 'Event-Driven', 'Serverless',
] as const

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}

const pill = {
  hidden: { opacity: 0, scale: 0.9 },
  show:   { opacity: 1, scale: 1, transition: { duration: 0.25, ease: 'easeOut' } },
}

export default function ExecutiveSummary() {
  return (
    <section id="summary" className="section-padding bg-bg-secondary border-y border-border">
      <div className="max-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' as const }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Label */}
          <p className="font-mono text-xs text-accent uppercase tracking-widest mb-6">
            En qué me especializo
          </p>

          {/* Main paragraph */}
          <p className="text-text-secondary text-lg sm:text-xl leading-relaxed mb-10">
            Ingeniero orientado al diseño de soluciones cloud y backend escalable,
            con experiencia construyendo arquitecturas de microservicios, integraciones
            distribuidas y plataformas sobre AWS. Combina criterio técnico, visión de
            arquitectura y enfoque pragmático para llevar{' '}
            <span className="text-text-primary font-medium">
              necesidades de negocio a sistemas mantenibles, seguros y evolutivos.
            </span>
          </p>

          {/* Technology pills */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' as const }}
            className="flex flex-wrap justify-center gap-2"
          >
            {HIGHLIGHTS.map((tech) => (
              <motion.div key={tech} variants={pill}>
                <Badge variant="outline">{tech}</Badge>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
