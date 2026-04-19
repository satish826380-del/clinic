import ScrollReveal from './ScrollReveal'
import { FiPhone, FiArrowRight } from 'react-icons/fi'

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-navy-dark py-16 sm:py-28 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(56,189,248,0.15),transparent_60%),radial-gradient(circle_at_80%_50%,rgba(103,232,249,0.15),transparent_60%)]" />
      <ScrollReveal className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-gold">Begin Your Journey</span>
        <h2 className="mt-3 sm:mt-4 font-display text-3xl sm:text-4xl lg:text-6xl leading-tight">
          Your Health Deserves<br />The <span className="italic text-gold">Best</span>.
        </h2>
        <p className="mx-auto mt-4 sm:mt-6 max-w-xl text-sm sm:text-base text-white/70">
          Schedule a consultation today and experience healthcare the way it was always meant to be — personal, precise, premium.
        </p>
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a href="#contact" className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gold px-6 sm:px-7 py-3 sm:py-3.5 font-medium text-navy hover:animate-glow">
            Book an Appointment <FiArrowRight className="transition group-hover:translate-x-1" />
          </a>
          <a href="tel:+919876543210" className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/20 px-6 sm:px-7 py-3 sm:py-3.5 hover:border-gold hover:text-gold transition">
            <FiPhone /> +91 98765 43210
          </a>
        </div>
      </ScrollReveal>
    </section>
  )
}
