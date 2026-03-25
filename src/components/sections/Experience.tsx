import { motion } from 'framer-motion'
import { experiences } from '../../data/experience'
import ExperienceCard from './ExperienceCard'
import SectionHeader from '../ui/SectionHeader'

const SECTORS = ['Seguros', 'Telecomunicaciones', 'Enterprise'] as const

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="max-container">
        <SectionHeader
          label="Experiencia profesional"
          title="Contexto real, no responsabilidades genéricas"
          description="Contribuciones de arquitectura, integración y diseño backend en proyectos enterprise."
        />

        <div className="grid lg:grid-cols-[1fr_280px] gap-12 lg:gap-16 items-start">
          {/* Timeline */}
          <div>
            {experiences.map((exp, i) => (
              <ExperienceCard
                key={exp.id}
                experience={exp}
                index={i}
                isLast={i === experiences.length - 1}
              />
            ))}
          </div>

          {/* Sidebar — sectors + context */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="flex flex-col gap-6 lg:sticky lg:top-24"
          >
            {/* Sectors */}
            <div className="card-base flex flex-col gap-4">
              <p className="font-mono text-xs text-accent uppercase tracking-widest">
                Sectores
              </p>
              <div className="flex flex-col gap-2">
                {SECTORS.map((s) => (
                  <div
                    key={s}
                    className="flex items-center gap-2 text-sm text-text-secondary"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    {s}
                  </div>
                ))}
              </div>
            </div>

            {/* Context note */}
            <div className="card-base flex flex-col gap-3 border-accent/20">
              <p className="font-mono text-xs text-accent uppercase tracking-widest">
                Enfoque
              </p>
              <p className="text-text-secondary text-sm leading-relaxed">
                Cada posición refleja contribuciones de arquitectura, integración y
                decisiones técnicas — no un listado de tareas operativas.
              </p>
            </div>

            {/* Total experience indicator */}
            <div className="card-base bg-accent/5 border-accent/20 flex flex-col gap-1 text-center">
              <p className="text-3xl font-bold font-mono text-accent">4+</p>
              <p className="text-xs text-text-secondary">años en cloud y microservicios</p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
