import { useReveal } from '../hooks/useReveal'

const projects = [
  {
    title: 'Casa Horizonte',
    location: 'Algarve, Portugal',
    year: '2025',
    span: 'lg:col-span-2 lg:row-span-2',
    gradient: 'from-sage-200/40 to-sage-200/10',
  },
  {
    title: 'The Glass Atrium',
    location: 'London, UK',
    year: '2024',
    span: 'lg:col-span-1 lg:row-span-1',
    gradient: 'from-espresso-200/20 to-espresso-200/5',
  },
  {
    title: 'Mountain Refuge',
    location: 'Zermatt, Switzerland',
    year: '2024',
    span: 'lg:col-span-1 lg:row-span-2',
    gradient: 'from-charcoal/10 to-charcoal/5',
  },
  {
    title: 'Urban Tapestry',
    location: 'Tokyo, Japan',
    year: '2023',
    span: 'lg:col-span-2 lg:row-span-1',
    gradient: 'from-sage/20 to-sage/5',
  },
  {
    title: 'Coastal Pavilion',
    location: 'Big Sur, USA',
    year: '2023',
    span: 'lg:col-span-1 lg:row-span-1',
    gradient: 'from-espresso/10 to-espresso/5',
  },
]

export default function Projects() {
  const { ref, isVisible } = useReveal(0.05)

  return (
    <section
      id="projects"
      ref={ref}
      className="relative px-4 sm:px-8 lg:px-16 py-32 md:py-40 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto">
        <span
          className={`inline-block rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] font-medium text-espresso/60 border border-espresso/10 mb-10 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Selected Works
        </span>

        <h2
          className={`font-display text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-tight text-charcoal mb-16 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[280px] lg:auto-rows-[320px]">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`p-1.5 bg-charcoal/5 rounded-[2rem] transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-16 blur-sm'
              } ${project.span}`}
              style={{ transitionDelay: `${300 + i * 100}ms` }}
            >
              <div className="h-full bg-cream rounded-[calc(2rem-0.375rem)] overflow-hidden group cursor-pointer shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
                <div className="relative h-full flex flex-col justify-end p-6 sm:p-8">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105`} />

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-medium">
                        {project.year}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-charcoal/20" />
                      <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/40 font-medium">
                        {project.location}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl text-charcoal group-hover:text-espresso transition-colors duration-500">
                      {project.title}
                    </h3>
                  </div>

                  <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-charcoal/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-charcoal/60">
                      <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
