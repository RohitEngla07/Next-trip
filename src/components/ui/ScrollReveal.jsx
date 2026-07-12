import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../utils/animations'

/** Wrapper that reveals children on scroll */
export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
