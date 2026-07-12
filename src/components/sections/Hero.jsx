import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { HERO_IMAGE } from '../../data/images'
import { trustBadges } from '../../data/company'
import { scrollToSection } from '../../utils/scrollTo'
import { fadeUp, floatAnimation } from '../../utils/animations'
import Button from '../ui/Button'
import ContactForm from '../ui/ContactForm'
import ContactCTAs from '../ui/ContactCTAs'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Scenic road trip landscape"
          className="w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/70 to-navy/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-32">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: headline & CTAs */}
          <div className="text-center lg:text-left">
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6"
            >
              Your Journey Begins with{' '}
              <span className="text-orange">Next Trip</span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ delay: 0.2 }}
              className="text-lg sm:text-xl text-white/90 max-w-xl mx-auto lg:mx-0 mb-8"
            >
              Reliable Car Rentals, Tour Packages, Hotel Bookings & Complete
              Travel Solutions.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6"
            >
              <Button size="lg" onClick={() => scrollToSection('fleet')}>
                Book a Car
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection('packages')}
              >
                View Packages
              </Button>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ delay: 0.35 }}
              className="mb-10"
            >
              <ContactCTAs variant="hero" className="justify-center lg:justify-start" />
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-2 gap-3 max-w-md mx-auto lg:mx-0"
            >
              {trustBadges.map((badge, index) => (
                <motion.div
                  key={badge}
                  animate={floatAnimation}
                  transition={{ ...floatAnimation.transition, delay: index * 0.5 }}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-xl px-3 py-2.5 border border-white/20"
                >
                  <Check size={16} className="text-orange shrink-0" />
                  <span className="text-white text-xs sm:text-sm font-medium">
                    {badge}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: contact form */}
          <motion.div
            id="contact"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.4 }}
            className="w-full max-w-md mx-auto lg:max-w-none lg:ml-auto"
          >
            <div className="mb-4 text-center lg:text-left">
              <h2 className="text-xl font-bold text-white">Get a Free Quote</h2>
              <p className="text-white/70 text-sm mt-1">
                Fill in your details and we&apos;ll get back to you quickly
              </p>
            </div>
            <ContactForm idPrefix="hero" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
