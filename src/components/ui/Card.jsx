import { motion } from 'framer-motion'

export default function Card({
  children,
  className = '',
  hover = true,
  ...props
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -8, transition: { duration: 0.3 } } : undefined}
      className={`rounded-2xl bg-white shadow-lg shadow-navy/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-navy/10 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
