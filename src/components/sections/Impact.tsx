import { motion } from 'framer-motion'
import { Cloud, Layers, Building2, ShieldCheck } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import { useAnimation } from '../../hooks/useAnimation'

const METRICS = [
  {
    value: '4+',
    unit:  'años',
    label: 'diseñando en AWS y cloud-native',
    icon:  Cloud,
  },
  {
    value: '2',
    unit:  'sectores',
    label: 'enterprise: seguros y telecomunicaciones',
    icon:  Building2,
  },
  {
    value: '7',
    unit:  'dominios',
    label: 'de stack cloud cubiertos',
    icon:  Layers,
  },
  {
    value: '4',
    unit:  'casos',
    label: 'de arquitectura en producción',
    icon:  ShieldCheck,
  },
] as const

const AFFIRMATIONS = [
  'Sistemas distribuidos en producción con alta disponibilidad.',
  'Integraciones asíncronas y procesamiento desacoplado a escala.',
  'Arquitectura cloud-native alineada al Well-Architected Framework.',
  'Plataformas empresariales con compliance y estabilidad no negociables.',
] as const

export default function Impact() {
  const { fadeUp, staggerContainer, cardHover, viewport } = useAnimation()
  const container = staggerContainer(0.1)
  const cardAnim  = fadeUp
  return (
    <section id="impact" className="section-padding bg-bg-secondary border-t border-border">
      <div className="max-container">
        <SectionHeader
          label="Validación profesional"
          title={<>Experiencia que <span className="text-gradient">habla sola</span></>}
          description="Sin barras de porcentaje ni certificaciones genéricas. Contexto real de trabajo."
        />

        {/* Metrics grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {METRICS.map(({ value, unit, label, icon: Icon }) => (
            <motion.div
              key={label}
              variants={cardAnim}
              whileHover={cardHover}
              className="card-base flex flex-col gap-4 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-200 group"
            >
              <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent/15 transition-colors">
                <Icon size={18} className="text-accent" />
              </div>
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-bold font-mono text-text-primary">
                    {value}
                  </span>
                  <span className="text-sm font-mono text-accent">{unit}</span>
                </div>
                <p className="text-text-secondary text-xs leading-relaxed mt-1">
                  {label}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Affirmations */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4 }}
          className="grid sm:grid-cols-2 gap-3"
        >
          {AFFIRMATIONS.map((text, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.07 }}
              className="flex items-start gap-3 px-5 py-4 rounded-xl bg-bg-primary border border-border"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-2" />
              <p className="text-text-secondary text-sm leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
