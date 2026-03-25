export interface StackCategory {
  id: string
  label: string
  icon: string
  items: string[]
}

export const stackCategories: StackCategory[] = [
  {
    id: 'cloud',
    label: 'Cloud',
    icon: 'Cloud',
    items: ['AWS', 'EC2', 'Lambda', 'ECS', 'Fargate', 'S3', 'RDS', 'DynamoDB', 'CloudWatch'],
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: 'Code2',
    items: ['Node.js', 'TypeScript', 'Java', 'Python'],
  },
  {
    id: 'architecture',
    label: 'Arquitectura',
    icon: 'Network',
    items: ['Microservices', 'Distributed Systems', 'Event-Driven', 'Serverless'],
  },
  {
    id: 'data',
    label: 'Data',
    icon: 'Database',
    items: ['PostgreSQL', 'MySQL', 'DynamoDB', 'Redis'],
  },
  {
    id: 'containers',
    label: 'Containers & Orchestration',
    icon: 'Box',
    items: ['Docker', 'ECS', 'Fargate', 'EKS', 'Kubernetes'],
  },
  {
    id: 'integration',
    label: 'Integration',
    icon: 'GitBranch',
    items: ['API Gateway', 'SQS', 'SNS', 'EventBridge', 'REST', 'GraphQL'],
  },
  {
    id: 'practices',
    label: 'Practices',
    icon: 'ShieldCheck',
    items: ['Well-Architected', 'CI/CD', 'IaC (CDK/Terraform)', 'Observability', 'Security by Design'],
  },
]
