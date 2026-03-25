export interface ProjectContent {
  title: string
  context: string
  challenge: string
  decision: string
  result: string
}

export interface Project {
  id: string
  domain: string
  domainColor: string
  stack: string[]
  diagram?: string
  content: {
    es: ProjectContent
    en: ProjectContent
  }
}

export const projects: Project[] = [
  {
    id: 'file-processing',
    domain: 'Cloud Processing',
    diagram: '/diagrams/file-processing.svg',
    domainColor: 'accent',
    stack: ['AWS S3', 'SQS', 'ECS', 'Fargate', 'CloudWatch', 'TypeScript', 'Node.js'],
    content: {
      es: {
        title:    'Procesamiento masivo de archivos en AWS',
        context:  'Flujo de procesamiento de archivos pesados donde Lambda alcanzaba sus límites de tiempo de ejecución y memoria bajo cargas variables. El sistema fallaba silenciosamente en producción.',
        challenge:'Escalar el procesamiento sin reescribir la lógica de negocio ni introducir complejidad operacional innecesaria. Lambda imponía un techo duro de 15 minutos y 10 GB de memoria.',
        decision: 'Migrar a arquitectura desacoplada: S3 como trigger de eventos → SQS como buffer de carga → ECS/Fargate como procesador controlado con capacidad configurable. Lambda quedó relegado a orquestación ligera, sin lógica de negocio pesada.',
        result:   'Eliminación de timeouts en producción. Procesamiento estable bajo carga variable con escalado automático de tareas Fargate. Arquitectura alineada al perfil real de la carga y observable desde CloudWatch.',
      },
      en: {
        title:    'Massive file processing on AWS',
        context:  'Heavy file processing pipeline where Lambda was hitting execution time and memory limits under variable loads. The system was failing silently in production.',
        challenge:'Scale processing without rewriting business logic or introducing unnecessary operational complexity. Lambda imposed a hard ceiling of 15 minutes and 10 GB of memory.',
        decision: 'Migrate to a decoupled architecture: S3 as event trigger → SQS as load buffer → ECS/Fargate as a controlled processor with configurable capacity. Lambda was relegated to light orchestration, with no heavy business logic.',
        result:   'Elimination of production timeouts. Stable processing under variable load with automatic Fargate task scaling. Architecture aligned to the real load profile and observable from CloudWatch.',
      },
    },
  },
  {
    id: 'shared-validations',
    domain: 'Microservices',
    diagram: '/diagrams/shared-validations.svg',
    domainColor: 'success',
    stack: ['Node.js', 'TypeScript', 'API Gateway', 'Docker', 'ECS', 'PostgreSQL'],
    content: {
      es: {
        title:    'Microservicio de validaciones compartidas',
        context:  'Múltiples proyectos replicaban lógica de validación con variaciones mínimas, generando inconsistencias entre equipos y acumulando deuda técnica que crecía con cada nuevo proyecto.',
        challenge:'Centralizar sin crear acoplamiento rígido ni un único punto de falla crítico. El servicio debía ser adoptable por equipos existentes sin cambios bruscos en sus flujos.',
        decision: 'Servicio independiente con API REST bien definida y versionada, desplegable de forma autónoma en ECS. Contratos claros entre consumidores con backwards compatibility por versión. Sin estado compartido entre instancias.',
        result:   'Reducción de duplicación de lógica en todos los proyectos consumidores. Validaciones consistentes entre equipos. Posibilidad de evolucionar reglas centralmente sin afectar a consumidores por versión.',
      },
      en: {
        title:    'Shared validations microservice',
        context:  'Multiple projects were replicating validation logic with minimal variations, creating inconsistencies between teams and accumulating technical debt that grew with each new project.',
        challenge:'Centralize without creating rigid coupling or a single critical point of failure. The service needed to be adoptable by existing teams without abrupt changes to their workflows.',
        decision: 'Independent service with a well-defined, versioned REST API, autonomously deployable on ECS. Clear contracts between consumers with backwards compatibility by version. No shared state between instances.',
        result:   'Reduction of logic duplication across all consuming projects. Consistent validations across teams. Ability to evolve rules centrally without affecting consumers by version.',
      },
    },
  },
  {
    id: 'async-integrations',
    domain: 'Event-Driven',
    diagram: '/diagrams/async-integrations.svg',
    domainColor: 'warning',
    stack: ['AWS SNS', 'SQS', 'EventBridge', 'Lambda', 'Node.js', 'TypeScript', 'CloudWatch'],
    content: {
      es: {
        title:    'Arquitectura de integraciones asíncronas',
        context:  'Sistema con múltiples dominios de negocio que necesitaban comunicarse sin acoplamiento directo y soportar picos de carga sin degradar la experiencia del usuario final.',
        challenge:'Garantizar resiliencia ante fallos parciales sin sacrificar consistencia eventual. Los procesos de negocio no podían perderse aunque un consumidor estuviera temporalmente caído.',
        decision: 'Arquitectura orientada a eventos: SNS para fanout a múltiples consumidores, SQS para consumo controlado con retry automático, EventBridge para enrutamiento por reglas de negocio. Dead-letter queues para captura de fallos sin pérdida de eventos.',
        result:   'Desacoplamiento real entre dominios. Resiliencia operativa ante picos y fallos parciales. Trazabilidad de eventos en producción y capacidad de reprocessar desde DLQ sin intervención manual.',
      },
      en: {
        title:    'Async integration architecture',
        context:  'System with multiple business domains that needed to communicate without direct coupling and support load spikes without degrading end-user experience.',
        challenge:'Guarantee resilience to partial failures without sacrificing eventual consistency. Business processes could not be lost even if a consumer was temporarily down.',
        decision: 'Event-driven architecture: SNS for fanout to multiple consumers, SQS for controlled consumption with automatic retry, EventBridge for business rule-based routing. Dead-letter queues for failure capture without event loss.',
        result:   'Real decoupling between domains. Operational resilience to spikes and partial failures. Event traceability in production and ability to reprocess from DLQ without manual intervention.',
      },
    },
  },
  {
    id: 'enterprise-platform',
    domain: 'Cloud Architecture',
    diagram: '/diagrams/enterprise-platform.svg',
    domainColor: 'purple',
    stack: ['AWS VPC', 'RDS', 'ECS', 'ALB', 'CDK', 'GitHub Actions', 'TypeScript', 'CloudWatch'],
    content: {
      es: {
        title:    'Plataforma backend para entorno enterprise',
        context:  'Cliente en sector seguros y telecomunicaciones con procesos críticos, alta disponibilidad requerida, compliance estricto y cargas variables con picos predecibles.',
        challenge:'Diseñar sobre AWS cumpliendo estándares de seguridad del sector, con deploys repetibles y sin dependencia de configuración manual. La infraestructura debía ser auditable.',
        decision: 'Arquitectura multi-capa con VPC bien segmentada por capas (público, privado, datos), servicios gestionados de AWS para reducir carga operacional, IaC con CDK para reproducibilidad total y CI/CD automatizado con validación por ambiente.',
        result:   'Plataforma estable en producción con alta disponibilidad. Deploys automatizados y reproducibles por ambiente. Fundaciones cloud-native auditables y alineadas al AWS Well-Architected Framework.',
      },
      en: {
        title:    'Backend platform for enterprise environment',
        context:  'Client in insurance and telecommunications with critical processes, required high availability, strict compliance, and variable loads with predictable peaks.',
        challenge:'Design on AWS meeting sector security standards, with repeatable deployments and no dependency on manual configuration. The infrastructure needed to be auditable.',
        decision: 'Multi-layer architecture with VPC well-segmented by layer (public, private, data), AWS managed services to reduce operational load, IaC with CDK for full reproducibility, and automated CI/CD with per-environment validation.',
        result:   'Stable platform in production with high availability. Automated and reproducible deployments per environment. Auditable cloud-native foundations aligned to the AWS Well-Architected Framework.',
      },
    },
  },
]
