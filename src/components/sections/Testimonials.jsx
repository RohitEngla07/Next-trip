import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { testimonials } from '../../data/testimonials'
import { staggerContainer, fadeUp, viewportOnce } from '../../utils/animations'
import SectionHeading from '../ui/SectionHeading'
import Card from '../ui/Card'
import StarRating from '../ui/StarRating'

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="What Our Customers Say"
          subtitle="Real experiences from travelers who chose Next Trip"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {testimonials.map((item) => (
            <motion.div key={item.id} variants={fadeUp}>
              <Card className="p-6 h-full flex flex-col" hover={false}>
                <Quote size={32} className="text-orange/30 mb-4" />
                <StarRating rating={item.rating} />
                <p className="text-gray-600 mt-4 mb-6 flex-1 leading-relaxed text-sm">
                  &ldquo;{item.review}&rdquo;
                </p>
                <div>
                  <p className="font-bold text-navy">{item.name}</p>
                  <p className="text-gray-500 text-sm">{item.location}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
