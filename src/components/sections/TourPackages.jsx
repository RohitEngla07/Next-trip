import { motion } from 'framer-motion'
import { packages } from '../../data/packages'
import { scrollToSection } from '../../utils/scrollTo'
import { staggerContainer, fadeUp, viewportOnce } from '../../utils/animations'
import SectionHeading from '../ui/SectionHeading'
import LazyImage from '../ui/LazyImage'
import Button from '../ui/Button'

export default function TourPackages() {
  return (
    <section id="packages" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Popular Tour Packages"
          subtitle="Explore the best destinations with our curated travel packages"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {packages.map((pkg) => (
            <motion.div
              key={pkg.id}
              variants={fadeUp}
              className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <LazyImage
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white text-lg font-bold mb-4 leading-snug">
                  {pkg.name}
                </h3>
                <Button
                  size="sm"
                  onClick={() => scrollToSection('contact')}
                >
                  Book Now
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
