import { Phone, MessageCircle } from 'lucide-react'
import { telLink, whatsappLink } from '../../utils/contactLinks'

const baseClass =
  'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2'

const variants = {
  hero: {
    wrapper: 'flex flex-col sm:flex-row gap-3',
    call: `${baseClass} px-6 py-3 rounded-xl bg-white text-navy hover:bg-white/90 focus:ring-white text-base`,
    whatsapp: `${baseClass} px-6 py-3 rounded-xl bg-[#25D366] text-white hover:bg-[#1fb855] focus:ring-[#25D366] text-base`,
  },
  navbar: {
    wrapper: 'hidden lg:flex items-center gap-2',
    call: `${baseClass} p-2 rounded-lg text-white hover:bg-white/10 focus:ring-orange`,
    whatsapp: `${baseClass} p-2 rounded-lg text-white hover:bg-white/10 focus:ring-[#25D366]`,
  },
  inline: {
    wrapper: 'flex flex-col sm:flex-row gap-3 mt-6',
    call: `${baseClass} px-5 py-3 rounded-xl bg-orange text-white hover:bg-orange-dark focus:ring-orange flex-1`,
    whatsapp: `${baseClass} px-5 py-3 rounded-xl bg-[#25D366] text-white hover:bg-[#1fb855] focus:ring-[#25D366] flex-1`,
  },
  floating: {
    wrapper: 'flex gap-2',
    call: `${baseClass} flex-1 py-3 rounded-xl bg-orange text-white hover:bg-orange-dark focus:ring-orange text-sm`,
    whatsapp: `${baseClass} flex-1 py-3 rounded-xl bg-[#25D366] text-white hover:bg-[#1fb855] focus:ring-[#25D366] text-sm`,
  },
}

export default function ContactCTAs({ variant = 'inline', className = '' }) {
  const styles = variants[variant]
  const showLabels = variant !== 'navbar'

  return (
    <div className={`${styles.wrapper} ${className}`}>
      <a
        href={telLink}
        className={styles.call}
        aria-label="Call Next Trip"
      >
        <Phone size={variant === 'navbar' ? 20 : 18} />
        {showLabels && <span>Call Now</span>}
      </a>
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.whatsapp}
        aria-label="WhatsApp Next Trip"
      >
        <MessageCircle size={variant === 'navbar' ? 20 : 18} />
        {showLabels && <span>WhatsApp</span>}
      </a>
    </div>
  )
}
