import { forwardRef } from 'react'

interface SectionWrapperProps {
  id: string
  children: React.ReactNode
  className?: string
}

const SectionWrapper = forwardRef<HTMLElement, SectionWrapperProps>(
  ({ id, children, className = '' }, ref) => {
    return (
      <section
        id={id}
        ref={ref}
        className={`section-padding ${className}`}
      >
        <div className="max-container">{children}</div>
      </section>
    )
  },
)

SectionWrapper.displayName = 'SectionWrapper'

export default SectionWrapper
