import { motion } from 'framer-motion'
import { galleryImages } from '../../data/gallery'
import { staggerContainer, fadeUp, viewportOnce } from '../../utils/animations'
import SectionHeading from '../ui/SectionHeading'
import LazyImage from '../ui/LazyImage'

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Gallery"
          subtitle="Glimpses of our journeys, vehicles, and destinations"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
        >
          {galleryImages.map((image) => (
            <motion.div
              key={image.id}
              variants={fadeUp}
              className="break-inside-avoid group relative rounded-2xl overflow-hidden shadow-lg"
            >
              <LazyImage
                src={image.src}
                alt={image.alt}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/30 transition-colors duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
