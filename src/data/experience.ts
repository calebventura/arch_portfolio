export interface Experience {
  id: string
  company: string
  role: string
  client?: string
  sector: string
  period: string
  bullets: string[]
  tags: string[]
}

export const experiences: Experience[] = [
  {
    id: 'softtek',
    company: 'Softtek',
    role: 'Cloud Solutions Architect / Backend Engineer',
    client: 'RIMAC Seguros',
    sector: 'Seguros',
    period: '2022 – 2024',
    bullets: [
      'Diseño de arquitecturas de microservicios sobre AWS para plataforma de seguros enterprise con alta disponibilidad.',
      'Desarrollo de APIs y servicios backend en Node.js y TypeScript bajo estándares de compliance del sector.',
      'Integración asíncrona entre servicios usando SQS, SNS y EventBridge para procesamiento desacoplado.',
      'Despliegue de contenedores en ECS/Fargate con pipelines CI/CD automatizados en GitHub Actions.',
      'Modelado de datos relacionales y NoSQL (RDS + DynamoDB) según patrones de acceso y volumen.',
    ],
    tags: ['AWS', 'Node.js', 'TypeScript', 'ECS', 'Microservices'],
  },
  {
    id: 'osc',
    company: 'OSC Top Solutions Group',
    role: 'Microservices Engineer / Backend Engineer',
    client: 'Entel Perú',
    sector: 'Telecomunicaciones',
    period: '2020 – 2022',
    bullets: [
      'Arquitectura de soluciones backend distribuidas para plataforma de telecomunicaciones de alto tráfico.',
      'Diseño e implementación de microservicios reutilizables con contratos API bien definidos y versionados.',
      'Procesamiento de eventos a escala usando arquitecturas event-driven sobre AWS con SNS/SQS.',
      'Implementación de observabilidad: logs estructurados, alertas y dashboards en CloudWatch.',
      'Colaboración directa con equipos de negocio para traducir requerimientos a decisiones de arquitectura.',
    ],
    tags: ['AWS', 'Node.js', 'Docker', 'Event-Driven', 'Distributed Systems'],
  },
]
