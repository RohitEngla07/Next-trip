import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import { useScrollPosition } from '../../hooks/useScrollPosition'
import { scrollToSection } from '../../utils/scrollTo'
import ContactCTAs from '../ui/ContactCTAs'

export default function Navbar() {
  const scrolled = useScrollPosition(80)
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (href) => {
    scrollToSection(href)
    setMobileOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="text-xl md:text-2xl font-bold tracking-wide focus:outline-none focus:ring-2 focus:ring-orange rounded"
            aria-label="Next Trip - Go to home"
          >
            <span className={scrolled ? 'text-white' : 'text-white'}>
              NEXT{' '}
              <span className="text-orange">TRIP</span>
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-white/90 hover:text-orange transition-colors text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange rounded"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-white p-2 focus:outline-none focus:ring-2 focus:ring-orange rounded"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="lg:hidden fixed inset-y-0 right-0 w-72 bg-navy/98 backdrop-blur-lg shadow-2xl z-50 pt-20 px-6"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-white text-lg font-medium py-2 text-left hover:text-orange transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <ContactCTAs variant="inline" className="mt-4" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </header>
  )
}
