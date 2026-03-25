export interface PrincipleContent {
  title: string
  description: string
}

export interface Principle {
  id: string
  icon: string
  content: {
    es: PrincipleContent
    en: PrincipleContent
  }
}

export const principles: Principle[] = [
  {
    id: 'evolution',
    icon: 'RefreshCw',
    content: {
      es: {
        title:       'Diseñar para evolución, no solo para entrega',
        description: 'Un sistema bien diseñado es el que puede cambiar sin romperse. El diseño inicial debe dejar puertas abiertas sin sobrediseñar para necesidades hipotéticas.',
      },
      en: {
        title:       'Design for evolution, not just delivery',
        description: 'A well-designed system is one that can change without breaking. The initial design should leave doors open without over-engineering for hypothetical needs.',
      },
    },
  },
  {
    id: 'decoupling',
    icon: 'Unlink',
    content: {
      es: {
        title:       'Desacoplar donde aporta valor real',
        description: 'El desacoplamiento tiene un costo operacional. Solo se aplica donde el beneficio de independencia supera claramente la complejidad añadida.',
      },
      en: {
        title:       'Decouple where it adds real value',
        description: 'Decoupling has an operational cost. It only applies where the benefit of independence clearly outweighs the added complexity.',
      },
    },
  },
  {
    id: 'pragmatic-scale',
    icon: 'TrendingUp',
    content: {
      es: {
        title:       'Escalabilidad pragmática antes que sobreingeniería',
        description: 'Escalar lo que necesita escalar, cuando lo necesita. No construir para cargas hipotéticas que quizás nunca lleguen al sistema.',
      },
      en: {
        title:       'Pragmatic scalability over over-engineering',
        description: 'Scale what needs to scale, when it needs to. Do not build for hypothetical loads that may never reach the system.',
      },
    },
  },
  {
    id: 'observability',
    icon: 'Eye',
    content: {
      es: {
        title:       'Observabilidad desde el inicio',
        description: 'Un sistema sin visibilidad es un sistema que no puedes operar. Logs, métricas y trazas son parte del diseño, no un agregado al final.',
      },
      en: {
        title:       'Observability from the start',
        description: 'A system without visibility is a system you cannot operate. Logs, metrics, and traces are part of the design, not an afterthought.',
      },
    },
  },
  {
    id: 'security',
    icon: 'Shield',
    content: {
      es: {
        title:       'Seguridad y mantenibilidad como parte del diseño',
        description: 'No son capas que se añaden después. Seguridad por diseño, código legible y deuda técnica controlada son decisiones de arquitectura.',
      },
      en: {
        title:       'Security and maintainability as part of design',
        description: 'These are not layers added later. Security by design, readable code, and controlled technical debt are architectural decisions.',
      },
    },
  },
  {
    id: 'business-alignment',
    icon: 'Target',
    content: {
      es: {
        title:       'Alinear arquitectura con contexto de negocio',
        description: 'La mejor arquitectura técnica que ignora las restricciones de negocio es una arquitectura equivocada. El contexto de negocio siempre manda.',
      },
      en: {
        title:       'Align architecture with business context',
        description: 'The best technical architecture that ignores business constraints is the wrong architecture. Business context always takes precedence.',
      },
    },
  },
  {
    id: 'simplicity',
    icon: 'Minimize2',
    content: {
      es: {
        title:       'Preferir simplicidad operativa cuando sea posible',
        description: 'Un sistema simple que cumple sus objetivos supera a uno complejo que también los cumple. La complejidad tiene un costo operacional real y acumulado.',
      },
      en: {
        title:       'Prefer operational simplicity when possible',
        description: 'A simple system that meets its goals beats a complex one that also meets them. Complexity has a real and cumulative operational cost.',
      },
    },
  },
]
