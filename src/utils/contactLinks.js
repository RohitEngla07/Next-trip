import { contactInfo } from '../data/company'

const phone = contactInfo.phone

export const telLink = `tel:+91${phone}`
export const whatsappLink = `https://wa.me/91${phone}?text=${encodeURIComponent(
  'Hi, I would like to inquire about Next Trip travel services.',
)}`
