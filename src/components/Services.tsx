import { useReveal } from '../hooks/useReveal'

const services = [
  {
    title: 'Architecture',
    description: 'From concept to construction, we deliver buildings that resonate with their context and endure in their purpose.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21V9l9-6 9 6v12" />
        <path d="M9 21V15h6v6" />
      </svg>
    ),
  },
  {
    title: 'Interior Design',
    description: 'We craft interior landscapes that blur the boundary between architecture and inhabitation.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 12h18" />
        <path d="M12 3v18" />
      </svg>
    ),
  },
  {
    title: 'Master Planning',
    description: 'We envision large-scale environments that foster community, connectivity, and ecological resilience.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15 15 0 010 20 15 15 0 010-20" />
      </svg>
    ),
  },
  {
    title: 'Consulting',
    description: 'Strategic design guidance for developers, institutions, and public agencies seeking architectural excellence.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20V10" />
        <path d="M18 20V4" />
        <path d="M6 20v-4" />
      </svg>
    ),
  },
]

export default function Services() {
  const { ref, isVisible } = useReveal(0.1)

  return (
    <section
      id="services"
      ref={ref}
      className="relative px-4 sm:px-8 lg:px-16 py-32 md:py-40 bg-cream-100"
    >
      <div className="max-w-[1600px] mx-auto">
        <span
          className={`inline-block rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] font-medium text-espresso/60 border border-espresso/10 mb-10 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Expertise
        </span>

        <h2
          className={`font-display text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-tight text-charcoal mb-16 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`p-1.5 bg-charcoal/5 rounded-[2rem] transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${300 + i * 100}ms` }}
            >
              <div className="p-8 sm:p-10 bg-cream rounded-[calc(2rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
                <div className="w-12 h-12 rounded-full bg-sage/10 flex items-center justify-center text-sage mb-6">
                  {service.icon}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl text-charcoal mb-4">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-charcoal/50 font-light">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
