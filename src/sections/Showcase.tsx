import { motion } from 'motion/react'
import { useLayoutEffect, useEffect, useRef, useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { showcase } from '../content'
import { cx } from '../lib/cx'

const SHOT_MAP: Record<string, string> = {
  inbox: '/Home.png',
  board: '/Agents.png',
  report: '/Settings.png',
}

function MatrixTransition({ active }: { active: string }) {
  const imgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const displayedRef = useRef(active)

  useLayoutEffect(() => {
    if (imgRef.current) imgRef.current.src = SHOT_MAP[active] ?? '/Home.png'
    if (overlayRef.current) overlayRef.current.style.opacity = '0'
    displayedRef.current = active
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (active === displayedRef.current) return
    const canvas = canvasRef.current
    const overlay = overlayRef.current
    if (!canvas || !overlay) {
      if (imgRef.current) imgRef.current.src = SHOT_MAP[active] ?? '/Home.png'
      displayedRef.current = active
      return
    }
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      if (imgRef.current) imgRef.current.src = SHOT_MAP[active] ?? '/Home.png'
      displayedRef.current = active
      return
    }
    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = Math.max(1, Math.floor(rect.width * dpr))
    canvas.height = Math.max(1, Math.floor(rect.height * dpr))
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const w = rect.width
    const h = rect.height
    const cols = Math.max(1, Math.floor(w / 14))
    const drops = Array.from({ length: cols }, () => Math.random() * -20)
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF'
    let raf = 0
    const start = performance.now()
    const phase1 = 700
    const total = 1600
    overlay.style.transition = 'none'
    overlay.style.opacity = '1'
    let swapped = false
    const draw = (now: number) => {
      const t = now - start
      ctx.fillStyle = 'rgba(5, 5, 7, 0.16)'
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = '#10b981'
      ctx.font = '12px monospace'
      for (let i = 0; i < cols; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)]
        ctx.fillText(char, i * 14, drops[i] * 14)
        if (drops[i] * 14 > h && Math.random() > 0.975) drops[i] = 0
        drops[i] += 0.6
      }
      if (!swapped && t >= phase1) {
        swapped = true
        if (imgRef.current) imgRef.current.src = SHOT_MAP[active] ?? '/Home.png'
        displayedRef.current = active
      }
      if (t > phase1) {
        overlay.style.opacity = String(Math.max(0, 1 - (t - phase1) / (total - phase1)))
      }
      if (t < total) {
        raf = requestAnimationFrame(draw)
      } else {
        overlay.style.opacity = '0'
        ctx.clearRect(0, 0, w, h)
      }
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [active])

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#09090b]">
      <img ref={imgRef} alt="" className="h-full w-full object-fill" />
      <div ref={overlayRef} className="pointer-events-none absolute inset-0">
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>
    </div>
  )
}

export function Showcase() {
  const [active, setActive] = useState(showcase.tabs[0].key)
  return (
    <section id="showcase" className="border-t border-line py-16 sm:py-22">
      <Container>
        <SectionHeading eyebrow={showcase.eyebrow} title={showcase.title} description={showcase.description} align="left" />
        <div className="mt-12 grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-12">
          <Reveal>
            <ul className="flex flex-col gap-1">
              {showcase.tabs.map((tab) => {
                const isActive = tab.key === active
                return (
                  <li key={tab.key}>
                    <button
                      type="button"
                      onClick={() => setActive(tab.key)}
                      aria-pressed={isActive}
                      className={cx(
                        'relative w-full rounded-card-sm px-5 py-4 text-left transition-colors',
                        isActive ? 'bg-surface' : 'hover:bg-white/[0.03]',
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="showcase-active"
                          className="depth absolute inset-0 rounded-card-sm"
                          transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                        />
                      )}
                      <span className={cx('relative block text-[16px] font-semibold', isActive ? 'text-fg' : 'text-muted')}>
                        {tab.title}
                      </span>
                      <span className="relative mt-1 block text-[14px] leading-relaxed text-muted">{tab.description}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="depth relative aspect-[16/10] overflow-hidden bg-surface shadow-glow">
              <MatrixTransition active={active} />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}