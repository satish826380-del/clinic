import { useState } from 'react'
import ScrollReveal from './ScrollReveal'
import { clinic, departments } from '../data/clinicData'
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend, FiCheckCircle } from 'react-icons/fi'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', department: departments[0], date: '', message: '' })

  const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const onSubmit = (e) => {
    e.preventDefault()
    // Mock submit — in production wire to backend / email service
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ name: '', phone: '', email: '', department: departments[0], date: '', message: '' })
  }

  const info = [
    { Icon: FiMapPin, title: 'Visit Us', text: clinic.address },
    { Icon: FiPhone, title: 'Call Us', text: clinic.phone },
    { Icon: FiMail, title: 'Email Us', text: clinic.email },
    { Icon: FiClock, title: 'Timings', text: `${clinic.timings.weekdays} • ${clinic.timings.sunday} • ${clinic.timings.emergency}` }
  ]

  return (
    <section id="contact" className="relative bg-navy py-16 sm:py-28 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <ScrollReveal>
          <span className="text-xs uppercase tracking-[0.3em] text-gold">Get In Touch</span>
          <h2 className="mt-3 sm:mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Book Your <span className="italic text-gold">Consultation</span>.
          </h2>
          <p className="mt-4 sm:mt-5 max-w-md text-sm sm:text-base text-white/65">
            Reach out — our patient concierge will respond within one business hour.
          </p>

          <div className="mt-8 sm:mt-10 space-y-3 sm:space-y-5">
            {info.map(({ Icon, title, text }) => (
              <div key={title} className="flex items-start gap-3 sm:gap-4 rounded-xl sm:rounded-2xl border border-white/5 bg-navy-light/40 p-4 sm:p-5 transition hover:border-gold/30">
                <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-gold/10 text-gold">
                  <Icon size={16} />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] sm:text-xs uppercase tracking-widest text-white/50">{title}</div>
                  <div className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-white/85 break-words">{text}</div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <form onSubmit={onSubmit} className="rounded-2xl sm:rounded-3xl border border-white/10 bg-navy-light/60 p-5 sm:p-8 backdrop-blur-xl">
            <h3 className="font-display text-xl sm:text-2xl">Appointment Form</h3>
            <p className="mt-1 text-xs sm:text-sm text-white/60">Fill in the details — we'll confirm shortly.</p>

            <div className="mt-5 sm:mt-6 grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2">
              <Field label="Full Name" name="name" value={form.name} onChange={onChange} required />
              <Field label="Phone" name="phone" value={form.phone} onChange={onChange} required />
              <Field label="Email" name="email" type="email" value={form.email} onChange={onChange} className="sm:col-span-2" />
              <div>
                <Label>Department</Label>
                <select name="department" value={form.department} onChange={onChange} className={inputCls}>
                  {departments.map(d => <option key={d} className="bg-navy">{d}</option>)}
                </select>
              </div>
              <Field label="Preferred Date" name="date" type="date" value={form.date} onChange={onChange} />
              <div className="sm:col-span-2">
                <Label>Message</Label>
                <textarea name="message" rows={3} value={form.message} onChange={onChange} className={inputCls} placeholder="Tell us briefly about your concern..." />
              </div>
            </div>

            <button type="submit" className="group mt-5 sm:mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-medium text-navy hover:animate-glow">
              {submitted ? <><FiCheckCircle /> Request Received</> : <>Request Appointment <FiSend className="transition group-hover:translate-x-1" /></>}
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  )
}

const inputCls =
  'mt-1.5 sm:mt-2 w-full rounded-lg sm:rounded-xl border border-white/10 bg-navy/70 px-3 sm:px-4 py-2.5 sm:py-3 text-sm text-white placeholder-white/40 outline-none transition focus:border-gold/60'
const Label = ({ children }) => <label className="text-[10px] sm:text-xs uppercase tracking-widest text-white/60">{children}</label>
const Field = ({ label, className = '', ...rest }) => (
  <div className={className}>
    <Label>{label}</Label>
    <input className={inputCls} {...rest} />
  </div>
)
