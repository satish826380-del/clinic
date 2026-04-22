import { useEffect, useState, useCallback } from 'react'
import { FiArrowUpRight, FiHome, FiMic, FiMenu, FiPhone, FiSettings, FiUser, FiUsers, FiX, FiCalendar } from 'react-icons/fi'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#doctors', label: 'Doctors' },
  { href: '#testimonials', label: 'Stories' },
  { href: '#contact', label: 'Contact' }
]

const mobileItems = [
  { ...links[0], Icon: FiHome, desc: 'Welcome' },
  { ...links[1], Icon: FiUser, desc: 'Our story' },
  { ...links[2], Icon: FiSettings, desc: 'What we offer' },
  { ...links[3], Icon: FiUsers, desc: 'Meet the team' },
  { ...links[4], Icon: FiMic, desc: 'Patient voices' },
  { ...links[5], Icon: FiPhone, desc: 'Get in touch' }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeHash, setActiveHash] = useState('#home')
  // Controls the staggered animation of items after drawer opens
  const [showItems, setShowItems] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const setHash = () => setActiveHash(window.location.hash || '#home')
    setHash()
    window.addEventListener('hashchange', setHash)
    return () => window.removeEventListener('hashchange', setHash)
  }, [])

  // Stagger animation trigger
  useEffect(() => {
    if (open) {
      const t = setTimeout(() => setShowItems(true), 80)
      return () => clearTimeout(t)
    } else {
      setShowItems(false)
    }
  }, [open])

  const closeMenu = useCallback(() => setOpen(false), [])

  return (
    <>
      {/* ── Desktop + Mobile Header Bar ── */}
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          open
            ? 'pointer-events-none opacity-0 lg:pointer-events-auto lg:opacity-100'
            : scrolled
              ? 'border-white/10 bg-navy py-3'
              : 'border-transparent bg-transparent py-4 sm:py-5'
        } max-lg:border-white/10 max-lg:bg-navy max-lg:py-3`}
      >
        <div className="section-frame flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-[#162620] font-display text-lg">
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
            <a href="tel:+919876543210" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#162620] px-4 py-2 text-sm text-white/80 transition hover:border-gold/40 hover:text-white">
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
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#162620] text-white shadow-[0_12px_32px_rgba(0,0,0,0.18)] transition hover:border-gold/40 hover:text-gold lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <FiMenu size={20} />
          </button>
        </div>
      </header>

      {/* ── Premium Full-Screen Mobile Drawer ── */}
      <div
        className={`fixed inset-0 z-[9999] lg:hidden transition-all duration-500 ${
          open ? 'visible' : 'invisible'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background: 'linear-gradient(135deg, rgba(16,32,27,0.97), rgba(10,20,17,0.98))',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)'
          }}
          onClick={closeMenu}
        />

        {/* Decorative gradient orbs */}
        <div
          className={`pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full transition-all duration-700 ${
            open ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}
          style={{ background: 'radial-gradient(circle, rgba(197,164,109,0.15) 0%, transparent 70%)' }}
        />
        <div
          className={`pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full transition-all duration-700 delay-100 ${
            open ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}
          style={{ background: 'radial-gradient(circle, rgba(136,183,170,0.12) 0%, transparent 70%)' }}
        />

        {/* Drawer Content */}
        <div
          className={`relative z-10 flex h-full flex-col px-6 pt-5 pb-8 transition-all duration-500 ${
            open ? 'translate-y-0 opacity-100' : '-translate-y-6 opacity-0'
          }`}
        >
          {/* Top bar: logo + close */}
          <div className="flex items-center justify-between">
            <a href="#home" onClick={closeMenu} className="flex items-center gap-3 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-[#162620] font-display text-lg">
                V
              </span>
              <span className="font-display text-2xl leading-none">
                Vita<span className="italic text-gold">Care</span>
              </span>
            </a>
            <button
              onClick={closeMenu}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/90 transition-all duration-300 hover:border-gold/40 hover:bg-white/10 hover:text-gold active:scale-90"
              aria-label="Close menu"
            >
              <FiX size={18} />
            </button>
          </div>

          {/* Divider */}
          <div className="my-5 h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(197,164,109,0.3), transparent)' }} />

          {/* Nav Items */}
          <nav className="flex-1 space-y-1">
            {mobileItems.map((item, i) => {
              const isActive = activeHash === item.href || (activeHash === '' && item.href === '#home')
              const Icon = item.Icon
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="group relative flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-all duration-300"
                  style={{
                    transitionDelay: `${i * 60}ms`,
                    opacity: showItems ? 1 : 0,
                    transform: showItems ? 'translateX(0)' : 'translateX(-20px)',
                    background: isActive
                      ? 'linear-gradient(135deg, rgba(197,164,109,0.12), rgba(197,164,109,0.04))'
                      : 'transparent'
                  }}
                >
                  {/* Gold active bar */}
                  {isActive && (
                    <span
                      className="absolute left-0 top-1/2 -translate-y-1/2 h-7 w-[3px] rounded-r-full"
                      style={{ background: 'linear-gradient(180deg, #E7D2AC, #C5A46D)' }}
                    />
                  )}

                  {/* Icon container */}
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300"
                    style={{
                      background: isActive
                        ? 'linear-gradient(135deg, rgba(197,164,109,0.2), rgba(197,164,109,0.08))'
                        : 'rgba(255,255,255,0.04)',
                      border: isActive ? '1px solid rgba(197,164,109,0.25)' : '1px solid rgba(255,255,255,0.06)'
                    }}
                  >
                    <Icon
                      size={18}
                      className="transition-colors duration-300"
                      style={{ color: isActive ? '#C5A46D' : 'rgba(255,255,255,0.6)' }}
                    />
                  </span>

                  {/* Label + description */}
                  <div className="flex flex-col">
                    <span
                      className="text-[0.95rem] font-semibold leading-tight tracking-wide transition-colors duration-300"
                      style={{ color: isActive ? '#E7D2AC' : 'rgba(255,255,255,0.88)' }}
                    >
                      {item.label}
                    </span>
                    <span className="mt-0.5 text-[0.7rem] leading-none text-white/35">
                      {item.desc}
                    </span>
                  </div>

                  {/* Arrow */}
                  <FiArrowUpRight
                    size={14}
                    className="ml-auto transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: isActive ? '#C5A46D' : 'rgba(255,255,255,0.25)' }}
                  />
                </a>
              )
            })}
          </nav>

          {/* Bottom section: phone + CTA */}
          <div
            className="mt-auto space-y-3 transition-all duration-500"
            style={{
              transitionDelay: '400ms',
              opacity: showItems ? 1 : 0,
              transform: showItems ? 'translateY(0)' : 'translateY(16px)'
            }}
          >
            {/* Divider */}
            <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)' }} />

            {/* Phone */}
            <a
              href="tel:+919876543210"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-white/70 transition-colors duration-300 hover:text-white"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-lg"
                style={{ background: 'rgba(197,164,109,0.12)', border: '1px solid rgba(197,164,109,0.2)' }}
              >
                <FiPhone size={15} className="text-gold" />
              </span>
              <span className="text-sm font-medium">+91 98765 43210</span>
            </a>

            {/* Reserve CTA */}
            <a
              href="#contact"
              onClick={closeMenu}
              className="group flex items-center justify-center gap-2 rounded-2xl px-6 py-4 font-semibold text-navy transition-all duration-300 hover:shadow-[0_8px_32px_rgba(197,164,109,0.35)] active:scale-[0.98]"
              style={{
                background: 'linear-gradient(135deg, #E7D2AC, #C5A46D)',
                boxShadow: '0 4px 24px rgba(197,164,109,0.25)'
              }}
            >
              <FiCalendar size={16} />
              <span>Reserve A Visit</span>
              <FiArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
