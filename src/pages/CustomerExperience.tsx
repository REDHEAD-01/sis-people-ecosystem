import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, UserRound } from 'lucide-react'
import TrackSwitch from '../components/TrackSwitch'
import { scrollToId } from '../components/PillarPage'
import { Reveal, SectionHead } from '../components/ui'
import { Constellation, Ripples, Tilt } from '../components/motion'
import { pillarById } from '../data/pillars'
import { clusters, customerClosing, customerFormats, customerIntro, customerOutcomes, customerTitle, developmentAreas } from '../data/customer'

const p = pillarById('elevate')

const spot = (i: number, radius: number) => {
  const angle = (i / developmentAreas.length) * Math.PI * 2 - Math.PI / 2
  return { left: `${50 + Math.cos(angle) * radius}%`, top: `${50 + Math.sin(angle) * radius}%` }
}

const sections = [
  { id: 'areas', label: 'Development areas' },
  { id: 'formats', label: 'Learning formats' },
  { id: 'outcomes', label: 'Outcomes' },
]

export default function CustomerExperience() {
  const [active, setActive] = useState(0)
  const [format, setFormat] = useState(0)
  const area = developmentAreas[active]

  return (
    <>
      <section className="relative overflow-hidden" style={{ background: p.tint }}>
        <div className="grid-paper absolute inset-0" />
        <Constellation />
        <div className="wrap relative grid items-center gap-10 py-16 md:grid-cols-[1.3fr_1fr] md:py-24">
          <div>
            <Link to="/elevate" className="inline-flex items-center gap-2 text-sm font-semibold text-navy/70 hover:text-navy">
              <ArrowLeft size={16} /> Back to Elevate
            </Link>
            <p className="eyebrow mt-10" style={{ color: p.accent }}>Pillar {p.number} · Elevate · CRM capability</p>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }} className="mt-4 text-4xl leading-tight font-medium sm:text-6xl">
              {customerTitle}
            </motion.h1>
            <p className="mt-5 max-w-xl leading-relaxed text-navy/80">{customerIntro}</p>
            <button onClick={() => scrollToId('areas')} className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-teal">
              Explore the programme <ArrowDown size={16} />
            </button>
          </div>
          <Tilt glow="rgba(255, 255, 255, 0.5)" className="mx-auto w-full max-w-sm">
            <svg viewBox="0 0 240 240" className="h-auto w-full" fill="none" stroke={p.accent} strokeWidth="1.5" strokeLinecap="round" aria-hidden>
              <circle cx="120" cy="120" r="108" strokeDasharray="2 9" className="spin-slow" />
              {[84, 58].map((r, i) => (
                <motion.circle key={r} cx="120" cy="120" r={r} fill={p.accent} fillOpacity="0.07" strokeOpacity="0.5" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 + i * 0.15, type: 'spring' }} />
              ))}
              <motion.path d="M70 128 V112 a50 50 0 0 1 100 0 V128" strokeWidth="5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 1.2 }} />
              <rect x="60" y="116" width="20" height="36" rx="9" fill={p.accent} />
              <rect x="160" y="116" width="20" height="36" rx="9" fill={p.accent} />
              <motion.path d="M170 152 q0 24 -36 24" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.3, duration: 0.6 }} />
              <rect x="114" y="170" width="22" height="12" rx="6" fill="#fff" />
              <g className="drift">
                <rect x="96" y="92" width="48" height="32" rx="10" fill="#fff" />
                <path d="M108 124 l-4 10 16 -10" fill="#fff" />
                {[108, 120, 132].map((x) => <circle key={x} cx={x} cy="108" r="3" fill={p.accent} stroke="none" />)}
              </g>
            </svg>
          </Tilt>
        </div>
      </section>

      <TrackSwitch />

      <nav aria-label="Customer experience sections" className="sticky top-18 z-30 border-b border-line bg-white/95 backdrop-blur-sm">
        <div className="wrap flex gap-1 overflow-x-auto py-2">
          {sections.map((s) => (
            <button key={s.id} onClick={() => scrollToId(s.id)} className="shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-mute transition hover:bg-soft hover:text-navy">
              {s.label}
            </button>
          ))}
        </div>
      </nav>

      <section id="areas" className="scroll-mt-32 py-20">
        <div className="wrap">
          <SectionHead eyebrow="Key development areas" title="Eight capabilities around the customer" text="Select a point on the wheel, or a name in the list." color={p.accent} />
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative mx-auto aspect-square w-full max-w-md">
              <div className="absolute inset-[12%] rounded-full border-2 border-dashed border-line" />
              <motion.div aria-hidden className="absolute inset-[12%]" animate={{ rotate: active * 45 }} transition={{ type: 'spring', stiffness: 90, damping: 16 }}>
                <span className="absolute top-0 bottom-1/2 left-1/2 w-0.5 -translate-x-1/2" style={{ background: p.accent }} />
              </motion.div>
              <div className="absolute inset-0 m-auto flex h-32 w-32 flex-col items-center justify-center gap-1 rounded-full bg-navy text-white">
                <UserRound size={30} strokeWidth={1.4} />
                <span className="font-display text-lg">Customer</span>
              </div>
              {developmentAreas.map((a, i) => (
                <div key={a.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={spot(i, 38)}>
                  <motion.button
                    aria-label={a.name}
                    aria-pressed={active === i}
                    onClick={() => setActive(i)}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: active === i ? 1.18 : 1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.18 }}
                    className={`flex h-14 w-14 items-center justify-center rounded-full border-2 shadow-sm sm:h-16 sm:w-16 ${active === i ? 'text-white' : 'bg-white'}`}
                    style={active === i ? { background: p.accent, borderColor: p.accent } : { borderColor: p.tint, color: p.accent }}
                  >
                    <a.icon size={24} strokeWidth={1.5} />
                  </motion.button>
                </div>
              ))}
            </div>

            <div>
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} aria-live="polite" className="rounded-3xl p-8" style={{ background: p.tint }}>
                  <p className="eyebrow" style={{ color: p.accent }}>{String(active + 1).padStart(2, '0')} · {area.cluster}</p>
                  <h3 className="mt-3 text-3xl font-medium">{area.name}</h3>
                  <p className="mt-3 leading-relaxed text-navy/80">{area.text}</p>
                  <button onClick={() => setActive((active + 1) % developmentAreas.length)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-teal">
                    Next area <ArrowRight size={16} />
                  </button>
                </motion.div>
              </AnimatePresence>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {clusters.map((cluster) => (
                  <div key={cluster}>
                    <p className="eyebrow border-b border-line pb-2 text-mute">{cluster}</p>
                    <ul className="mt-2 space-y-1">
                      {developmentAreas.map((a, i) =>
                        a.cluster === cluster ? (
                          <li key={a.name}>
                            <button aria-pressed={active === i} onClick={() => setActive(i)} className={`w-full rounded-lg px-2 py-1.5 text-left text-sm font-semibold transition ${active === i ? 'bg-navy text-white' : 'hover:bg-soft'}`}>
                              {a.short}
                            </button>
                          </li>
                        ) : null,
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="formats" className="scroll-mt-32 bg-soft py-20">
        <div className="wrap">
          <SectionHead eyebrow="Learning formats" title="Practice close to real customer moments" color={p.accent} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {customerFormats.map((f, i) => (
              <li key={f.name}>
                <Reveal delay={(i % 3) * 0.1} className="h-full">
                  <button
                    aria-expanded={format === i}
                    onClick={() => setFormat(i)}
                    onMouseEnter={() => setFormat(i)}
                    className={`h-full w-full rounded-2xl border p-7 text-left transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${format === i ? 'border-navy bg-navy text-white' : 'border-line bg-white'}`}
                  >
                    <f.icon size={32} strokeWidth={1.3} />
                    <span className="mt-5 block font-display text-xl">{f.name}</span>
                    <span className={`mt-2 block text-sm leading-relaxed ${format === i ? 'text-aqua' : 'text-mute'}`}>{f.text}</span>
                  </button>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="outcomes" className="relative scroll-mt-32 overflow-hidden bg-navy py-20 text-white">
        <Ripples className="-right-48 -bottom-56 h-[38rem] w-[38rem] text-aqua" />
        <div className="wrap relative">
          <SectionHead eyebrow="Our outcomes" title="What customers and teams should notice" light />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {customerOutcomes.map((o, i) => (
              <Reveal key={o.name} delay={i * 0.12} className="h-full">
                <div className="h-full rounded-2xl border border-white/15 p-7 transition hover:-translate-y-1 hover:bg-teal">
                  <o.icon size={30} strokeWidth={1.3} className="text-aqua" />
                  <h3 className="mt-6 text-xl font-medium">{o.name}</h3>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mx-auto mt-14 max-w-3xl text-center font-display text-2xl leading-snug italic sm:text-3xl">{customerClosing}</p>
          </Reveal>
        </div>
      </section>

      <div className="wrap flex flex-wrap justify-center gap-3 py-14">
        <Link to="/elevate" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-bold hover:bg-soft">
          <ArrowLeft size={16} /> Learning & Development
        </Link>
        <Link to="/" className="rounded-full bg-navy px-6 py-3 text-sm font-bold text-white hover:bg-teal">All four pillars</Link>
      </div>
    </>
  )
}
