export interface Project {
  id: string
  title: string
  domain: string
  domainColor: string
  context: string
  challenge: string
  decision: string
  stack: string[]
  result: string
}

export const projects: Project[] = [
  {
    id: 'file-processing',
    title: 'Procesamiento masivo de archivos en AWS',
    domain: 'Cloud Processing',
    domainColor: 'accent',
    context:
      'Flujo de procesamiento de archivos pesados donde Lambda alcanzaba sus límites de tiempo de ejecución y memoria bajo cargas variables. El sistema fallaba silenciosamente en producción.',
    challenge:
      'Escalar el procesamiento sin reescribir la lógica de negocio ni introducir complejidad operacional innecesaria. Lambda imponía un techo duro de 15 minutos y 10 GB de memoria.',
    decision:
      'Migrar a arquitectura desacoplada: S3 como trigger de eventos → SQS como buffer de carga → ECS/Fargate como procesador controlado con capacidad configurable. Lambda quedó relegado a orquestación ligera, sin lógica de negocio pesada.',
    stack: ['AWS S3', 'SQS', 'ECS', 'Fargate', 'CloudWatch', 'TypeScript', 'Node.js'],
    result:
      'Eliminación de timeouts en producción. Procesamiento estable bajo carga variable con escalado automático de tareas Fargate. Arquitectura alineada al perfil real de la carga y observable desde CloudWatch.',
  },
  {
    id: 'shared-validations',
    title: 'Microservicio de validaciones compartidas',
    domain: 'Microservices',
    domainColor: 'success',
    context:
      'Múltiples proyectos replicaban lógica de validación con variaciones mínimas, generando inconsistencias entre equipos y acumulando deuda técnica que crecía con cada nuevo proyecto.',
    challenge:
      'Centralizar sin crear acoplamiento rígido ni un único punto de falla crítico. El servicio debía ser adoptable por equipos existentes sin cambios bruscos en sus flujos.',
    decision:
      'Servicio independiente con API REST bien definida y versionada, desplegable de forma autónoma en ECS. Contratos claros entre consumidores con backwards compatibility por versión. Sin estado compartido entre instancias.',
    stack: ['Node.js', 'TypeScript', 'API Gateway', 'Docker', 'ECS', 'PostgreSQL'],
    result:
      'Reducción de duplicación de lógica en todos los proyectos consumidores. Validaciones consistentes entre equipos. Posibilidad de evolucionar reglas centralmente sin afectar a consumidores por versión.',
  },
  {
    id: 'async-integrations',
    title: 'Arquitectura de integraciones asíncronas',
    domain: 'Event-Driven',
    domainColor: 'warning',
    context:
      'Sistema con múltiples dominios de negocio que necesitaban comunicarse sin acoplamiento directo y soportar picos de carga sin degradar la experiencia del usuario final.',
    challenge:
      'Garantizar resiliencia ante fallos parciales sin sacrificar consistencia eventual. Los procesos de negocio no podían perderse aunque un consumidor estuviera temporalmente caído.',
    decision:
      'Arquitectura orientada a eventos: SNS para fanout a múltiples consumidores, SQS para consumo controlado con retry automático, EventBridge para enrutamiento por reglas de negocio. Dead-letter queues para captura de fallos sin pérdida de eventos.',
    stack: ['AWS SNS', 'SQS', 'EventBridge', 'Lambda', 'Node.js', 'TypeScript', 'CloudWatch'],
    result:
      'Desacoplamiento real entre dominios. Resiliencia operativa ante picos y fallos parciales. Trazabilidad de eventos en producción y capacidad de reprocessar desde DLQ sin intervención manual.',
  },
  {
    id: 'enterprise-platform',
    title: 'Plataforma backend para entorno enterprise',
    domain: 'Cloud Architecture',
    domainColor: 'purple',
    context:
      'Cliente en sector seguros y telecomunicaciones con procesos críticos, alta disponibilidad requerida, compliance estricto y cargas variables con picos predecibles.',
    challenge:
      'Diseñar sobre AWS cumpliendo estándares de seguridad del sector, con deploys repetibles y sin dependencia de configuración manual. La infraestructura debía ser auditable.',
    decision:
      'Arquitectura multi-capa con VPC bien segmentada por capas (público, privado, datos), servicios gestionados de AWS para reducir carga operacional, IaC con CDK para reproducibilidad total y CI/CD automatizado con validación por ambiente.',
    stack: ['AWS VPC', 'RDS', 'ECS', 'ALB', 'CDK', 'GitHub Actions', 'TypeScript', 'CloudWatch'],
    result:
      'Plataforma estable en producción con alta disponibilidad. Deploys automatizados y reproducibles por ambiente. Fundaciones cloud-native auditables y alineadas al AWS Well-Architected Framework.',
  },
]
