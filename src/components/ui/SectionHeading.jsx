import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../utils/animations'

export default function SectionHeading({
  title,
  subtitle,
  light = false,
  className = '',
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      className={`text-center mb-12 md:mb-16 ${className}`}
    >
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg max-w-2xl mx-auto ${
            light ? 'text-white/80' : 'text-gray-600'
          }`}
        >
          {subtitle}
        </p>
      )}
      <div className="w-20 h-1 bg-orange mx-auto mt-6 rounded-full" />
    </motion.div>
  )
}
