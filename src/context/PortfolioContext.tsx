import { createContext, useContext, type ReactNode } from 'react'
import type { Project } from '../data/projects'
import type { Experience } from '../data/experience'
import type { StackCategory } from '../data/stack'
import type { Principle } from '../data/principles'

export type PortfolioType = 'arch' | 'back'

interface PortfolioContextValue {
  portfolioType: PortfolioType
  projects: Project[]
  experiences: Experience[]
  stackCategories: StackCategory[]
  principles: Principle[]
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null)

interface PortfolioProviderProps extends PortfolioContextValue {
  children: ReactNode
}

export function PortfolioProvider({
  portfolioType,
  projects,
  experiences,
  stackCategories,
  principles,
  children,
}: PortfolioProviderProps) {
  return (
    <PortfolioContext.Provider
      value={{ portfolioType, projects, experiences, stackCategories, principles }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext)
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider')
  return ctx
}
