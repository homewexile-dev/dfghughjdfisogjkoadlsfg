import { useReveal } from '../hooks/useReveal'

export default function Hero() {
  const { ref, isVisible } = useReveal(0.1)

  return (
    <section
      ref={ref}
      className="relative min-h-[100dvh] flex flex-col justify-center px-4 sm:px-8 lg:px-16 py-32 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto w-full">
        <span
          className={`inline-block rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] font-medium text-espresso/60 border border-espresso/10 mb-10 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Established MMXX
        </span>

        <h1
          className={`font-display text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] leading-[0.88] tracking-tight text-charcoal max-w-6xl transition-all duration-1200 ease-[cubic-bezier(0.19,1,0.22,1)] delay-200 ${
            isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-16 blur-md'
          }`}
        >
          Architecture
          <br />
          <span className="italic font-normal text-espresso/40">of the</span>
          <br />
          In-Between
        </h1>

        <div
          className={`w-24 h-px bg-espresso/20 mt-12 mb-8 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] delay-500 ${
            isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}
        />

        <div
          className={`max-w-xl transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-base sm:text-lg leading-relaxed text-charcoal/60 font-light">
            We shape the spaces where life unfolds. Rooted in material honesty
            and spatial poetics, our work explores the delicate threshold between
            the built and the natural.
          </p>
        </div>

        <div
          className={`flex flex-wrap gap-6 mt-14 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-3 rounded-full px-8 py-4 bg-charcoal text-cream text-sm font-medium tracking-wide transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-espresso active:scale-[0.98]"
          >
            <span>View our work</span>
            <span className="w-8 h-8 rounded-full bg-cream/10 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-cream">
                <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </a>

          <a
            href="#studio"
            className="group relative inline-flex items-center gap-3 rounded-full px-8 py-4 border border-charcoal/10 text-charcoal/70 text-sm font-medium tracking-wide transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-charcoal/30 active:scale-[0.98]"
          >
            <span>Our philosophy</span>
            <span className="w-8 h-8 rounded-full bg-charcoal/5 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-charcoal/50">
                <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="text-[10px] uppercase tracking-[0.3em] text-charcoal/30 font-medium">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-charcoal/20 to-transparent" />
      </div>
    </section>
  )
}
