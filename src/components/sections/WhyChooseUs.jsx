import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { whyChooseUs } from '../../data/company'
import { staggerContainer, fadeUp, viewportOnce } from '../../utils/animations'
import SectionHeading from '../ui/SectionHeading'

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Why Choose Us"
          subtitle="Experience the difference with Next Trip"
          light
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {whyChooseUs.map((reason) => (
            <motion.div
              key={reason}
              variants={fadeUp}
              className="flex items-center gap-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors"
            >
              <div className="w-10 h-10 bg-orange/20 rounded-lg flex items-center justify-center shrink-0">
                <Check size={20} className="text-orange" />
              </div>
              <span className="text-white font-medium">{reason}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
