import ScrollReveal from './ScrollReveal'
import { FiArrowRight, FiPhone } from 'react-icons/fi'

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-navy-dark py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(197,164,109,0.15),transparent_60%),radial-gradient(circle_at_80%_50%,rgba(136,183,170,0.15),transparent_60%)]" />
      <ScrollReveal className="section-frame relative">
        <div className="luxury-card overflow-hidden rounded-[2rem] px-6 py-10 text-center sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          <span className="eyebrow justify-center">Begin Your Journey</span>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Healthcare should feel
            <br />
            <span className="italic text-gold">reassuring before you even meet the doctor.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
            Schedule a consultation and let our concierge team curate the smoothest possible path from first enquiry to treatment.
          </p>
          <div className="mt-8 flex flex-col flex-wrap items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <a href="#contact" className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy sm:w-auto">
              Request A Consultation <FiArrowRight className="transition group-hover:translate-x-1" />
            </a>
            <a href="tel:+919876543210" className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3.5 transition hover:border-gold hover:text-gold sm:w-auto">
              <FiPhone /> +91 98765 43210
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
