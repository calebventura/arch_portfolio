import { motion } from 'framer-motion'
import { Building2, Calendar, CheckCircle2, ExternalLink } from 'lucide-react'
import type { Experience } from '../../data/experience'

const SECTOR_STYLES: Record<string, string> = {
  Seguros:           'bg-blue-500/10 border-blue-500/30 text-blue-400',
  Telecomunicaciones:'bg-violet-500/10 border-violet-500/30 text-violet-400',
  Enterprise:        'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
}

interface ExperienceCardProps {
  experience: Experience
  index: number
  isLast: boolean
}

export default function ExperienceCard({ experience, index, isLast }: ExperienceCardProps) {
  const sectorStyle = SECTOR_STYLES[experience.sector] ?? SECTOR_STYLES.Enterprise

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.1 }}
      className="relative flex gap-6 sm:gap-8"
    >
      {/* Timeline spine */}
      <div className="flex flex-col items-center flex-shrink-0">
        {/* Dot */}
        <div className="w-3 h-3 rounded-full bg-accent border-2 border-bg-primary ring-2 ring-accent/30 mt-1.5 z-10" />
        {/* Vertical line */}
        {!isLast && (
          <div className="w-px flex-1 bg-gradient-to-b from-accent/40 to-border mt-2" />
        )}
      </div>

      {/* Content */}
      <div className={`flex flex-col gap-5 ${isLast ? 'pb-0' : 'pb-12'} flex-1`}>
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="flex flex-col gap-2">
            {/* Role */}
            <h3 className="font-semibold text-text-primary text-base leading-snug">
              {experience.role}
            </h3>

            {/* Company + client */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="flex items-center gap-1.5 text-text-secondary text-sm">
                <Building2 size={13} />
                {experience.company}
              </span>
              {experience.client && (
                <>
                  <span className="text-border text-xs">→</span>
                  <span className="flex items-center gap-1 text-accent text-sm font-medium">
                    <ExternalLink size={11} />
                    Cliente: {experience.client}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Period + sector */}
          <div className="flex flex-col items-start sm:items-end gap-2 flex-shrink-0">
            <span className="flex items-center gap-1.5 font-mono text-xs text-text-secondary">
              <Calendar size={12} />
              {experience.period}
            </span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full border font-mono text-xs font-medium ${sectorStyle}`}>
              {experience.sector}
            </span>
          </div>
        </div>

        {/* Bullets */}
        <ul className="flex flex-col gap-2.5">
          {experience.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 text-sm text-text-secondary leading-relaxed">
              <CheckCircle2
                size={15}
                className="text-accent/60 flex-shrink-0 mt-0.5"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {experience.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded font-mono text-xs text-text-secondary bg-bg-primary border border-border/60"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
