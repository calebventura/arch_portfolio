import { motion } from 'framer-motion'
import { Cloud, Layers, GitMerge, Zap } from 'lucide-react'
import Card from '../ui/Card'
import { useAnimation } from '../../hooks/useAnimation'

const FOCUS_AREAS = [
  {
    icon:  Cloud,
    title: 'Arquitectura cloud-native',
    desc:  'Plataformas escalables sobre AWS diseñadas con criterio, no por template. Cada servicio gestionado elegido por razón técnica.',
  },
  {
    icon:  Layers,
    title: 'Diseño de microservicios',
    desc:  'Servicios con responsabilidad clara, contratos bien definidos y capacidad de evolucionar de forma independiente.',
  },
  {
    icon:  GitMerge,
    title: 'Integración entre servicios',
    desc:  'Comunicación asíncrona, APIs robustas y patrones de integración que mantienen los dominios desacoplados.',
  },
  {
    icon:  Zap,
    title: 'Enfoque pragmático',
    desc:  'Complejidad justa para el problema real. Sin sobreingeniería ni arquitecturas que el equipo no puede operar.',
  },
] as const

export default function About() {
  const { fadeUp, staggerContainer, viewport } = useAnimation()
  const container = staggerContainer(0.1)
  const cardAnim  = fadeUp
  return (
    <section id="about" className="section-padding">
      <div className="max-container">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.4 }}
          className="font-mono text-xs text-accent uppercase tracking-widest mb-4"
        >
          Sobre mí
        </motion.p>

        {/* Two-column layout: paragraph + cards */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — paragraph */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-6 leading-tight">
              Arquitectura como{' '}
              <span className="text-gradient">herramienta de negocio</span>
            </h2>

            <p className="text-text-secondary leading-relaxed mb-5">
              Trabajo en la intersección entre arquitectura cloud, backend y sistemas
              distribuidos. Mi foco está en diseñar soluciones que escalen
              correctamente, se mantengan con el tiempo y resuelvan problemas reales
              de negocio sin caer en sobreingeniería.
            </p>

            <p className="text-text-secondary leading-relaxed mb-5">
              Cada decisión arquitectónica parte de una pregunta concreta: ¿qué
              necesita el sistema hoy y cómo puede evolucionar mañana? La respuesta
              siempre considera restricciones reales — equipos, presupuesto, tiempo y
              carga operacional.
            </p>

            <p className="text-text-secondary leading-relaxed">
              Con experiencia en sectores de{' '}
              <span className="text-text-primary">seguros</span> y{' '}
              <span className="text-text-primary">telecomunicaciones</span>, donde la
              disponibilidad, el compliance y la estabilidad no son opcionales.
            </p>
          </motion.div>

          {/* Right — focus area cards */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="grid sm:grid-cols-2 gap-4"
          >
            {FOCUS_AREAS.map(({ icon: Icon, title, desc }) => (
              <motion.div key={title} variants={cardAnim}>
                <Card className="h-full flex flex-col gap-3">
                  <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-accent" />
                  </div>
                  <h3 className="font-semibold text-text-primary text-sm leading-snug">
                    {title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {desc}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
