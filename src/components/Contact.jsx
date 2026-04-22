import { useState } from 'react'
import ScrollReveal from './ScrollReveal'
import { clinic, departments } from '../data/clinicData'
import { FiCheckCircle, FiClock, FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', department: departments[0], date: '', message: '' })

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const onSubmit = (e) => {
    e.preventDefault()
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
    <section id="contact" className="section-wash relative bg-navy py-20 text-white sm:py-28">
      <div className="section-frame grid grid-cols-1 gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
        <ScrollReveal>
          <span className="eyebrow">Get In Touch</span>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Reserve a visit that feels
            <br />
            <span className="italic text-gold">considered from the first call.</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-8 text-white/65">
            Reach out and our patient concierge will respond within one business hour to coordinate the right doctor, date, and department.
          </p>

          <div className="mt-8 space-y-3 sm:mt-10 sm:space-y-4">
            {info.map(({ Icon, title, text }) => (
              <div key={title} className="luxury-card flex items-start gap-3 p-4 sm:gap-4 sm:p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold sm:h-11 sm:w-11">
                  <Icon size={16} />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-[0.24em] text-white/50 sm:text-xs">{title}</div>
                  <div className="mt-1 break-words text-xs text-white/85 sm:text-sm">{text}</div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <form onSubmit={onSubmit} className="luxury-card rounded-[2rem] p-6 sm:p-8">
            <h3 className="font-display text-3xl">Appointment Form</h3>
            <p className="mt-2 text-sm text-white/60">Fill in the details and we’ll confirm shortly.</p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Full Name" name="name" value={form.name} onChange={onChange} required />
              <Field label="Phone" name="phone" value={form.phone} onChange={onChange} required />
              <Field label="Email" name="email" type="email" value={form.email} onChange={onChange} className="sm:col-span-2" />
              <div>
                <Label>Department</Label>
                <select name="department" value={form.department} onChange={onChange} className={inputCls}>
                  {departments.map((d) => <option key={d} className="bg-navy">{d}</option>)}
                </select>
              </div>
              <Field label="Preferred Date" name="date" type="date" value={form.date} onChange={onChange} />
              <div className="sm:col-span-2">
                <Label>Message</Label>
                <textarea name="message" rows={3} value={form.message} onChange={onChange} className={inputCls} placeholder="Tell us briefly about your concern..." />
              </div>
            </div>

            <button type="submit" className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-navy sm:w-auto">
              {submitted ? <><FiCheckCircle /> Request Received</> : <>Request Appointment <FiSend className="transition group-hover:translate-x-1" /></>}
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  )
}

const inputCls =
  'mt-2 w-full rounded-xl border border-white/10 bg-navy/70 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition focus:border-gold/60'
const Label = ({ children }) => <label className="text-[10px] uppercase tracking-[0.24em] text-white/60 sm:text-xs">{children}</label>
const Field = ({ label, className = '', ...rest }) => (
  <div className={className}>
    <Label>{label}</Label>
    <input className={inputCls} {...rest} />
  </div>
)
