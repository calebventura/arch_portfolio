export interface Principle {
  id: string
  title: string
  description: string
  icon: string
}

export const principles: Principle[] = [
  {
    id: 'evolution',
    title: 'Diseñar para evolución, no solo para entrega',
    description:
      'Un sistema bien diseñado es el que puede cambiar sin romperse. El diseño inicial debe dejar puertas abiertas sin sobrediseñar para necesidades hipotéticas.',
    icon: 'RefreshCw',
  },
  {
    id: 'decoupling',
    title: 'Desacoplar donde aporta valor real',
    description:
      'El desacoplamiento tiene un costo operacional. Solo se aplica donde el beneficio de independencia supera claramente la complejidad añadida.',
    icon: 'Unlink',
  },
  {
    id: 'pragmatic-scale',
    title: 'Escalabilidad pragmática antes que sobreingeniería',
    description:
      'Escalar lo que necesita escalar, cuando lo necesita. No construir para cargas hipotéticas que quizás nunca lleguen al sistema.',
    icon: 'TrendingUp',
  },
  {
    id: 'observability',
    title: 'Observabilidad desde el inicio',
    description:
      'Un sistema sin visibilidad es un sistema que no puedes operar. Logs, métricas y trazas son parte del diseño, no un agregado al final.',
    icon: 'Eye',
  },
  {
    id: 'security',
    title: 'Seguridad y mantenibilidad como parte del diseño',
    description:
      'No son capas que se añaden después. Seguridad por diseño, código legible y deuda técnica controlada son decisiones de arquitectura.',
    icon: 'Shield',
  },
  {
    id: 'business-alignment',
    title: 'Alinear arquitectura con contexto de negocio',
    description:
      'La mejor arquitectura técnica que ignora las restricciones de negocio es una arquitectura equivocada. El contexto de negocio siempre manda.',
    icon: 'Target',
  },
  {
    id: 'simplicity',
    title: 'Preferir simplicidad operativa cuando sea posible',
    description:
      'Un sistema simple que cumple sus objetivos supera a uno complejo que también los cumple. La complejidad tiene un costo operacional real y acumulado.',
    icon: 'Minimize2',
  },
]
