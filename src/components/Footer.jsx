import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import { clinic, services } from '../data/clinicData'

export default function Footer() {
  const quick = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Doctors', href: '#doctors' },
    { label: 'Stories', href: '#testimonials' },
    { label: 'Contact', href: '#contact' }
  ]

  return (
    <footer className="relative border-t border-white/8 bg-navy-dark text-white/70">
      <div className="section-frame grid grid-cols-2 gap-8 py-12 sm:gap-12 sm:py-20 md:grid-cols-2 lg:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <h3 className="font-display text-2xl text-white sm:text-3xl">
            Vita<span className="italic text-gold">Care</span>
          </h3>
          <p className="mt-4 text-sm leading-7">
            A premium multi-specialty clinic redefining healthcare with compassion, precision, and a calm, private atmosphere.
          </p>
          <div className="mt-6 flex gap-3">
            {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map((I, i) => (
              <a key={i} href="#" className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:border-gold hover:text-gold sm:h-9 sm:w-9">
                <I size={13} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg text-white">Quick Links</h4>
          <ul className="mt-5 space-y-2 text-sm">
            {quick.map((q) => (
              <li key={q.label}>
                <a href={q.href} className="transition hover:text-gold">{q.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-white">Services</h4>
          <ul className="mt-5 space-y-2 text-sm">
            {services.map((s) => <li key={s.title} className="transition hover:text-gold">{s.title}</li>)}
          </ul>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <h4 className="font-display text-lg text-white">Reach Us</h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li>{clinic.address}</li>
            <li><a href={`tel:${clinic.phone}`} className="transition hover:text-gold">{clinic.phone}</a></li>
            <li><a href={`mailto:${clinic.email}`} className="break-all transition hover:text-gold">{clinic.email}</a></li>
            <li className="text-xs text-white/50">{clinic.timings.emergency}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 px-4 py-4 text-center text-[10px] text-white/40 sm:py-5 sm:text-xs">
        © {new Date().getFullYear()} VitaCare Clinic. All rights reserved. Crafted with care.
      </div>
    </footer>
  )
}
