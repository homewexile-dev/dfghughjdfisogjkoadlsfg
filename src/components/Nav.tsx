import { useState, useEffect } from 'react'

const navItems = [
  { label: 'Studio', href: '#studio' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 flex justify-center px-4 pt-6">
        <div
          className={`flex items-center justify-between px-6 py-2.5 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            scrolled
              ? 'bg-cream/85 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.04)]'
              : 'bg-cream/80 backdrop-blur-2xl'
          } rounded-full w-full max-w-[720px]`}
        >
          <a href="#" className="font-display text-lg tracking-tight text-charcoal">
            Atelier Vanguard
          </a>

          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium tracking-wide text-charcoal/60 hover:text-charcoal transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative w-6 h-6 md:hidden flex items-center justify-center"
            aria-label="Toggle menu"
          >
            <span
              className={`absolute block w-5 h-px bg-charcoal transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                isOpen ? 'rotate-45' : '-translate-y-1.5'
              }`}
            />
            <span
              className={`absolute block w-5 h-px bg-charcoal transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                isOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`absolute block w-5 h-px bg-charcoal transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                isOpen ? '-rotate-45' : 'translate-y-1.5'
              }`}
            />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-30 flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isOpen
            ? 'opacity-100 pointer-events-auto backdrop-blur-3xl'
            : 'opacity-0 pointer-events-none backdrop-blur-0'
        } bg-cream/90`}
      >
        <div className="flex flex-col items-center gap-12">
          {navItems.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`font-display text-5xl md:text-7xl text-charcoal/70 hover:text-charcoal transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                isOpen
                  ? 'translate-y-0 opacity-100 blur-0'
                  : 'translate-y-12 opacity-0 blur-md'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
