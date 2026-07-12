import { useState } from 'react'
import { motion } from 'framer-motion'

/** Lazy-loaded image with fade-in on load */
export default function LazyImage({
  src,
  alt,
  className = '',
  ...props
}) {
  const [loaded, setLoaded] = useState(false)

  return (
    <motion.img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      initial={{ opacity: 0 }}
      animate={{ opacity: loaded ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      className={className}
      {...props}
    />
  )
}
