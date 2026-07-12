/** Returns true if phone contains exactly 10 digits */
export function isValidPhone(phone) {
  return /^\d{10}$/.test(phone.replace(/\D/g, ''))
}

/** Returns true for a standard email format (no spaces) */
export function isValidEmail(email) {
  if (!email.trim()) return true
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export function getPhoneError(phone) {
  const digits = phone.replace(/\D/g, '')
  if (!digits) return 'Phone number is required'
  if (digits.length !== 10) return 'Phone number must be exactly 10 digits'
  return ''
}

export function getEmailError(email) {
  if (!email.trim()) return ''
  if (/\s/.test(email)) return 'Email cannot contain spaces'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return 'Please enter a valid email address'
  }
  return ''
}
