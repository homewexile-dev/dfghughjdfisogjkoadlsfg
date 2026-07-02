import { useRef, useEffect, useState } from 'react'
import { useReveal } from '../hooks/useReveal'

export default function ScrollVideo() {
  const containerRef = useRef<HTMLDivElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const pctRef = useRef<HTMLSpanElement>(null)
  const timeRef = useRef<HTMLSpanElement>(null)
  const { ref: labelRef, isVisible: labelVisible } = useReveal(0.1)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const onReady = () => {
      video.currentTime = 0
      setReady(true)
    }

    if (video.readyState >= 2) onReady()
    else video.addEventListener('canplay', onReady, { once: true })

    return () => video.removeEventListener('canplay', onReady)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    const container = containerRef.current
    const pin = pinRef.current
    if (!video || !container || !pin || !ready) return

    let rafId = 0
    let pinned = false
    let scrollProgress = 0

    let top = 0
    let scrollEnd = 0
    let parentLeft = 0
    let parentWidth = 0

    const recalc = () => {
      const cr = container.getBoundingClientRect()
      const vh = window.innerHeight
      top = cr.top + window.scrollY
      scrollEnd = top + cr.height - vh
      parentLeft = cr.left
      parentWidth = cr.width
    }
    recalc()

    const onResize = () => recalc()
    window.addEventListener('resize', onResize, { passive: true })

    const onScroll = () => {
      const sy = window.scrollY
      const p = (sy - top) / (scrollEnd - top)
      scrollProgress = Math.max(0, Math.min(1, p))

      if (sy >= top && sy < scrollEnd) {
        if (!pinned) {
          pinned = true
          pin.style.position = 'fixed'
          pin.style.top = '0'
          pin.style.left = `${parentLeft}px`
          pin.style.width = `${parentWidth}px`
        }
      } else {
        if (pinned) {
          pinned = false
          pin.style.position = 'absolute'
          if (sy < top) {
            pin.style.top = '0'
          } else {
            pin.style.top = `${scrollEnd - top}px`
          }
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    const tick = () => {
      const dur = video.duration

      if (dur) {
        video.currentTime = scrollProgress * dur
      }

      if (barRef.current) {
        barRef.current.style.width = `${scrollProgress * 100}%`
      }

      if (pctRef.current) {
        pctRef.current.textContent = String(Math.round(scrollProgress * 100)).padStart(2, '0')
      }
      if (timeRef.current) {
        timeRef.current.textContent = video.currentTime.toFixed(2)
      }

      rafId = requestAnimationFrame(tick)
    }

    tick()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [ready])

  return (
    <section className="relative bg-cream-100">
      <div className="px-4 sm:px-8 lg:px-16 pt-24 pb-16 max-w-[1600px] mx-auto">
        <div ref={labelRef}>
          <span
            className={`inline-block rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] font-medium text-espresso/60 border border-espresso/10 mb-6 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${
              labelVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Featured Project
          </span>
          <h2
            className={`font-display text-4xl sm:text-6xl md:text-7xl leading-[0.95] tracking-tight text-charcoal transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] delay-200 ${
              labelVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Scroll to reveal
          </h2>
        </div>
      </div>

      <div ref={containerRef} className="relative h-[300vh]">
        <div
          ref={pinRef}
          className="absolute inset-x-0 top-0 h-screen flex items-center overflow-hidden"
        >
          <div className="w-full px-4 sm:px-8 lg:px-16 max-w-[1600px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="py-12">
                <span className="text-[10px] uppercase tracking-[0.25em] font-medium text-espresso/40">
                  2025
                </span>
                <h3 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[0.92] tracking-tight text-charcoal mt-4 mb-6">
                  Casa Horizonte
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-charcoal/50 font-light max-w-md">
                  Perched on the cliffs of the Algarve, this residence emerges
                  from the landscape rather than imposing upon it. A continuous
                  dialogue between the Atlantic light and the warmth of local
                  stone.
                </p>

                <div className="flex flex-wrap gap-x-10 gap-y-4 mt-10">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/30 font-medium">
                      Location
                    </span>
                    <p className="text-sm text-charcoal/60 mt-1 font-light">
                      Algarve, Portugal
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/30 font-medium">
                      Area
                    </span>
                    <p className="text-sm text-charcoal/60 mt-1 font-light">
                      620 m&sup2;
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/30 font-medium">
                      Status
                    </span>
                    <p className="text-sm text-charcoal/60 mt-1 font-light">
                      Completed
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-10">
                  <div className="w-32 h-px bg-charcoal/10 relative overflow-hidden">
                    <div
                      ref={barRef}
                      className="absolute inset-y-0 left-0 bg-charcoal/40"
                      style={{ width: '0%' }}
                    />
                  </div>
                  <span
                    ref={pctRef}
                    className="text-[11px] font-mono text-charcoal/35 tabular-nums tracking-wider"
                  >
                    00
                  </span>
                  <span className="text-[11px] font-mono text-charcoal/20">%</span>
                  <span ref={timeRef} className="text-[11px] font-mono text-charcoal/20 ml-2">0.00</span>
                </div>
              </div>

              <div className="py-12">
                <div className="p-1.5 bg-charcoal/5 rounded-[2rem]">
                  <div className="relative rounded-[calc(2rem-0.375rem)] overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] bg-charcoal/5 aspect-[4/3] sm:aspect-video">
                    <video
                      ref={videoRef}
                      src="/assets/video.mp4"
                      className={`w-full h-full object-cover transition-opacity duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                        ready ? 'opacity-100' : 'opacity-0'
                      }`}
                      muted
                      playsInline
                      preload="auto"
                      disablePictureInPicture
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
