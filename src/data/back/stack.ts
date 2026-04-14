import type { StackCategory } from '../stack'

export const stackCategories: StackCategory[] = [
  {
    id: 'backend-langs',
    label: { es: 'Backend', en: 'Backend' },
    icon: 'Code2',
    items: ['Java', 'Spring Boot', 'Node.js', 'TypeScript', 'NestJS', 'Python'],
  },
  {
    id: 'apis',
    label: { es: 'APIs & Diseño', en: 'APIs & Design' },
    icon: 'GitBranch',
    items: ['REST APIs', 'API Design', 'OpenAPI', 'GraphQL', 'Webhooks'],
  },
  {
    id: 'messaging',
    label: { es: 'Mensajería & Eventos', en: 'Messaging & Events' },
    icon: 'Network',
    items: ['Kafka', 'SQS', 'SNS', 'Azure Service Bus', 'EventBridge'],
  },
  {
    id: 'data-back',
    label: { es: 'Datos', en: 'Data' },
    icon: 'Database',
    items: ['PostgreSQL', 'MySQL', 'DynamoDB', 'Redis', 'ORMs'],
  },
  {
    id: 'cloud-back',
    label: { es: 'Cloud', en: 'Cloud' },
    icon: 'Cloud',
    items: ['AWS Lambda', 'API Gateway', 'ECS', 'Step Functions', 'Azure Functions', 'App Services'],
  },
  {
    id: 'containers-back',
    label: { es: 'Containers & DevOps', en: 'Containers & DevOps' },
    icon: 'Box',
    items: ['Docker', 'Kubernetes', 'ECS/Fargate', 'Azure DevOps', 'CI/CD'],
  },
  {
    id: 'security-back',
    label: { es: 'Seguridad', en: 'Security' },
    icon: 'ShieldCheck',
    items: ['OWASP Top 10', 'JWT', 'OAuth2', 'Rate Limiting', 'Secure API Design'],
  },
]
