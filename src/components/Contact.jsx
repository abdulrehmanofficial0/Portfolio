import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { FaPaperPlane, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaCopy } from 'react-icons/fa'
import SectionHeading from './SectionHeading'
import Toast from './Toast'
import { socials } from '../constants/socials'

// To enable real email delivery, create a free account at emailjs.com and
// replace these three values with your own Service ID, Template ID and Public Key.
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

export default function Contact() {
  const formRef = useRef(null)
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = (type, message) => {
    setToast({ type, message })
    setTimeout(() => setToast(null), 4000)
  }

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = 'Please enter your name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Please enter a valid email'
    if (!values.subject.trim()) next.subject = 'Please add a subject'
    if (!values.message.trim() || values.message.trim().length < 10)
      next.message = 'Message should be at least 10 characters'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSending(true)
    try {
      if (EMAILJS_SERVICE_ID.startsWith('YOUR_')) {
        // EmailJS credentials haven't been configured yet — simulate success in dev.
        await new Promise((res) => setTimeout(res, 900))
      } else {
        await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      }
      showToast('success', 'Message sent! I\u2019ll get back to you soon.')
      setValues({ name: '', email: '', subject: '', message: '' })
    } catch {
      showToast('error', 'Something went wrong. Please try again or email me directly.')
    } finally {
      setSending(false)
    }
  }

  const copyEmail = () => {
    navigator.clipboard.writeText('abdullrehmanansari176@gmail.com')
    showToast('success', 'Email copied to clipboard')
  }

  return (
    <section id="contact" className="py-28 px-5 sm:px-8 max-w-6xl mx-auto">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something together"
        description="Have a project, internship, or just want to say hi? My inbox is open."
      />

      <Toast toast={toast} />

      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <div className="glass rounded-2xl p-5 flex items-center gap-4">
            <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white shrink-0">
              <FaMapMarkerAlt />
            </span>
            <div>
              <p className="text-xs font-mono text-ink-400 uppercase">Location</p>
              <p className="text-sm mt-0.5">Lahore, Pakistan</p>
            </div>
          </div>
          <div className="glass rounded-2xl p-5 flex items-center gap-4">
            <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white shrink-0">
              <FaPhoneAlt />
            </span>
            <div>
              <p className="text-xs font-mono text-ink-400 uppercase">Phone</p>
              <p className="text-sm mt-0.5">+92 300 1850695</p>
            </div>
          </div>
          <div className="glass rounded-2xl p-5 flex items-center gap-4">
            <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-white shrink-0">
              <FaEnvelope />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-mono text-ink-400 uppercase">Email</p>
              <p className="text-sm mt-0.5 break-all">abdullrehmanansari176@gmail.com</p>
            </div>
            <button
              onClick={copyEmail}
              aria-label="Copy email address"
              className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-ink-400 hover:text-neon-blue transition-colors"
            >
              <FaCopy size={14} />
            </button>
          </div>

          <div className="flex gap-3 pt-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="w-11 h-11 rounded-full glass flex items-center justify-center hover:text-neon-blue hover:shadow-neon transition-all"
              >
                <Icon />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="glass rounded-3xl p-7 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="text-xs font-mono text-ink-400 uppercase">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                aria-invalid={!!errors.name}
                className="w-full mt-1.5 px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-neon-blue focus:outline-none text-sm"
              />
              {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="text-xs font-mono text-ink-400 uppercase">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                aria-invalid={!!errors.email}
                className="w-full mt-1.5 px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-neon-blue focus:outline-none text-sm"
              />
              {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="text-xs font-mono text-ink-400 uppercase">Subject</label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={values.subject}
              onChange={handleChange}
              aria-invalid={!!errors.subject}
              className="w-full mt-1.5 px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-neon-blue focus:outline-none text-sm"
            />
            {errors.subject && <p className="text-xs text-red-400 mt-1">{errors.subject}</p>}
          </div>

          <div>
            <label htmlFor="message" className="text-xs font-mono text-ink-400 uppercase">Message</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={values.message}
              onChange={handleChange}
              aria-invalid={!!errors.message}
              className="w-full mt-1.5 px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-neon-blue focus:outline-none text-sm resize-none"
            />
            {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={sending}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-medium shadow-neon hover:shadow-neon-purple transition-shadow disabled:opacity-60"
          >
            <FaPaperPlane /> {sending ? 'Sending...' : 'Send Message'}
          </button>
        </motion.form>
      </div>
    </section>
  )
}
