export default function Footer() {
  return (
    <footer className="relative border-t border-charcoal/5 px-4 sm:px-8 lg:px-16 py-12">
      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-4">
          <a href="#" className="font-display text-lg tracking-tight text-charcoal">
            AV
          </a>
          <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/20 font-medium hidden sm:block">
            Atelier Vanguard
          </span>
        </div>

        <div className="flex items-center gap-8">
          <a href="#" className="text-xs text-charcoal/40 hover:text-charcoal/70 transition-colors duration-300 font-medium tracking-wide">
            Instagram
          </a>
          <a href="#" className="text-xs text-charcoal/40 hover:text-charcoal/70 transition-colors duration-300 font-medium tracking-wide">
            LinkedIn
          </a>
          <a href="#" className="text-xs text-charcoal/40 hover:text-charcoal/70 transition-colors duration-300 font-medium tracking-wide">
            Behance
          </a>
        </div>

        <span className="text-xs text-charcoal/30 font-light">
          &copy; 2026 Atelier Vanguard
        </span>
      </div>
    </footer>
  )
}
