import { motion } from 'framer-motion'
import { Users, Snowflake } from 'lucide-react'
import { fleet } from '../../data/fleet'
import { scrollToSection } from '../../utils/scrollTo'
import { staggerContainer, fadeUp, viewportOnce } from '../../utils/animations'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import LazyImage from '../ui/LazyImage'
import Button from '../ui/Button'

export default function Fleet() {
  return (
    <section id="fleet" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Available Cars"
          subtitle="Choose from our well-maintained fleet of premium vehicles"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
        >
          {fleet.map((vehicle) => (
            <motion.div key={vehicle.id} variants={fadeUp}>
              <Card className="overflow-hidden h-full flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <LazyImage
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-navy mb-4">
                    {vehicle.name}
                  </h3>

                  <div className="flex flex-wrap gap-3 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                      <Users size={14} />
                      {vehicle.seating}
                    </span>
                    {vehicle.ac && (
                      <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                        <Snowflake size={14} />
                        AC
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600 text-sm mb-6 flex-1">
                    <span className="font-medium text-navy">Suitable For: </span>
                    {vehicle.suitableFor}
                  </p>

                  <Button
                    size="sm"
                    className="w-full"
                    onClick={() => scrollToSection('contact')}
                  >
                    Book Now
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
