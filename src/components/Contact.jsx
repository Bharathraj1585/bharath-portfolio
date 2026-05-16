import { useEffect, useRef, useState } from 'react'

const contactInfo = [
  {
    icon: '📧',
    label: 'Email',
    value: 'bharathraj37962@gmail.com',
    href: 'mailto:bharathraj37962@gmail.com',
    color: 'from-indigo-500 to-blue-500',
    border: 'hover:border-indigo-500/40',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/raju-bharath',
    href: 'https://www.linkedin.com/in/raju-bharath-4b8214358',
    color: 'from-blue-500 to-cyan-500',
    border: 'hover:border-blue-500/40',
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'github.com/Bharathraj1585',
    href: 'https://github.com/Bharathraj1585',
    color: 'from-gray-500 to-gray-400',
    border: 'hover:border-gray-500/40',
  },
]

const initialForm = { name: '', email: '', subject: '', message: '' }
const initialErrors = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState(initialErrors)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [touched, setTouched] = useState({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const validate = (data) => {
    const errs = { name: '', email: '', subject: '', message: '' }
    if (!data.name.trim()) errs.name = 'Name is required'
    else if (data.name.trim().length < 2) errs.name = 'Name must be at least 2 characters'

    if (!data.email.trim()) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = 'Enter a valid email address'

    if (!data.subject.trim()) errs.subject = 'Subject is required'
    else if (data.subject.trim().length < 3) errs.subject = 'Subject must be at least 3 characters'

    if (!data.message.trim()) errs.message = 'Message is required'
    else if (data.message.trim().length < 10) errs.message = 'Message must be at least 10 characters'

    return errs
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (touched[name]) {
      const errs = validate({ ...form, [name]: value })
      setErrors(prev => ({ ...prev, [name]: errs[name] }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    const errs = validate(form)
    setErrors(prev => ({ ...prev, [name]: errs[name] }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true, subject: true, message: true })
    const errs = validate(form)
    setErrors(errs)

    if (Object.values(errs).some(Boolean)) return

    setStatus('sending')
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500))
    setStatus('success')
    setForm(initialForm)
    setTouched({})
    setTimeout(() => setStatus('idle'), 4000)
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl glass border text-white text-sm placeholder-gray-500 transition-all duration-300 focus:outline-none focus:ring-2 ${
      errors[field] && touched[field]
        ? 'border-red-500/50 focus:ring-red-500/30 focus:border-red-500/50'
        : 'border-white/10 focus:ring-indigo-500/30 focus:border-indigo-500/50 hover:border-white/20'
    }`

  return (
    <section id="contact" className="section-padding relative z-10" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-indigo-400 font-semibold text-sm tracking-widest uppercase mb-3">Get In Touch</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Contact <span className="gradient-text">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto" />
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left - Contact info */}
          <div className={`lg:col-span-2 transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <h3 className="text-xl font-bold text-white mb-6">Let's talk</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              I'm currently open to new opportunities and collaborations. Whether you have a question,
              a project idea, or just want to say hi — my inbox is always open!
            </p>

            <div className="space-y-4">
              {contactInfo.map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 glass rounded-xl p-4 border border-white/5 ${item.border} transition-all duration-300 hover:-translate-y-0.5 group`}
                >
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center text-lg flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide">{item.label}</div>
                    <div className="text-white text-sm font-medium mt-0.5 group-hover:text-indigo-300 transition-colors">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social links */}
            <div className="mt-8">
              <p className="text-gray-500 text-xs uppercase tracking-widest mb-4">Follow me</p>
              <div className="flex gap-3">
                <a
                  href="https://github.com/Bharathraj1585"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 glass rounded-lg border border-white/10 hover:border-gray-500/50 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:-translate-y-0.5"
                  aria-label="GitHub"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/raju-bharath-4b8214358"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 glass rounded-lg border border-white/10 hover:border-blue-500/50 flex items-center justify-center text-gray-400 hover:text-blue-400 transition-all duration-300 hover:-translate-y-0.5"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right - Contact form */}
          <div className={`lg:col-span-3 transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <form onSubmit={handleSubmit} noValidate className="glass rounded-2xl p-6 sm:p-8 border border-white/5">
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                    Your Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Bharath"
                    className={inputClass('name')}
                    autoComplete="name"
                  />
                  {errors.name && touched.name && (
                    <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="you@example.com"
                    className={inputClass('email')}
                    autoComplete="email"
                  />
                  {errors.email && touched.email && (
                    <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="mb-5">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                  Subject <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Project collaboration, job opportunity..."
                  className={inputClass('subject')}
                />
                {errors.subject && touched.subject && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mb-6">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Tell me about your project or just say hello..."
                  rows={5}
                  className={`${inputClass('message')} resize-none`}
                />
                <div className="flex items-start justify-between mt-1.5">
                  {errors.message && touched.message ? (
                    <p className="text-xs text-red-400 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.message}
                    </p>
                  ) : <span />}
                  <span className="text-xs text-gray-600">{form.message.length}/500</span>
                </div>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                  status === 'success'
                    ? 'bg-green-600 text-white cursor-default'
                    : status === 'sending'
                    ? 'bg-indigo-700 text-white cursor-wait'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white hover:-translate-y-0.5 shadow-lg hover:shadow-indigo-500/30'
                }`}
              >
                {status === 'sending' && (
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                )}
                {status === 'success' && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {status === 'idle' && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                )}
                {status === 'idle' && 'Send Message'}
                {status === 'sending' && 'Sending...'}
                {status === 'success' && 'Message Sent!'}
              </button>

              {status === 'success' && (
                <p className="text-center text-green-400 text-sm mt-3 animate-fade-in">
                  Thanks for reaching out! I'll get back to you soon. 🎉
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
