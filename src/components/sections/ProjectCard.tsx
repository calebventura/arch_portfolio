import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, AlertCircle, Lightbulb, CheckCircle2, Layers } from 'lucide-react'
import type { Project } from '../../data/projects'

const DOMAIN_STYLES: Record<string, string> = {
  accent:  'bg-accent/10 border-accent/30 text-accent',
  success: 'bg-accent-success/10 border-accent-success/30 text-accent-success',
  warning: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
  purple:  'bg-violet-500/10 border-violet-500/30 text-violet-400',
}

const FIELD_ICONS = {
  context:  { icon: AlertCircle,   label: 'Contexto',  color: 'text-text-secondary' },
  decision: { icon: Lightbulb,     label: 'Decisión',  color: 'text-accent' },
  result:   { icon: CheckCircle2,  label: 'Resultado', color: 'text-accent-success' },
} as const

interface ProjectCardProps {
  project: Project
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false)
  const domainStyle = DOMAIN_STYLES[project.domainColor] ?? DOMAIN_STYLES.accent

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' as const }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.08 }}
      className={`card-base flex flex-col gap-0 overflow-hidden transition-all duration-200 ${
        expanded ? 'border-accent/40 shadow-lg shadow-accent/5' : 'hover:border-border/80'
      }`}
    >
      {/* Header — always visible */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="flex items-start justify-between gap-4 text-left w-full group"
        aria-expanded={expanded}
      >
        <div className="flex flex-col gap-3 flex-1">
          {/* Domain badge */}
          <span
            className={`self-start inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-xs font-medium ${domainStyle}`}
          >
            <Layers size={11} />
            {project.domain}
          </span>

          {/* Title */}
          <h3 className="font-semibold text-text-primary text-base leading-snug group-hover:text-accent transition-colors">
            {project.title}
          </h3>

          {/* Challenge preview — visible when collapsed */}
          {!expanded && (
            <p className="text-text-secondary text-sm leading-relaxed line-clamp-2">
              {project.challenge}
            </p>
          )}
        </div>

        {/* Expand toggle */}
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex-shrink-0 mt-1 text-text-secondary group-hover:text-accent transition-colors"
        >
          <ChevronDown size={18} />
        </motion.div>
      </button>

      {/* Expanded content */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-5 pt-5 mt-5 border-t border-border">

              {/* Context / Challenge / Decision / Result */}
              {(
                [
                  { key: 'context',  text: project.context },
                  { key: 'decision', text: project.decision },
                  { key: 'result',   text: project.result },
                ] as const
              ).map(({ key, text }) => {
                const { icon: Icon, label, color } = FIELD_ICONS[key]
                return (
                  <div key={key} className="flex gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      <Icon size={16} className={color} />
                    </div>
                    <div>
                      <p className={`font-mono text-xs font-medium uppercase tracking-wide mb-1 ${color}`}>
                        {label}
                      </p>
                      <p className="text-text-secondary text-sm leading-relaxed">
                        {text}
                      </p>
                    </div>
                  </div>
                )
              })}

              {/* Stack */}
              <div className="flex gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  <Layers size={16} className="text-text-secondary" />
                </div>
                <div>
                  <p className="font-mono text-xs font-medium uppercase tracking-wide mb-2 text-text-secondary">
                    Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded font-mono text-xs text-text-secondary bg-bg-primary border border-border/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}
