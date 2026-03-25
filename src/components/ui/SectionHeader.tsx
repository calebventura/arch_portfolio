import { motion } from 'framer-motion'

interface SectionHeaderProps {
  label: string
  title: React.ReactNode
  description?: string
}

export default function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.4 }}
      className="mb-12"
    >
      <p className="font-mono text-xs text-accent uppercase tracking-widest mb-4">
        {label}
      </p>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-text-primary leading-tight">
          {title}
        </h2>
        {description && (
          <p className="text-text-secondary text-sm max-w-sm leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  )
}
