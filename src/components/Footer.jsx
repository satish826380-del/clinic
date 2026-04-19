import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa'
import { services, clinic } from '../data/clinicData'

export default function Footer() {
  const quick = ['Home', 'About', 'Services', 'Doctors', 'Stories', 'Contact']
  return (
    <footer className="relative border-t border-gold/10 bg-navy-dark text-white/70">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 sm:gap-12 px-4 sm:px-6 py-12 sm:py-20 md:grid-cols-2 lg:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <h3 className="font-display text-xl sm:text-2xl text-white">
            Vita<span className="italic text-gold">Care</span>
          </h3>
          <p className="mt-3 sm:mt-4 text-xs sm:text-sm leading-relaxed">
            A premium multi-specialty clinic redefining healthcare with compassion, precision and world-class infrastructure.
          </p>
          <div className="mt-5 sm:mt-6 flex gap-3">
            {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map((I, i) => (
              <a key={i} href="#" className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:border-gold hover:text-gold">
                <I size={13} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-base sm:text-lg text-white">Quick Links</h4>
          <ul className="mt-3 sm:mt-5 space-y-2 text-xs sm:text-sm">
            {quick.map(q => (
              <li key={q}>
                <a href={`#${q.toLowerCase()}`} className="transition hover:text-gold">{q}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base sm:text-lg text-white">Services</h4>
          <ul className="mt-3 sm:mt-5 space-y-2 text-xs sm:text-sm">
            {services.map(s => <li key={s.title} className="transition hover:text-gold">{s.title}</li>)}
          </ul>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <h4 className="font-display text-base sm:text-lg text-white">Reach Us</h4>
          <ul className="mt-3 sm:mt-5 space-y-2 sm:space-y-3 text-xs sm:text-sm">
            <li>{clinic.address}</li>
            <li><a href={`tel:${clinic.phone}`} className="transition hover:text-gold">{clinic.phone}</a></li>
            <li><a href={`mailto:${clinic.email}`} className="transition hover:text-gold break-all">{clinic.email}</a></li>
            <li className="text-[10px] sm:text-xs text-white/50">{clinic.timings.emergency}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-4 sm:py-5 text-center text-[10px] sm:text-xs text-white/40 px-4">
        © {new Date().getFullYear()} VitaCare Clinic. All rights reserved. Crafted with care.
      </div>
    </footer>
  )
}
