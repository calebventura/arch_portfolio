export type Lang = 'es' | 'en'

export interface Translations {
  nav: {
    about: string
    stack: string
    projects: string
    principles: string
    experience: string
    contact: string
  }
  hero: {
    badgeCloud: string
    badgeBackend: string
    badgeMicro: string
    subtitle: string
    value: string
    support: string
    ctaProjects: string
    ctaContact: string
    ctaCv: string
    metricYearsUnit: string
    metricYearsLabel: string
    metricCloudLabel: string
    metricPlatformsLabel: string
    metricSpecialtyLabel: string
  }
  summary: {
    label: string
    text: string
    highlight: string
  }
  about: {
    label: string
    heading: string
    headingGradient: string
    p1: string
    p2: string
    p3Prefix: string
    p3Sector1: string
    p3Mid: string
    p3Sector2: string
    p3Suffix: string
    focus: Array<{ title: string; desc: string }>
  }
  stack: {
    label: string
    heading: string
    desc: string
  }
  projects: {
    label: string
    heading: string
    desc: string
    quote: string
    hint: string
    fieldContext: string
    fieldDecision: string
    fieldResult: string
  }
  principles: {
    label: string
    heading: string
    headingGradient: string
    desc: string
  }
  experience: {
    label: string
    heading: string
    desc: string
    sectorsLabel: string
    sectorInsurance: string
    sectorTelco: string
    sectorEnterprise: string
    focusLabel: string
    focusText: string
    yearsLabel: string
    clientLabel: string
  }
  impact: {
    label: string
    heading: string
    headingGradient: string
    desc: string
    metricYearsUnit: string
    metricYearsLabel: string
    metricSectorsUnit: string
    metricSectorsLabel: string
    metricDomainsUnit: string
    metricDomainsLabel: string
    metricCasesUnit: string
    metricCasesLabel: string
    affirmations: string[]
  }
  contact: {
    label: string
    heading: string
    headingGradient: string
    subtext: string
    note: string
    email: string
    linkedin: string
    github: string
    cv: string
  }
  footer: {
    role: string
    copyright: string
  }
}
