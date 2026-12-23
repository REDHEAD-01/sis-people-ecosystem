import { useEffect, useRef, type ReactNode, type PointerEvent } from 'react'
import { animate, motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

export function Constellation({ color = '18, 75, 89', className }: { color?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    let width = 0
    let height = 0
    let frame = 0
    let visible = true
    let dots: { x: number; y: number; vx: number; vy: number }[] = []
    const pointer = { x: -999, y: -999 }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (const d of dots) {
        if (!reduced) {
          d.x += d.vx
          d.y += d.vy
          if (d.x < 0 || d.x > width) d.vx *= -1
          if (d.y < 0 || d.y > height) d.vy *= -1
        }
        ctx.fillStyle = `rgba(${color}, 0.35)`
        ctx.beginPath()
        ctx.arc(d.x, d.y, 2, 0, Math.PI * 2)
        ctx.fill()
      }
      const link = (ax: number, ay: number, bx: number, by: number, reach: number, strength: number) => {
        const gap = Math.hypot(ax - bx, ay - by)
        if (gap > reach) return
        ctx.strokeStyle = `rgba(${color}, ${(1 - gap / reach) * strength})`
        ctx.beginPath()
        ctx.moveTo(ax, ay)
        ctx.lineTo(bx, by)
        ctx.stroke()
      }
      dots.forEach((a, i) => {
        for (let j = i + 1; j < dots.length; j++) link(a.x, a.y, dots[j].x, dots[j].y, 130, 0.18)
        link(a.x, a.y, pointer.x, pointer.y, 190, 0.55)
      })
    }

    const loop = () => {
      draw()
      frame = visible && !reduced ? requestAnimationFrame(loop) : 0
    }

    const resize = () => {
      const box = canvas.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = box.width
      height = box.height
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.min(80, Math.round((width * height) / 14000))
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      }))
      draw()
    }

    const move = (e: globalThis.PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      pointer.x = e.clientX - box.left
      pointer.y = e.clientY - box.top
    }

    const sizer = new ResizeObserver(resize)
    sizer.observe(canvas)
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame) loop()
    })
    watcher.observe(canvas)
    window.addEventListener('pointermove', move)

    return () => {
      cancelAnimationFrame(frame)
      sizer.disconnect()
      watcher.disconnect()
      window.removeEventListener('pointermove', move)
    }
  }, [color, reduced])

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className ?? ''}`} />
}

export function Tilt({ children, className, glow = 'rgba(18, 75, 89, 0.12)' }: { children: ReactNode; className?: string; glow?: string }) {
  const reduced = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const spring = { stiffness: 180, damping: 20 }
  const rotateX = useSpring(useTransform(py, [0, 1], [4, -4]), spring)
  const rotateY = useSpring(useTransform(px, [0, 1], [-4, 4]), spring)
  const gx = useTransform(px, (v) => `${v * 100}%`)
  const gy = useTransform(py, (v) => `${v * 100}%`)
  const background = useMotionTemplate`radial-gradient(22rem circle at ${gx} ${gy}, ${glow}, transparent 70%)`

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reduced) return
    const box = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - box.left) / box.width)
    py.set((e.clientY - box.top) / box.height)
  }
  const leave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <motion.div onPointerMove={move} onPointerLeave={leave} style={{ rotateX, rotateY, transformPerspective: 1100 }} className={`group/tilt relative ${className ?? ''}`}>
      {children}
      <motion.div aria-hidden style={{ background }} className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100" />
    </motion.div>
  )
}

export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true })
  const reduced = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node || !seen) return
    if (reduced) {
      node.textContent = String(to)
      return
    }
    const controls = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: (v) => (node.textContent = String(Math.round(v))) })
    return () => controls.stop()
  }, [seen, to, reduced])

  return <span ref={ref}>0</span>
}

function Band({ words, from, to, progress, outline }: { words: string[]; from: string; to: string; progress: ReturnType<typeof useScroll>['scrollYProgress']; outline?: boolean }) {
  const x = useTransform(progress, [0, 1], [from, to])
  return (
    <motion.div style={{ x }} className="flex w-max items-center gap-8 py-2 whitespace-nowrap">
      {[...words, ...words].map((w, i) => (
        <span key={i} className={`flex items-center gap-8 font-display text-4xl sm:text-6xl ${outline ? 'text-outline' : 'text-teal'}`}>
          {w}
          <span className="h-2.5 w-2.5 rotate-45 bg-maroon/60" />
        </span>
      ))}
    </motion.div>
  )
}

export function ScrollBands({ rows }: { rows: [string[], string[]] }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return (
    <div ref={ref} aria-hidden className="overflow-hidden border-y border-line py-8">
      <Band words={rows[0]} from="0%" to="-30%" progress={scrollYProgress} />
      <Band words={rows[1]} from="-35%" to="-5%" progress={scrollYProgress} outline />
    </div>
  )
}

export function Ripples({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={`pointer-events-none absolute ${className ?? ''}`} fill="none" stroke="currentColor">
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx="200" cy="200" r="190" className="ripple" style={{ animationDelay: `${-i * 2}s` }} />
      ))}
    </svg>
  )
}
