import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, Clock } from 'lucide-react'
import { serviceOptions } from '../../data/company'
import { getPhoneError, getEmailError } from '../../utils/validation'
import Button from './Button'

const initialForm = {
  name: '',
  phone: '',
  email: '',
  service: '',
  message: '',
}

export default function ContactForm({ idPrefix = 'contact', className = '' }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'phone') {
      const digits = value.replace(/\D/g, '').slice(0, 10)
      setForm((prev) => ({ ...prev, phone: digits }))
      if (errors.phone) {
        setErrors((prev) => ({ ...prev, phone: getPhoneError(digits) }))
      }
      return
    }

    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    if (name === 'phone') {
      setErrors((prev) => ({ ...prev, phone: getPhoneError(value) }))
    }
    if (name === 'email') {
      setErrors((prev) => ({ ...prev, email: getEmailError(value) }))
    }
  }

  const validate = () => {
    const nextErrors = {
      phone: getPhoneError(form.phone),
      email: getEmailError(form.email),
    }
    setErrors(nextErrors)
    return !nextErrors.phone && !nextErrors.email
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitted(true)
    setForm(initialForm)
    setErrors({})
    setTimeout(() => setSubmitted(false), 5000)
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border outline-none transition-colors focus:ring-2 ${
      errors[field]
        ? 'border-red-400 focus:border-red-400 focus:ring-red-200'
        : 'border-gray-200 focus:border-orange focus:ring-orange/20'
    }`
  const labelClass = 'block text-sm font-medium text-navy mb-1.5'
  const errorClass = 'text-red-500 text-xs mt-1'

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white rounded-2xl p-6 md:p-8 shadow-lg shadow-navy/10 space-y-4 ${className}`}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${idPrefix}-name`} className={labelClass}>
            Name
          </label>
          <input
            type="text"
            id={`${idPrefix}-name`}
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className={inputClass('name')}
            placeholder="Your full name"
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-phone`} className={labelClass}>
            Phone
          </label>
          <input
            type="tel"
            id={`${idPrefix}-phone`}
            name="phone"
            required
            inputMode="numeric"
            maxLength={10}
            value={form.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClass('phone')}
            placeholder="10-digit mobile number"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${idPrefix}-phone-error` : undefined}
          />
          {errors.phone && (
            <p id={`${idPrefix}-phone-error`} className={errorClass} role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-email`} className={labelClass}>
          Email
        </label>
        <input
          type="email"
          id={`${idPrefix}-email`}
          name="email"
          value={form.email}
          onChange={handleChange}
          onBlur={handleBlur}
          className={inputClass('email')}
          placeholder="your.email@example.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? `${idPrefix}-email-error` : undefined}
        />
        {errors.email && (
          <p id={`${idPrefix}-email-error`} className={errorClass} role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${idPrefix}-service`} className={labelClass}>
          Service Required
        </label>
        <select
          id={`${idPrefix}-service`}
          name="service"
          required
          value={form.service}
          onChange={handleChange}
          className={`${inputClass('service')} bg-white`}
        >
          <option value="">Select a service</option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-message`} className={labelClass}>
          Message
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          className={`${inputClass('message')} resize-none`}
          placeholder="Tell us about your travel plans..."
        />
      </div>

      <Button type="submit" size="lg" className="w-full">
        Send Inquiry
      </Button>

      <p className="flex items-start gap-2 text-sm text-gray-500 text-center justify-center">
        <Clock size={16} className="text-orange shrink-0 mt-0.5" />
        <span>
          Our team will reach out to you within the next 1 hour on your provided phone number.
        </span>
      </p>

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-3 rounded-xl"
          >
            <CheckCircle size={20} />
            <span className="font-medium text-sm">
              Thank you! We&apos;ll call you within 1 hour.
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  )
}
