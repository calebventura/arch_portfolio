import { motion } from 'framer-motion'
import { projects } from '../../data/projects'
import ProjectCard from './ProjectCard'
import SectionHeader from '../ui/SectionHeader'

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="max-container">
        <SectionHeader
          label="Casos de arquitectura"
          title="Decisiones, no implementaciones"
          description="Más que implementar servicios, mi trabajo se centra en diseñar arquitecturas que respondan correctamente al contexto técnico y de negocio."
        />

        {/* Intro quote */}
        <motion.blockquote
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="border-l-2 border-accent pl-5 mb-12 max-w-2xl"
        >
          <p className="text-text-secondary text-sm leading-relaxed italic">
            Cada caso refleja una decisión arquitectónica real: un trade-off evaluado,
            una restricción respetada y un resultado medible. No listas de tareas.
          </p>
        </motion.blockquote>

        {/* Cards grid */}
        <div className="grid lg:grid-cols-2 gap-4">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-10 text-center font-mono text-xs text-text-secondary"
        >
          Expande cada caso para ver contexto, decisión arquitectónica y resultado.
        </motion.p>
      </div>
    </section>
  )
}
