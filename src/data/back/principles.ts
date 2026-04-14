import type { Principle } from '../principles'

export const principles: Principle[] = [
  {
    id: 'solid-backend',
    icon: 'Layers',
    content: {
      es: {
        title:       'SOLID como base, no como dogma',
        description: 'SRP y DIP son los más valiosos en backend: clases con una responsabilidad clara y dependencias hacia abstracciones. Aplicados donde tienen sentido real, no como ejercicio académico.',
      },
      en: {
        title:       'SOLID as foundation, not dogma',
        description: 'SRP and DIP are most valuable in backend: classes with a clear responsibility and dependencies toward abstractions. Applied where they make real sense, not as an academic exercise.',
      },
    },
  },
  {
    id: 'api-contract',
    icon: 'Code2',
    content: {
      es: {
        title:       'Contrato de API como compromiso explícito',
        description: 'Una API bien diseñada es un contrato con sus consumidores. Versionado semántico, backwards compatibility y documentación OpenAPI no son opcionales — son parte del producto.',
      },
      en: {
        title:       'API contract as explicit commitment',
        description: 'A well-designed API is a contract with its consumers. Semantic versioning, backwards compatibility, and OpenAPI documentation are not optional — they are part of the product.',
      },
    },
  },
  {
    id: 'security-design',
    icon: 'Shield',
    content: {
      es: {
        title:       'Seguridad desde el diseño, no como parche',
        description: 'OWASP Top 10 como checklist base en cada API. Validación de inputs, autenticación robusta y mínimo privilegio son decisiones de diseño, no configuraciones de último momento.',
      },
      en: {
        title:       'Security by design, not as a patch',
        description: 'OWASP Top 10 as a base checklist for every API. Input validation, robust authentication, and least privilege are design decisions, not last-minute configurations.',
      },
    },
  },
  {
    id: 'async-when-needed',
    icon: 'RefreshCw',
    content: {
      es: {
        title:       'Asincronía cuando el dominio lo pide',
        description: 'No toda comunicación necesita ser síncrona. Mensajería (Kafka, SQS) reduce acoplamiento temporal y mejora resiliencia. La elección entre sync y async depende del dominio, no del entusiasmo por las colas.',
      },
      en: {
        title:       'Async when the domain requires it',
        description: 'Not every communication needs to be synchronous. Messaging (Kafka, SQS) reduces temporal coupling and improves resilience. The choice between sync and async depends on the domain, not enthusiasm for queues.',
      },
    },
  },
  {
    id: 'data-domain',
    icon: 'Database',
    content: {
      es: {
        title:       'Modelo de datos alineado con el dominio',
        description: 'PostgreSQL para consistencia ACID donde importa. DynamoDB cuando los patrones de acceso son claros y el volumen lo justifica. El modelo de datos es una decisión de arquitectura, no una elección por default.',
      },
      en: {
        title:       'Data model aligned with the domain',
        description: 'PostgreSQL for ACID consistency where it matters. DynamoDB when access patterns are clear and volume justifies it. Data modeling is an architectural decision, not a default choice.',
      },
    },
  },
  {
    id: 'observable-back',
    icon: 'Eye',
    content: {
      es: {
        title:       'Backend observable es backend operable',
        description: 'Logs estructurados, health checks y métricas relevantes desde el inicio. No como instrumentación tardía sino como requisito de producción. Un servicio que no puedes monitorear no está terminado.',
      },
      en: {
        title:       'Observable backend is operable backend',
        description: 'Structured logs, health checks, and relevant metrics from day one. Not as late instrumentation but as a production requirement. A service you cannot monitor is not finished.',
      },
    },
  },
  {
    id: 'pragmatic-complexity',
    icon: 'Minimize2',
    content: {
      es: {
        title:       'Complejidad justa para el problema real',
        description: 'Microservicios no siempre — monolito modular cuando el equipo es pequeño. La decisión parte del tamaño del equipo, la frecuencia de cambio y el dominio real, no de tendencias tecnológicas.',
      },
      en: {
        title:       'Just enough complexity for the real problem',
        description: 'Microservices not always — modular monolith when the team is small. The decision comes from team size, change frequency, and the actual domain, not tech trends.',
      },
    },
  },
]
