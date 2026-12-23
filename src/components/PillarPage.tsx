import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { pillarById, pillars, type PillarId } from '../data/pillars'
import { Reveal, SectionHead } from './ui'
import { PillarArt } from './art'
import TrackSwitch from './TrackSwitch'
import { Constellation, Ripples, Tilt } from './motion'

export const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ block: 'start' })

export default function PillarPage({ id, sections, children }: { id: PillarId; sections: { id: string; label: string }[]; children: ReactNode }) {
  const p = pillarById(id)
  const index = pillars.indexOf(p)
  const prev = pillars[(index + pillars.length - 1) % pillars.length]
  const next = pillars[(index + 1) % pillars.length]
  const [objective, setObjective] = useState(0)
  const nav = [{ id: 'overview', label: 'Overview' }, ...sections, { id: 'outcomes', label: 'Outcomes' }]

  return (
    <>
      <section className="relative overflow-hidden" style={{ background: p.tint }}>
        <div className="grid-paper absolute inset-0" />
        <Constellation />
        <div className="wrap relative grid items-center gap-10 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-navy/70 hover:text-navy">
              <ArrowLeft size={16} /> Back to ecosystem
            </Link>
            <p className="eyebrow mt-10" style={{ color: p.accent }}>Pillar {p.number} · {p.focus}</p>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }} className="mt-4 text-6xl leading-none font-medium sm:text-8xl">
              {p.name}
            </motion.h1>
            <p className="mt-4 font-display text-2xl italic sm:text-3xl" style={{ color: p.accent }}>{p.programme}</p>
            <p className="mt-5 max-w-xl leading-relaxed text-navy/80">{p.summary}</p>
            <button onClick={() => scrollToId(sections[0].id)} className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-teal">
              Explore the programme <ArrowDown size={16} />
            </button>
          </div>
          <Tilt glow="rgba(255, 255, 255, 0.5)" className="mx-auto w-full max-w-lg">
            <PillarArt id={p.id} color={p.accent} className="h-auto w-full" />
          </Tilt>
        </div>
      </section>

      {id === 'elevate' && <TrackSwitch />}

      <nav aria-label={`${p.name} sections`} className="sticky top-18 z-30 border-b border-line bg-white/95 backdrop-blur-sm">
        <div className="wrap flex gap-1 overflow-x-auto py-2">
          {nav.map((s) => (
            <button key={s.id} onClick={() => scrollToId(s.id)} className="shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-mute transition hover:bg-soft hover:text-navy">
              {s.label}
            </button>
          ))}
        </div>
      </nav>

      <section id="overview" className="scroll-mt-32 py-20">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Programme introduction" title={`Why ${p.name}`} text={p.intro} color={p.accent} />
          </div>
          <Reveal>
            <p className="eyebrow text-mute">Objectives</p>
            <ul className="mt-4 space-y-2">
              {p.objectives.map((o, i) => (
                <li key={o.title}>
                  <button
                    aria-pressed={objective === i}
                    onClick={() => setObjective(i)}
                    onMouseEnter={() => setObjective(i)}
                    className="relative w-full rounded-xl border border-line p-5 text-left"
                  >
                    {objective === i && <motion.span layoutId={`objective-${p.id}`} className="absolute inset-0 rounded-xl" style={{ background: p.tint }} />}
                    <span className="relative flex gap-4">
                      <span className="font-display text-lg" style={{ color: p.accent }}>{i + 1}</span>
                      <span>
                        <span className="block font-bold">{o.title}</span>
                        <span className={`mt-1 block text-sm leading-relaxed text-mute ${objective === i ? '' : 'max-sm:hidden'}`}>{o.text}</span>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {children}

      <section id="outcomes" className="relative scroll-mt-32 overflow-hidden bg-navy py-20 text-white">
        <Ripples className="-right-48 -bottom-56 h-[38rem] w-[38rem] text-aqua" />
        <div className="wrap relative">
          <SectionHead eyebrow="Expected outcomes" title={`What ${p.name} is designed to deliver`} light />
          <div className="grid gap-px overflow-hidden rounded-2xl bg-white/15 md:grid-cols-3">
            {p.outcomes.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.12} className="bg-navy">
                <div className="h-full p-8 transition hover:bg-teal">
                  <Check size={22} className="text-aqua" />
                  <h3 className="mt-5 text-2xl font-medium">{o.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-aqua/80">{o.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <nav aria-label="Between pillars" className="py-14">
        <div className="wrap grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch">
          <Link to={`/${prev.id}`} className="group rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-lg" style={{ background: prev.tint }}>
            <span className="eyebrow flex items-center gap-2" style={{ color: prev.accent }}><ArrowLeft size={14} /> Previous pillar</span>
            <span className="mt-2 block font-display text-2xl">{prev.name}</span>
          </Link>
          <Link to="/" className="flex items-center justify-center rounded-2xl border border-line px-8 py-5 text-sm font-bold hover:bg-soft">
            All four pillars
          </Link>
          <Link to={`/${next.id}`} className="group rounded-2xl p-6 text-right transition hover:-translate-y-1 hover:shadow-lg" style={{ background: next.tint }}>
            <span className="eyebrow flex items-center justify-end gap-2" style={{ color: next.accent }}>Next pillar <ArrowRight size={14} /></span>
            <span className="mt-2 block font-display text-2xl">{next.name}</span>
          </Link>
        </div>
      </nav>
    </>
  )
}
