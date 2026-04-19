import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight, FiChevronDown } from 'react-icons/fi'
import { stats, images } from '../data/clinicData'

export default function Hero() {
  const [offset, setOffset] = useState(0)
  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="home" className="relative flex min-h-[75svh] lg:min-h-[100svh] items-center overflow-hidden bg-navy">
      <div className="absolute inset-0 z-0">
        <img src={images.aboutClinic} alt="Clinic Background" className="h-full w-full object-cover opacity-40 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy/50 to-navy" />
      </div>
      
      {/* Ambient gradient glows (parallax) */}
      <div
        className="pointer-events-none absolute -top-40 -left-40 h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] rounded-full bg-gold/20 blur-[120px]"
        style={{ transform: `translateY(${offset * 0.25}px)` }}
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-32 h-[300px] w-[300px] sm:h-[600px] sm:w-[600px] rounded-full bg-teal/20 blur-[140px]"
        style={{ transform: `translateY(${offset * -0.15}px)` }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(56,189,248,0.12),transparent_60%)]" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 sm:gap-12 px-4 sm:px-6 pt-20 sm:pt-32 pb-12 sm:pb-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-gold"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
            Now Accepting Patients
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-4 sm:mt-8 font-display text-3xl leading-[1.15] text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Where World-Class<br />
            Healthcare <span className="italic text-gold">Meets</span><br />
            Uncompromising Care.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="mt-5 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
          >
            <a
              href="#contact"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gold px-6 sm:px-7 py-3 sm:py-3.5 font-medium text-navy transition hover:animate-glow"
            >
              Book Your Visit
              <FiArrowRight className="transition group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 sm:px-7 py-3 sm:py-3.5 text-white hover:border-gold hover:text-gold transition"
            >
              Explore Services
            </a>
          </motion.div>
        </div>

        {/* Floating stat cards */}
        <div className="lg:col-span-5 relative h-[520px] hidden lg:block">
          <div className="absolute inset-0">
            <div className="absolute right-8 top-4 h-80 w-64 overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/10 animate-float">
              <img src={images.heroDoctor} alt="Doctor" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
            </div>
            <div className="absolute right-44 top-40 h-72 w-56 overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/10 animate-float [animation-delay:1.5s]">
              <img src={images.heroClinic} alt="Clinic" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
            </div>
          </div>

          {stats.slice(0,3).map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.2 }}
              className={`absolute rounded-2xl border border-white/10 bg-navy-light/80 backdrop-blur-xl px-5 py-4 shadow-xl ${
                i === 0 ? 'left-0 top-20' : i === 1 ? 'right-0 top-60' : 'left-10 bottom-10'
              }`}
            >
              <div className="font-display text-3xl text-gold">{s.value}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-white/60">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/50"
      >
        Scroll
        <FiChevronDown className="animate-bounce" />
      </a>
    </section>
  )
}
