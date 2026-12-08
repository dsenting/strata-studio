import type { Transition, Variants } from 'motion/react'

export const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const SPRING_TACTILE: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
  mass: 0.85,
}

export const SPRING_GENTLE: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 28,
  mass: 1,
}

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
} as const

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.52,
      ease: EASE_EDITORIAL,
    },
  },
}

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.04,
    },
  },
}
