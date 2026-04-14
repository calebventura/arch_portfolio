import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import SectionHeader from '../ui/SectionHeader'
import { useLanguage } from '../../context/LanguageContext'
import { usePortfolio } from '../../context/PortfolioContext'

export default function Projects() {
  const { t } = useLanguage()
  const { projects } = usePortfolio()

  return (
    <section id="projects" className="section-padding">
      <div className="max-container">
        <SectionHeader
          label={t.projects.label}
          title={t.projects.heading}
          description={t.projects.desc}
        />

        <motion.blockquote
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="border-l-2 border-accent pl-5 mb-12 max-w-2xl"
        >
          <p className="text-text-secondary text-sm leading-relaxed italic">
            {t.projects.quote}
          </p>
        </motion.blockquote>

        <div className="grid lg:grid-cols-2 gap-4">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-10 text-center font-mono text-xs text-text-secondary"
        >
          {t.projects.hint}
        </motion.p>
      </div>
    </section>
  )
}
