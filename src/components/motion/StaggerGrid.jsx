import { motion, useReducedMotion } from 'framer-motion'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
}

// Staggered reveal wrapper for grids/lists of cards. Use <StaggerGrid> as the
// container and <StaggerItem> (or StaggerGrid.Item) around each child.
export function StaggerGrid({ children, className = '', as = 'div', amount = 0.2, ...rest }) {
  const shouldReduceMotion = useReducedMotion()
  const MotionTag = motion[as] || motion.div

  if (shouldReduceMotion) {
    const Tag = as
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  return (
    <MotionTag
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

export function StaggerItem({ children, className = '', as = 'div', ...rest }) {
  const shouldReduceMotion = useReducedMotion()
  const MotionTag = motion[as] || motion.div

  if (shouldReduceMotion) {
    const Tag = as
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  return (
    <MotionTag className={className} variants={itemVariants} {...rest}>
      {children}
    </MotionTag>
  )
}

export default StaggerGrid
