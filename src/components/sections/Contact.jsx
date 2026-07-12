import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, User } from 'lucide-react'
import { contactInfo } from '../../data/company'
import { telLink } from '../../utils/contactLinks'
import { fadeUp, viewportOnce } from '../../utils/animations'
import SectionHeading from '../ui/SectionHeading'
import ContactCTAs from '../ui/ContactCTAs'

export default function Contact() {
  return (
    <section id="contact-details" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Contact Us"
          subtitle="Reach out to us directly — we're here to help plan your next trip"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <div className="bg-navy rounded-2xl p-8 md:p-10 text-white">
            <h3 className="text-2xl font-bold mb-8">{contactInfo.companyName}</h3>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-4">
                <User size={20} className="text-orange mt-1 shrink-0" />
                <div>
                  <p className="text-white/60 text-sm">Contact Person</p>
                  <p className="font-medium">{contactInfo.contactPerson}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone size={20} className="text-orange mt-1 shrink-0" />
                <div>
                  <p className="text-white/60 text-sm">Phone</p>
                  <a
                    href={telLink}
                    className="font-medium hover:text-orange transition-colors"
                  >
                    {contactInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail size={20} className="text-orange mt-1 shrink-0" />
                <div>
                  <p className="text-white/60 text-sm">Email</p>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="font-medium hover:text-orange transition-colors break-all"
                  >
                    {contactInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin size={20} className="text-orange mt-1 shrink-0" />
                <div>
                  <p className="text-white/60 text-sm">Address</p>
                  <p className="font-medium leading-relaxed">
                    {contactInfo.address.map((line, i) => (
                      <span key={i}>
                        {line}
                        {i < contactInfo.address.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </div>

            <ContactCTAs variant="inline" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
