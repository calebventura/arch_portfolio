import { motion } from 'framer-motion'
import { ArrowRight, Mail, Download, Cloud, Server, Layers } from 'lucide-react'
import GridBackground from '../ui/GridBackground'
import Button from '../ui/Button'
import { useAnimation } from '../../hooks/useAnimation'

const METRICS = [
  { value: '4+',          label: 'años de experiencia' },
  { value: 'AWS',         label: 'cloud principal' },
  { value: 'Enterprise',  label: 'plataformas' },
  { value: 'Microservices', label: 'especialidad' },
] as const

const SPECIALTIES = [
  { icon: Cloud,  label: 'Cloud Architecture' },
  { icon: Server, label: 'Backend Distribuido' },
  { icon: Layers, label: 'Microservicios' },
] as const

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  const { staggerContainer, fadeUp } = useAnimation()
  const container = staggerContainer(0.1, 0.1)
  const item      = fadeUp
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      {/* Animated background */}
      <GridBackground />

      {/* Radial gradient overlay — fades out canvas at edges */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 40%, transparent 0%, #0A0F1E 75%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-container w-full px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          {/* Specialty badges */}
          <motion.div variants={item} className="flex flex-wrap gap-2 mb-8">
            {SPECIALTIES.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-mono font-medium"
              >
                <Icon size={12} />
                {label}
              </span>
            ))}
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-text-primary mb-4 leading-none"
          >
            Caleb
            <span className="text-accent">.</span>
            <br />
            Ventura
          </motion.h1>

          {/* Title */}
          <motion.p
            variants={item}
            className="text-lg sm:text-xl font-mono text-text-secondary mb-6 tracking-wide"
          >
            Cloud Solutions Architect
            <span className="mx-2 text-border">|</span>
            Microservices Engineer
          </motion.p>

          {/* Value proposition */}
          <motion.p
            variants={item}
            className="text-text-secondary text-base sm:text-lg leading-relaxed mb-4 max-w-2xl"
          >
            Diseño arquitecturas cloud escalables sobre AWS, enfocadas en microservicios,
            sistemas distribuidos y soluciones backend de alto impacto.
          </motion.p>

          {/* Support text */}
          <motion.p
            variants={item}
            className="text-text-secondary/70 text-sm leading-relaxed mb-10 max-w-xl"
          >
            Con experiencia en integraciones asíncronas, contenedores y plataformas
            cloud-native para entornos empresariales.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap gap-3 mb-16">
            <Button
              variant="primary"
              size="lg"
              onClick={() => scrollTo('projects')}
            >
              Ver proyectos
              <ArrowRight size={16} />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => scrollTo('contact')}
            >
              <Mail size={16} />
              Contactarme
            </Button>
            <Button
              as="a"
              href="/cv-caleb-ventura.pdf"
              variant="ghost"
              size="lg"
            >
              <Download size={16} />
              Descargar CV
            </Button>
          </motion.div>

          {/* Metrics */}
          <motion.div
            variants={item}
            className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden border border-border"
          >
            {METRICS.map(({ value, label }) => (
              <div
                key={label}
                className="bg-bg-secondary px-5 py-4 text-center hover:bg-surface transition-colors"
              >
                <p className="text-xl sm:text-2xl font-bold text-text-primary font-mono">
                  {value}
                </p>
                <p className="text-xs text-text-secondary mt-0.5 leading-tight">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, #0A0F1E)',
        }}
        aria-hidden="true"
      />
    </section>
  )
}
