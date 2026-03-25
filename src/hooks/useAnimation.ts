import { useReducedMotion } from 'framer-motion'

/**
 * Returns animation variants that respect prefers-reduced-motion.
 * When reduced motion is preferred, all enter/exit transitions are instant.
 */
export function useAnimation() {
  const shouldReduce = useReducedMotion()

  const fadeUp = {
    hidden: { opacity: shouldReduce ? 1 : 0, y: shouldReduce ? 0 : 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduce ? 0 : 0.4, ease: 'easeOut' },
    },
  }

  const fadeIn = {
    hidden: { opacity: shouldReduce ? 1 : 0 },
    show: {
      opacity: 1,
      transition: { duration: shouldReduce ? 0 : 0.4, ease: 'easeOut' },
    },
  }

  const staggerContainer = (stagger = 0.08, delay = 0) => ({
    hidden: {},
    show: {
      transition: {
        staggerChildren: shouldReduce ? 0 : stagger,
        delayChildren:   shouldReduce ? 0 : delay,
      },
    },
  })

  const cardHover = shouldReduce
    ? {}
    : { y: -4, transition: { duration: 0.2, ease: 'easeOut' } }

  const viewport = { once: true, margin: '-80px' as const }

  return { fadeUp, fadeIn, staggerContainer, cardHover, viewport }
}
