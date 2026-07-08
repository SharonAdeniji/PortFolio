import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, Linkedin, Mail, CheckCircle2 } from 'lucide-react'
import { useToastStore } from '@/components/Toast'
import { API_URL } from '@/config/api'

type FormData = {
  name: string
  email: string
  subject: string
  message: string
}

type SocialLink = {
  icon: React.ReactNode
  platform: string
  handle: string
  url: string
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    icon: <Github size={20} />,
    platform: 'GitHub',
    handle: 'SharonAdeniji',
    url: 'https://github.com/SharonAdeniji',
  },
  {
    icon: <Linkedin size={20} />,
    platform: 'LinkedIn',
    handle: 'sharon-adeniji-8b5148346',
    url: 'https://l.instagram.com/?u=https%3A%2F%2Fwww.linkedin.com%2Fin%2Fsharon-adeniji-8b5148346%3Futm_source%3Dshare%26utm_campaign%3Dshare_via%26utm_content%3Dprofile%26utm_medium%3Dandroid_app%26fbclid%3DPAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGngLsZ6Jzj20h8791SBJ5cGI9XSlxeuDJuuUA9fxWqkTD5hqSMZyolSXRNjBw_aem_XUL4JLRhMkU3lnZvrrEXfQ&e=AT5FM32rF_Vlm1D-o7_UweZWVxS3dHfHLO2m471aTbsjm5zb9KdIxmq1r03ODd_a90bL2N9gmmscbaWVrFyWKGq-6qxHoSWcG3g1GRiVGQ',
  },
  {
    icon: <Mail size={20} />,
    platform: 'Email',
    handle: 'sharonadeniji06@gmail.com',
    url: 'https://mail.google.com/mail/?view=cm&fs=1&to=sharonadeniji06@gmail.com',
  },
]

export default function ContactApp() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const addToast = useToastStore((state) => state.addToast)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const send = async () => {
      try {
        const res = await fetch(`${API_URL}/messages`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })

        if (!res.ok) throw new Error('Failed to send message')

        addToast('Message sent! I\'ll get back to you soon.', 'success')
        setIsSubmitted(true)
        setTimeout(() => {
          setFormData({ name: '', email: '', subject: '', message: '' })
          setIsSubmitted(false)
        }, 3000)
      } catch (err) {
        console.error(err)
        addToast('Failed to send message. Please try again or email directly.', 'error')
        // fallback: open user's mail client prefilled
        const mailto = `https://mail.google.com/mail/?view=cm&fs=1&to=sharonadeniji06@gmail.com&su=${encodeURIComponent(
          formData.subject || 'Message from portfolio'
        )}&body=${encodeURIComponent(formData.message)}`
        window.open(mailto, '_blank', 'noopener')
      }
    }

    send()
  }

  return (
    <div className="flex h-full bg-cream">
      {/* Sidebar */}
      <div className="w-56 bg-parchment border-r border-stone border-opacity-20 flex flex-col overflow-y-auto">
        {/* Profile Card */}
        <div className="p-6 border-b border-stone border-opacity-20">
          <div
            className="w-20 h-20 rounded-full bg-stone bg-opacity-10 border-3 border-clay flex items-center justify-center mx-auto mb-4"
          >
            <span className="text-stone text-xs font-mono">Avatar</span>
          </div>
          <h3 className="font-display text-lg font-bold text-soil text-center mb-1">Sharon</h3>
          <p className="font-mono text-xs text-stone text-center">Developer & Photographer</p>
        </div>

        {/* Social Links */}
        <div className="flex-1 p-4">
          <div className="space-y-1 mb-6">
            {SOCIAL_LINKS.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-3 py-2.5 hover:bg-sand hover:bg-opacity-50 rounded-lg transition-colors group"
              >
                <span className="text-clay group-hover:text-terracotta transition-colors">{link.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-mono text-soil font-semibold">{link.platform}</p>
                  <p className="text-xs text-stone truncate">{link.handle}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Availability */}
          <div className="flex items-center gap-2 px-3 py-3 bg-moss bg-opacity-10 rounded-lg border border-moss border-opacity-20">
            <div className="w-2.5 h-2.5 rounded-full bg-moss animate-pulse" />
            <p className="font-mono text-xs text-moss">Open to opportunities</p>
          </div>
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 p-8 overflow-y-auto">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              className="max-w-md"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <h1 className="font-display text-3xl font-bold text-soil mb-2">Send a Message</h1>
              <p className="font-body text-sm text-stone mb-8">I usually respond within 24 hours</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-xs font-mono text-stone mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-sand border border-bark rounded-lg font-mono text-sm text-soil placeholder-stone placeholder-opacity-50 focus:outline-none focus:border-clay transition-colors"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-mono text-stone mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-sand border border-bark rounded-lg font-mono text-sm text-soil placeholder-stone placeholder-opacity-50 focus:outline-none focus:border-clay transition-colors"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-mono text-stone mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="What's this about?"
                    className="w-full px-4 py-3 bg-sand border border-bark rounded-lg font-mono text-sm text-soil placeholder-stone placeholder-opacity-50 focus:outline-none focus:border-clay transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-mono text-stone mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Your message here..."
                    rows={6}
                    className="w-full px-4 py-3 bg-sand border border-bark rounded-lg font-mono text-sm text-soil placeholder-stone placeholder-opacity-50 focus:outline-none focus:border-clay transition-colors resize-vertical"
                  />
                </div>

                {/* Send Button */}
                <motion.button
                  type="submit"
                  className="w-full h-12 bg-bark text-cream font-mono text-sm font-bold rounded-lg hover:bg-terracotta transition-colors mt-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message →
                </motion.button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              className="max-w-md flex flex-col items-center justify-center text-center py-12"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
              >
                <CheckCircle2 size={64} className="text-moss mb-4 mx-auto" />
              </motion.div>
              <h2 className="font-display text-3xl font-bold text-soil mb-2">Message Sent!</h2>
              <p className="font-body text-sm text-stone mb-1">
                Thanks for reaching out. I'll get back to you soon.
              </p>
              <p className="font-mono text-xs text-stone">Check your email for updates.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

