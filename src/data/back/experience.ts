import type { Experience } from '../experience'

export const experiences: Experience[] = [
  {
    id: 'softtek-back',
    company: 'Softtek',
    role: 'Cloud & Backend Engineer',
    client: 'RIMAC Seguros',
    sectorKey: 'insurance',
    period: 'Feb 2024 – Feb 2025',
    tags: ['Node.js', 'TypeScript', 'NestJS', 'Kafka', 'SQS', 'SNS', 'PostgreSQL', 'DynamoDB', 'Docker', 'AWS'],
    content: {
      es: {
        bullets: [
          'Diseño y desarrollo de APIs backend con Node.js, TypeScript y NestJS para plataforma de seguros enterprise con alto rendimiento.',
          'Implementación de arquitecturas orientadas a eventos con Kafka, SQS y SNS para comunicación asíncrona confiable entre servicios.',
          'Integración de sistemas legacy con plataformas modernas mediante APIs REST y flujos de datos distribuidos.',
          'Diseño de modelos de datos en PostgreSQL, MySQL y DynamoDB según patrones de acceso y requerimientos de consistencia.',
          'Aplicación sistemática de OWASP Top 10: rate limiting, validación de inputs, JWT seguro, CORS restrictivo.',
          'Despliegue de servicios en contenedores Docker sobre AWS y Azure con pipelines CI/CD automatizados.',
        ],
      },
      en: {
        bullets: [
          'Design and development of backend APIs with Node.js, TypeScript, and NestJS for a high-performance enterprise insurance platform.',
          'Event-driven architectures with Kafka, SQS, and SNS for reliable async communication between services.',
          'Legacy system integration with modern platforms via REST APIs and distributed data flows.',
          'Data modeling in PostgreSQL, MySQL, and DynamoDB based on access patterns and consistency requirements.',
          'Systematic OWASP Top 10 application: rate limiting, input validation, secure JWT, restrictive CORS.',
          'Service deployment in Docker containers on AWS and Azure with automated CI/CD pipelines.',
        ],
      },
    },
  },
  {
    id: 'osc-back',
    company: 'OSC Top Solutions Group',
    role: 'Cloud & Backend Engineer',
    client: 'Entel Perú',
    sectorKey: 'telco',
    period: 'Feb 2023 – Nov 2023',
    tags: ['Java', 'Spring Boot', 'Node.js', 'Python', 'Azure Functions', 'App Services', 'Service Bus', 'Docker'],
    content: {
      es: {
        bullets: [
          'Desarrollo de servicios backend y APIs REST con Java SpringBoot, Node.js y Python para plataforma de telecomunicaciones.',
          'Implementación de soluciones serverless en Azure: Azure Functions como adaptadores de protocolo y App Services para servicios con estado.',
          'Diseño de integraciones entre sistemas mediante APIs REST y Azure Service Bus para comunicación asíncrona confiable.',
          'Construcción de microservicios desacoplados con enfoque en escalabilidad, resiliencia y tolerancia a fallos.',
          'Contenedorización con Docker para entornos consistentes entre desarrollo, certificación y producción.',
        ],
      },
      en: {
        bullets: [
          'Backend services and REST APIs in Java SpringBoot, Node.js, and Python for a telecommunications platform.',
          'Serverless solutions on Azure: Azure Functions as protocol adapters and App Services for stateful services.',
          'System integrations via REST APIs and Azure Service Bus for reliable async communication.',
          'Decoupled microservices focused on scalability, resilience, and fault tolerance.',
          'Docker containerization for consistent environments across development, staging, and production.',
        ],
      },
    },
  },
  {
    id: 'uncodeit-back',
    company: 'UNCODEIT Consulting',
    role: 'Backend Developer',
    client: 'Entel Perú',
    sectorKey: 'telco',
    period: 'Ago 2021 – Ene 2023',
    tags: ['Java', 'Spring Boot', 'Node.js', 'Python', 'REST APIs', 'PostgreSQL', 'MySQL'],
    content: {
      es: {
        bullets: [
          'Desarrollo de APIs RESTful y servicios backend en Java SpringBoot, Node.js y Python.',
          'Implementación de integraciones con sistemas externos mediante APIs y transformación de datos.',
          'Diseño de modelos de datos relacionales y NoSQL para distintos patrones de acceso.',
          'Mejora de interoperabilidad entre sistemas empresariales reduciendo inconsistencias de integración.',
        ],
      },
      en: {
        bullets: [
          'RESTful APIs and backend services in Java SpringBoot, Node.js, and Python.',
          'External system integrations via APIs and data transformation.',
          'Relational and NoSQL data model design for different access patterns.',
          'Improved interoperability between enterprise systems, reducing integration inconsistencies.',
        ],
      },
    },
  },
]
