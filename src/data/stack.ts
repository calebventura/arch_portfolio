export interface StackCategory {
  id: string
  label: { es: string; en: string }
  icon: string
  items: string[]
}

export const stackCategories: StackCategory[] = [
  {
    id: 'cloud',
    label: { es: 'Cloud', en: 'Cloud' },
    icon: 'Cloud',
    items: ['AWS', 'EC2', 'Lambda', 'ECS', 'Fargate', 'S3', 'RDS', 'DynamoDB', 'CloudWatch'],
  },
  {
    id: 'backend',
    label: { es: 'Backend', en: 'Backend' },
    icon: 'Code2',
    items: ['Node.js', 'TypeScript', 'Java', 'Python'],
  },
  {
    id: 'architecture',
    label: { es: 'Arquitectura', en: 'Architecture' },
    icon: 'Network',
    items: ['Microservices', 'Distributed Systems', 'Event-Driven', 'Serverless'],
  },
  {
    id: 'data',
    label: { es: 'Data', en: 'Data' },
    icon: 'Database',
    items: ['PostgreSQL', 'MySQL', 'DynamoDB', 'Redis'],
  },
  {
    id: 'containers',
    label: { es: 'Containers & Orchestration', en: 'Containers & Orchestration' },
    icon: 'Box',
    items: ['Docker', 'ECS', 'Fargate', 'EKS', 'Kubernetes'],
  },
  {
    id: 'integration',
    label: { es: 'Integration', en: 'Integration' },
    icon: 'GitBranch',
    items: ['API Gateway', 'SQS', 'SNS', 'EventBridge', 'REST', 'GraphQL'],
  },
  {
    id: 'practices',
    label: { es: 'Practices', en: 'Practices' },
    icon: 'ShieldCheck',
    items: ['Well-Architected', 'CI/CD', 'IaC (CDK/Terraform)', 'Observability', 'Security by Design'],
  },
]
