import { Check } from 'lucide-react'
import { ABOUT_IMAGE } from '../../data/images'
import ScrollReveal from '../ui/ScrollReveal'
import LazyImage from '../ui/LazyImage'

const tripTypes = [
  'Family Vacation',
  'Honeymoon',
  'Business Trip',
  'Religious Tour',
  'International Holiday',
]

const features = [
  'Transparent Pricing',
  'Personalized Planning',
  '24×7 Customer Support',
  'Comfortable Vehicles',
  'Experienced Drivers',
]

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy text-center mb-4">
            Welcome to Next Trip
          </h2>
          <div className="w-20 h-1 bg-orange mx-auto mb-16 rounded-full" />
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <ScrollReveal>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Next Trip, we believe every journey should be simple,
              comfortable, and unforgettable. Our mission is to provide reliable
              travel solutions with exceptional customer service.
            </p>

            <p className="text-gray-700 font-medium mb-4">
              Whether you&apos;re planning:
            </p>
            <ul className="space-y-2 mb-8">
              {tripTypes.map((type) => (
                <li key={type} className="flex items-center gap-3 text-gray-600">
                  <span className="w-2 h-2 bg-orange rounded-full shrink-0" />
                  {type}
                </li>
              ))}
            </ul>

            <p className="text-gray-600 mb-4">
              our experienced team ensures everything is hassle-free.
            </p>

            <p className="text-gray-700 font-medium mb-4">We provide:</p>
            <ul className="space-y-3 mb-8">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-gray-600">
                  <Check size={18} className="text-orange shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <blockquote className="border-l-4 border-orange pl-6 italic text-navy text-lg font-medium">
              &ldquo;We don&apos;t just book journeys—we create memories.&rdquo;
            </blockquote>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-navy/20">
              <LazyImage
                src={ABOUT_IMAGE}
                alt="Travel planning and exploration"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/30 to-transparent" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
