import type { Project } from '../projects'

export const projects: Project[] = [
  {
    id: 'event-driven-rimac',
    domain: 'Event-Driven',
    domainColor: 'accent',
    stack: ['Kafka', 'SQS', 'NestJS', 'TypeScript', 'Node.js', 'DynamoDB', 'AWS'],
    content: {
      es: {
        title:    'Integración event-driven para plataforma de seguros',
        context:  'Plataforma de seguros con múltiples dominios de negocio que necesitaban comunicarse sin acoplamiento directo. Servicios legacy produciendo eventos sin mecanismo centralizado ni garantía de entrega.',
        challenge:'Integrar sistemas legacy y plataforma moderna sin reescritura completa, garantizando que ningún evento de negocio se perdiera aunque un consumidor estuviera temporalmente caído.',
        decision: 'Kafka para streaming de eventos de alta frecuencia entre dominios, SQS como buffer resiliente para consumidores con procesamiento más lento. NestJS para servicios consumidores con manejo explícito de reintentos, DLQ para captura de fallos sin pérdida de eventos. Contratos de evento versionados para backwards compatibility.',
        result:   'Desacoplamiento real entre sistemas legacy y plataforma moderna. Cero pérdida de eventos en producción. Trazabilidad completa del flujo de negocio y capacidad de reprocesar desde DLQ sin intervención manual.',
      },
      en: {
        title:    'Event-driven integration for insurance platform',
        context:  'Insurance platform with multiple business domains that needed to communicate without direct coupling. Legacy services producing events with no centralized mechanism or delivery guarantee.',
        challenge:'Integrate legacy systems and modern platform without a full rewrite, guaranteeing that no business event was lost even if a consumer was temporarily down.',
        decision: 'Kafka for high-frequency event streaming between domains, SQS as a resilient buffer for slower consumers. NestJS for consumer services with explicit retry handling, DLQ for failure capture without event loss. Versioned event contracts for backwards compatibility.',
        result:   'Real decoupling between legacy systems and modern platform. Zero event loss in production. Complete business flow traceability and ability to reprocess from DLQ without manual intervention.',
      },
    },
  },
  {
    id: 'nestjs-api-service',
    domain: 'Backend API',
    domainColor: 'success',
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Docker', 'AWS ECS', 'API Gateway'],
    content: {
      es: {
        title:    'API RESTful con NestJS y seguridad OWASP',
        context:  'Múltiples servicios en sector seguros duplicaban lógica de negocio con variaciones mínimas. Sin contrato API unificado ni estándares de seguridad aplicados consistentemente entre equipos.',
        challenge:'Centralizar lógica sin crear acoplamiento rígido. Cumplir requisitos de seguridad del sector (OWASP Top 10) sin impacto en la velocidad de desarrollo de los equipos consumidores.',
        decision: 'Microservicio NestJS con módulos bien definidos y repository pattern sobre PostgreSQL. API REST versionada con contratos OpenAPI. Seguridad aplicada en capa middleware: rate limiting, validación estricta de inputs, JWT con rotación, CORS restrictivo. Desplegado en ECS con health checks automatizados.',
        result:   'Cero vulnerabilidades críticas en auditoría externa de seguridad. Contrato único adoptado por 3 equipos sin cambios en sus flujos. Reducción de duplicación de lógica en todos los servicios consumidores.',
      },
      en: {
        title:    'RESTful API with NestJS and OWASP security',
        context:  'Multiple services in the insurance sector were duplicating business logic with minimal variations. No unified API contract or consistently applied security standards across teams.',
        challenge:'Centralize logic without creating rigid coupling. Meet sector security requirements (OWASP Top 10) without impacting development velocity for consuming teams.',
        decision: 'NestJS microservice with well-defined modules and repository pattern over PostgreSQL. Versioned REST API with OpenAPI contracts. Security applied at middleware layer: rate limiting, strict input validation, JWT with rotation, restrictive CORS. Deployed on ECS with automated health checks.',
        result:   'Zero critical vulnerabilities in external security audit. Single contract adopted by 3 teams without changes to their existing flows. Logic duplication reduced across all consuming services.',
      },
    },
  },
  {
    id: 'legacy-azure-integration',
    domain: 'System Integration',
    domainColor: 'warning',
    stack: ['Azure Functions', 'App Services', 'Service Bus', 'Java', 'Spring Boot', 'Docker'],
    content: {
      es: {
        title:    'Integración de sistema legacy vía Azure Functions',
        context:  'Sistema on-premise legado en Entel que exponía funcionalidad vía SOAP/XML. Plataformas modernas necesitaban consumir esos datos vía REST sin reescritura del sistema original ni interrupciones de servicio.',
        challenge:'Adaptar protocolo SOAP/XML a REST/JSON de forma transparente para los consumidores modernos. Garantizar disponibilidad durante la migración sin downtime para el sistema legacy.',
        decision: 'Azure Functions como adaptadores de protocolo sin estado: tradujeron SOAP/XML a REST/JSON. App Services para servicios intermedios con caching. Azure Service Bus para comunicación confiable asíncrona. Despliegue gradual por endpoint para rollback seguro.',
        result:   'Sistema legacy integrado en 3 meses sin downtime. Plataformas modernas consumiendo datos legacy vía APIs REST. Sin cambios en el sistema original. Caching redujo carga sobre el legacy en un 60%.',
      },
      en: {
        title:    'Legacy system integration via Azure Functions',
        context:  'Legacy on-premise system at Entel exposing functionality via SOAP/XML. Modern platforms needed to consume that data via REST without rewriting the original system or causing service interruptions.',
        challenge:'Adapt SOAP/XML protocol to REST/JSON transparently for modern consumers. Guarantee availability during migration without downtime for the legacy system.',
        decision: 'Stateless Azure Functions as protocol adapters: translated SOAP/XML to REST/JSON. App Services for intermediate services with caching. Azure Service Bus for reliable async communication. Gradual deployment by endpoint for safe rollback.',
        result:   'Legacy system integrated in 3 months without downtime. Modern platforms consuming legacy data via REST APIs. No changes to the original system. Caching reduced legacy load by 60%.',
      },
    },
  },
  {
    id: 'multicloud-backend',
    domain: 'Cloud Backend',
    domainColor: 'purple',
    stack: ['AWS Lambda', 'API Gateway', 'Azure App Services', 'Node.js', 'Python', 'PostgreSQL', 'MySQL'],
    content: {
      es: {
        title:    'Servicios backend multicloud: AWS y Azure',
        context:  'Proyectos en dos clientes enterprise (RIMAC en AWS, Entel en Azure) con arquitecturas diferentes pero requerimientos similares: alta disponibilidad, deploys repetibles y monitoreo centralizado.',
        challenge:'Construir servicios backend que funcionaran bien en ambas plataformas cloud sin reescritura por plataforma. Unificar prácticas de desarrollo y despliegue entre equipos en entornos distintos.',
        decision: 'Servicios backend en Node.js y Python con lógica de negocio desacoplada de la infraestructura cloud. Docker para consistencia entre entornos. AWS Lambda y Azure Functions para procesamiento serverless. PostgreSQL y MySQL para persistencia relacional según el cliente. CI/CD con validación por ambiente en ambas plataformas.',
        result:   'Misma base de código backend funcionando en AWS y Azure. Deploys automatizados reproducibles. Tiempo de onboarding de nuevos servicios reducido significativamente por estandarización de prácticas.',
      },
      en: {
        title:    'Multicloud backend services: AWS and Azure',
        context:  'Projects at two enterprise clients (RIMAC on AWS, Entel on Azure) with different architectures but similar requirements: high availability, repeatable deployments, and centralized monitoring.',
        challenge:'Build backend services that worked well on both cloud platforms without platform-specific rewrites. Unify development and deployment practices across teams in different environments.',
        decision: 'Backend services in Node.js and Python with business logic decoupled from cloud infrastructure. Docker for environment consistency. AWS Lambda and Azure Functions for serverless processing. PostgreSQL and MySQL for relational persistence per client. CI/CD with per-environment validation on both platforms.',
        result:   'Same backend codebase running on AWS and Azure. Automated, reproducible deployments. New service onboarding time significantly reduced through practice standardization.',
      },
    },
  },
]
