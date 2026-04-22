import ScrollReveal from './ScrollReveal'
import { testimonials } from '../data/clinicData'
import { FaQuoteLeft, FaStar } from 'react-icons/fa'

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-[#0D1815] py-20 text-white sm:py-28">
      <div className="section-frame">
        <ScrollReveal className="max-w-2xl">
          <span className="eyebrow">Patient Stories</span>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Trust, described
            <br />
            <span className="italic text-gold">in patients’ own words.</span>
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 120}>
              <div className="group relative flex h-full flex-col rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-gold/30 transform-gpu sm:p-8">
                <FaQuoteLeft className="text-gold/30" size={26} />
                <div className="mt-4 flex gap-1 text-gold sm:mt-5">
                  {Array.from({ length: t.rating }).map((_, k) => <FaStar key={k} size={14} />)}
                </div>
                <p className="mt-4 flex-1 text-sm leading-7 text-white/74">"{t.quote}"</p>
                <div className="mt-8 flex items-center gap-4 border-t border-white/8 pt-5">
                  <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover ring-2 ring-gold/40 sm:h-12 sm:w-12" />
                  <div>
                    <div className="text-sm font-medium sm:text-base">{t.name}</div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-white/50 sm:text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
