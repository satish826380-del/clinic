import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight, FiChevronDown, FiClock, FiMapPin } from 'react-icons/fi'
import { clinic, images, stats } from '../data/clinicData'

export default function Hero() {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="home" className="section-wash relative flex min-h-[92svh] items-center overflow-hidden bg-navy">
      <div className="absolute inset-0 z-0">
        <img src={images.aboutClinic} alt="Clinic Background" className="h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,20,17,0.92)_0%,rgba(10,20,17,0.74)_45%,rgba(10,20,17,0.55)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,164,109,0.18),transparent_24%),radial-gradient(circle_at_85%_30%,rgba(136,183,170,0.18),transparent_25%)]" />
      </div>

      <div
        className="pointer-events-none absolute -left-40 -top-40 h-[300px] w-[300px] rounded-full bg-gold/15 blur-[120px] sm:h-[500px] sm:w-[500px]"
        style={{ transform: `translateY(${offset * 0.25}px)` }}
      />
      <div
        className="pointer-events-none absolute -right-32 top-1/3 h-[300px] w-[300px] rounded-full bg-teal/20 blur-[140px] sm:h-[600px] sm:w-[600px]"
        style={{ transform: `translateY(${offset * -0.15}px)` }}
      />

      <div className="section-frame relative grid w-full grid-cols-1 items-center gap-12 pb-14 pt-28 sm:pb-20 sm:pt-32 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="eyebrow rounded-full border border-gold/30 bg-white/[0.04] px-4 py-2"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
            Private Consultations Open This Week
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-5 max-w-4xl font-display text-5xl leading-[0.95] text-white sm:mt-8 sm:text-6xl md:text-7xl lg:text-[6rem]"
          >
            Medical care
            <br />
            designed like
            <br />
            <span className="italic text-gold">a private club.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="mt-6 max-w-2xl text-base leading-8 text-white/72 sm:text-lg"
          >
            VitaCare blends senior specialists, concierge coordination, and beautifully quiet spaces into one premium clinical experience for modern families.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy transition hover:bg-gold-light"
            >
              Book Your Private Visit
              <FiArrowRight className="transition group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-white transition hover:border-gold hover:text-gold"
            >
              Explore Signature Care
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.58 }}
            className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-3"
          >
            <div className="luxury-card p-4">
              <div className="text-[11px] uppercase tracking-[0.28em] text-white/45">Response Time</div>
              <div className="mt-2 text-lg font-semibold text-white">Within 1 hour</div>
            </div>
            <div className="luxury-card p-4">
              <div className="text-[11px] uppercase tracking-[0.28em] text-white/45">Care Model</div>
              <div className="mt-2 text-lg font-semibold text-white">Concierge-led visits</div>
            </div>
            <div className="luxury-card p-4">
              <div className="text-[11px] uppercase tracking-[0.28em] text-white/45">Location</div>
              <div className="mt-2 text-lg font-semibold text-white">Pune city centre</div>
            </div>
          </motion.div>
        </div>

        <div className="relative lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="relative mx-auto max-w-[30rem]"
          >
            <div className="absolute left-6 top-10 hidden h-32 w-32 rounded-full border border-white/10 lg:block" />
            <div className="luxury-card relative overflow-hidden rounded-[2rem] p-3">
              <div className="grid gap-3 md:grid-cols-[1.1fr_0.9fr]">
                <div className="relative min-h-[26rem] overflow-hidden rounded-[1.6rem]">
                  <img src={images.heroDoctor} alt="Doctor" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="text-[11px] uppercase tracking-[0.28em] text-white/55">Lead Consultant</div>
                    <div className="mt-2 font-display text-3xl text-white">Elevated, deeply personal care</div>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="relative min-h-[13rem] overflow-hidden rounded-[1.5rem]">
                    <img src={images.heroClinic} alt="Clinic interior" className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
                  </div>
                  <div className="paper-card rounded-[1.5rem] p-5">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-navy/55">Visit Snapshot</div>
                    <div className="mt-4 space-y-4">
                      <div className="flex items-start gap-3">
                        <FiClock className="mt-1 text-gold-dark" />
                        <div>
                          <div className="text-sm font-semibold">Extended consultation windows</div>
                          <div className="text-sm text-navy/65">{clinic.timings.weekdays}</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <FiMapPin className="mt-1 text-gold-dark" />
                        <div>
                          <div className="text-sm font-semibold">Quiet central address</div>
                          <div className="text-sm text-navy/65">{clinic.address}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {stats.slice(0, 3).map((s) => (
                <div key={s.label} className="luxury-card p-4 text-center">
                  <div className="font-display text-3xl text-gold">{s.value}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-white/55">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/50"
      >
        Scroll
        <FiChevronDown className="animate-bounce" />
      </a>
    </section>
  )
}
