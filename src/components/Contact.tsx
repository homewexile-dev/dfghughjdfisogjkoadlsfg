import { useReveal } from '../hooks/useReveal'

export default function Contact() {
  const { ref, isVisible } = useReveal(0.1)

  return (
    <section
      id="contact"
      ref={ref}
      className="relative px-4 sm:px-8 lg:px-16 py-32 md:py-40"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
          <div>
            <span
              className={`inline-block rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] font-medium text-espresso/60 border border-espresso/10 mb-10 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Get in touch
            </span>

            <h2
              className={`font-display text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-tight text-charcoal transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] delay-200 ${
                isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-12 blur-sm'
              }`}
            >
              Let&rsquo;s create
              <br />
              <span className="italic font-normal text-espresso/40">something</span>
              <br />
              lasting
            </h2>

            <div
              className={`mt-16 space-y-6 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] delay-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-charcoal/30 font-medium">Studio</span>
                <p className="mt-2 text-base text-charcoal/70 font-light">
                  42 Bedford Square<br />
                  London, WC1B 3DP
                </p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-charcoal/30 font-medium">Contact</span>
                <p className="mt-2 text-base text-charcoal/70 font-light">
                  hello@atelier-vanguard.com<br />
                  +44 20 7946 0138
                </p>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-8"
            >
              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-charcoal/30 font-medium mb-3">
                  Full name
                </label>
                <div className="p-1 bg-charcoal/5 rounded-[1.25rem] focus-within:bg-charcoal/10 transition-colors duration-500">
                  <input
                    type="text"
                    className="w-full px-5 py-3.5 bg-transparent rounded-[calc(1.25rem-0.25rem)] text-charcoal text-sm outline-none placeholder:text-charcoal/20"
                    placeholder="e.g. James Stirling"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-charcoal/30 font-medium mb-3">
                  Email address
                </label>
                <div className="p-1 bg-charcoal/5 rounded-[1.25rem] focus-within:bg-charcoal/10 transition-colors duration-500">
                  <input
                    type="email"
                    className="w-full px-5 py-3.5 bg-transparent rounded-[calc(1.25rem-0.25rem)] text-charcoal text-sm outline-none placeholder:text-charcoal/20"
                    placeholder="hello@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.25em] text-charcoal/30 font-medium mb-3">
                  Message
                </label>
                <div className="p-1 bg-charcoal/5 rounded-[1.25rem] focus-within:bg-charcoal/10 transition-colors duration-500">
                  <textarea
                    rows={4}
                    className="w-full px-5 py-3.5 bg-transparent rounded-[calc(1.25rem-0.25rem)] text-charcoal text-sm outline-none resize-none placeholder:text-charcoal/20"
                    placeholder="Tell us about your project..."
                  />
                </div>
              </div>

              <button
                type="submit"
                className="group relative inline-flex items-center gap-3 rounded-full px-8 py-4 bg-charcoal text-cream text-sm font-medium tracking-wide transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-espresso active:scale-[0.98]"
              >
                <span>Send message</span>
                <span className="w-8 h-8 rounded-full bg-cream/10 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-cream">
                    <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
