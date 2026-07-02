import { useReveal } from '../hooks/useReveal'

const stats = [
  { number: '15+', label: 'Years of practice' },
  { number: '120+', label: 'Projects delivered' },
  { number: '30+', label: 'International awards' },
  { number: '8', label: 'Studio locations' },
]

export default function Studio() {
  const { ref, isVisible } = useReveal(0.1)

  return (
    <section
      id="studio"
      ref={ref}
      className="relative px-4 sm:px-8 lg:px-16 py-32 md:py-40"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-start">
          <div>
            <span
              className={`inline-block rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] font-medium text-espresso/60 border border-espresso/10 mb-10 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              About the studio
            </span>

            <h2
              className={`font-display text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-tight text-charcoal transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] delay-200 ${
                isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-12 blur-sm'
              }`}
            >
              Where
              <br />
              <span className="italic font-normal text-espresso/40">craft</span>
              <br />
              meets light
            </h2>
          </div>

          <div
            className={`space-y-8 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <p className="text-base sm:text-lg leading-relaxed text-charcoal/70 font-light">
              At Atelier Vanguard, we believe architecture is not about building
              objects, but about shaping experiences. Every project is a dialogue
              between context and material, light and shadow, structure and
              emptiness.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-charcoal/50 font-light">
              Founded in 2020, our studio brings together a multidisciplinary
              team of architects, designers, and thinkers united by a shared
              commitment to spatial integrity and material honesty. We work
              across scales — from intimate interiors to master plans — always
              guided by the belief that great architecture elevates the human
              spirit.
            </p>

            <a
              href="#contact"
              className="group relative inline-flex items-center gap-3 rounded-full px-7 py-3.5 mt-6 border border-charcoal/10 text-charcoal/70 text-sm font-medium tracking-wide transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-charcoal/30 active:scale-[0.98]"
            >
              <span>Start a conversation</span>
              <span className="w-7 h-7 rounded-full bg-charcoal/5 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" className="text-charcoal/50">
                  <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-32">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`p-6 sm:p-8 bg-cream-100 rounded-[2rem] transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${500 + i * 100}ms` }}
            >
              <span className="block font-display text-4xl sm:text-5xl text-espresso mb-2">
                {stat.number}
              </span>
              <span className="text-sm text-charcoal/50 font-light">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
