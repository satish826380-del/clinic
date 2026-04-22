import { useEffect, useState } from 'react'
import { FiArrowUpRight, FiMenu, FiPhone, FiX } from 'react-icons/fi'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#doctors', label: 'Doctors' },
  { href: '#testimonials', label: 'Stories' },
  { href: '#contact', label: 'Contact' }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
          scrolled || open
            ? 'border-white/10 bg-navy/70 py-3 backdrop-blur-xl'
            : 'border-transparent bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="section-frame flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-white/5 font-display text-lg">
              V
            </span>
            <span>
              <span className="block font-display text-xl leading-none sm:text-2xl">
                Vita<span className="italic text-gold">Care</span>
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.28em] text-white/45 sm:block">
                Concierge Clinic
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-sm font-medium text-white/78 transition hover:text-white"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a href="tel:+919876543210" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/80 transition hover:border-gold/40 hover:text-white">
              <FiPhone className="text-gold" /> +91 98765 43210
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-gold-light"
            >
              Reserve A Visit
            </a>
          </div>

          <button
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white shadow-[0_12px_32px_rgba(0,0,0,0.18)] transition hover:border-gold/40 hover:text-gold lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[90] lg:hidden" aria-hidden={!open}>
          <div
            className="absolute inset-0 bg-[#08110e]/92 backdrop-blur-md"
            onClick={() => setOpen(false)}
          />

          <div className="absolute inset-0 overflow-y-auto bg-[linear-gradient(180deg,#12231e_0%,#0a1411_100%)]">
            <div className="mx-auto flex min-h-full max-w-md flex-col px-5 pb-8 pt-5">
              <div className="flex items-center justify-between">
                <a href="#home" onClick={() => setOpen(false)} className="flex items-center gap-3 text-white">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-white/5 font-display text-lg">
                    V
                  </span>
                  <span>
                    <span className="block font-display text-2xl leading-none">
                      Vita<span className="italic text-gold">Care</span>
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.28em] text-white/45">
                      Concierge Clinic
                    </span>
                  </span>
                </a>

                <button
                  onClick={() => setOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white transition hover:border-gold/40 hover:text-gold"
                  aria-label="Close menu"
                >
                  <FiX size={20} />
                </button>
              </div>

              <div className="mt-8">
                <div className="text-[10px] uppercase tracking-[0.32em] text-gold/85">Navigation</div>
                <div className="mt-2 font-display text-5xl leading-none text-white">Menu</div>
              </div>

              <nav className="mt-8 space-y-3">
                {links.map((l, i) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between rounded-[1.5rem] border border-white/8 bg-white/[0.04] px-5 py-4 text-white transition hover:border-gold/30 hover:bg-white/[0.06]"
                    style={{ transitionDelay: `${i * 40}ms` }}
                  >
                    <span className="font-display text-[2rem] leading-none">{l.label}</span>
                    <FiArrowUpRight className="text-gold/75 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </nav>

              <div className="mt-8 rounded-[1.75rem] border border-gold/20 bg-gold/10 p-5">
                <div className="text-[10px] uppercase tracking-[0.28em] text-gold/80">Concierge Line</div>
                <a href="tel:+919876543210" className="mt-3 block font-display text-4xl leading-none text-white">
                  +91 98765 43210
                </a>
                <p className="mt-3 text-sm leading-6 text-white/65">
                  Private bookings, specialist routing, and same-day assistance.
                </p>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy transition hover:bg-gold-light"
                >
                  Reserve A Visit
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
