import { Share2, Camera, MessageCircle, Phone, Mail, MapPin } from 'lucide-react'
import { footerQuickLinks, footerServices } from '../../data/navigation'
import { contactInfo } from '../../data/company'
import { scrollToSection } from '../../utils/scrollTo'
import { telLink, whatsappLink } from '../../utils/contactLinks'
import ContactCTAs from '../ui/ContactCTAs'

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              NEXT <span className="text-orange">TRIP</span>
            </h3>
            <p className="text-white/70 leading-relaxed">
              Your trusted travel partner in Indore. Premium car rentals, tour
              packages, and complete travel solutions for unforgettable journeys.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                aria-label="Facebook"
                className="p-2 rounded-full bg-white/10 hover:bg-orange transition-colors"
              >
                <Share2 size={20} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="p-2 rounded-full bg-white/10 hover:bg-orange transition-colors"
              >
                <Camera size={20} />
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2 rounded-full bg-white/10 hover:bg-[#25D366] transition-colors"
              >
                <MessageCircle size={20} />
              </a>
            </div>
            <ContactCTAs variant="inline" className="mt-4" />
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange">Quick Links</h4>
            <ul className="space-y-3">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/70 hover:text-orange transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange">Services</h4>
            <ul className="space-y-3">
              {footerServices.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/70 hover:text-orange transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange">Contact</h4>
            <ul className="space-y-3 text-white/70">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-orange mt-1 shrink-0" />
                <a href={telLink} className="hover:text-orange transition-colors">
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-orange mt-1 shrink-0" />
                <a href={`mailto:${contactInfo.email}`} className="hover:text-orange transition-colors break-all">
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-orange mt-1 shrink-0" />
                <span>{contactInfo.address.join(' ')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/50 text-sm">
          © 2026 Next Trip. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
