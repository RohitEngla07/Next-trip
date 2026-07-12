import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { services } from '../../data/services'
import { scrollToSection } from '../../utils/scrollTo'
import { staggerContainer, fadeUp, viewportOnce } from '../../utils/animations'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Services"
          subtitle="Complete travel solutions tailored to your needs"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.div key={service.id} variants={fadeUp}>
                <Card className="p-8 h-full group hover:border-orange/30 border border-transparent transition-colors">
                  <div className="w-14 h-14 bg-orange/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange group-hover:scale-110 transition-all duration-300">
                    <Icon
                      size={28}
                      className="text-orange group-hover:text-white transition-colors"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="inline-flex items-center gap-2 text-orange font-semibold hover:gap-3 transition-all"
                  >
                    Learn More
                    <ArrowRight size={18} />
                  </button>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
