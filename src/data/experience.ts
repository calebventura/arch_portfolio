export type SectorKey = 'insurance' | 'telco' | 'enterprise'

export interface ExperienceContent {
  bullets: string[]
}

export interface Experience {
  id: string
  company: string
  role: string
  client?: string
  sectorKey: SectorKey
  period: string
  tags: string[]
  content: {
    es: ExperienceContent
    en: ExperienceContent
  }
}

export const experiences: Experience[] = [
  {
    id: 'softtek',
    company: 'Softtek',
    role: 'Cloud Solutions Architect / Backend Engineer',
    client: 'RIMAC Seguros',
    sectorKey: 'insurance',
    period: '2022 – 2024',
    tags: ['AWS', 'Node.js', 'TypeScript', 'ECS', 'Microservices'],
    content: {
      es: {
        bullets: [
          'Diseño de arquitecturas de microservicios sobre AWS para plataforma de seguros enterprise con alta disponibilidad.',
          'Desarrollo de APIs y servicios backend en Node.js y TypeScript bajo estándares de compliance del sector.',
          'Integración asíncrona entre servicios usando SQS, SNS y EventBridge para procesamiento desacoplado.',
          'Despliegue de contenedores en ECS/Fargate con pipelines CI/CD automatizados en GitHub Actions.',
          'Modelado de datos relacionales y NoSQL (RDS + DynamoDB) según patrones de acceso y volumen.',
        ],
      },
      en: {
        bullets: [
          'Designed microservices architectures on AWS for a high-availability enterprise insurance platform.',
          'Developed backend APIs and services in Node.js and TypeScript under sector compliance standards.',
          'Async integration between services using SQS, SNS, and EventBridge for decoupled processing.',
          'Container deployment on ECS/Fargate with automated CI/CD pipelines in GitHub Actions.',
          'Relational and NoSQL data modeling (RDS + DynamoDB) based on access patterns and volume.',
        ],
      },
    },
  },
  {
    id: 'osc',
    company: 'OSC Top Solutions Group',
    role: 'Microservices Engineer / Backend Engineer',
    client: 'Entel Perú',
    sectorKey: 'telco',
    period: '2020 – 2022',
    tags: ['AWS', 'Node.js', 'Docker', 'Event-Driven', 'Distributed Systems'],
    content: {
      es: {
        bullets: [
          'Arquitectura de soluciones backend distribuidas para plataforma de telecomunicaciones de alto tráfico.',
          'Diseño e implementación de microservicios reutilizables con contratos API bien definidos y versionados.',
          'Procesamiento de eventos a escala usando arquitecturas event-driven sobre AWS con SNS/SQS.',
          'Implementación de observabilidad: logs estructurados, alertas y dashboards en CloudWatch.',
          'Colaboración directa con equipos de negocio para traducir requerimientos a decisiones de arquitectura.',
        ],
      },
      en: {
        bullets: [
          'Architected distributed backend solutions for a high-traffic telecommunications platform.',
          'Designed and implemented reusable microservices with well-defined, versioned API contracts.',
          'Event processing at scale using event-driven architectures on AWS with SNS/SQS.',
          'Observability implementation: structured logs, alerts, and dashboards in CloudWatch.',
          'Direct collaboration with business teams to translate requirements into architectural decisions.',
        ],
      },
    },
  },
]
