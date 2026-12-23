import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Flag } from 'lucide-react'
import PillarPage from '../components/PillarPage'
import { Accordion, Reveal, SectionHead } from '../components/ui'
import { approach, phases } from '../data/align'
import { pillarById } from '../data/pillars'

const p = pillarById('align')

export default function Align() {
  const [active, setActive] = useState(0)
  const phase = phases[active]

  return (
    <PillarPage id="align" sections={[{ id: 'journey', label: 'Three-phase journey' }, { id: 'approach', label: 'Approach' }]}>
      <section id="journey" className="scroll-mt-32 bg-soft py-20">
        <div className="wrap">
          <SectionHead eyebrow="Programme phases" title="A three-phase journey" text="Select a phase to see its components and focus skills." color={p.accent} />

          <div className="relative mb-10">
            <div className="absolute top-7 right-[16.66%] left-[16.66%] h-0.5 bg-line">
              <motion.div className="h-full bg-teal" animate={{ width: `${active * 50}%` }} transition={{ duration: 0.5 }} />
            </div>
            <div role="tablist" aria-label="Onboarding phases" className="relative grid grid-cols-3 gap-2">
              {phases.map((item, i) => (
                <button key={item.title} role="tab" aria-selected={active === i} onClick={() => setActive(i)} className="group flex flex-col items-center text-center">
                  <span className={`flex h-14 w-14 items-center justify-center rounded-full border-2 transition group-hover:scale-110 ${i <= active ? 'border-teal bg-teal text-white' : 'border-line bg-white text-teal'}`}>
                    <item.icon size={22} strokeWidth={1.6} />
                  </span>
                  <span className="eyebrow mt-4 text-mute">Phase {i + 1}</span>
                  <span className={`mt-1 font-display text-base sm:text-xl ${active === i ? 'text-navy' : 'text-mute'}`}>{item.title}</span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              role="tabpanel"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid overflow-hidden rounded-3xl border border-line bg-white lg:grid-cols-[1fr_1.6fr]"
            >
              <div className="flex flex-col bg-teal p-8 text-white sm:p-10">
                <p className="eyebrow text-aqua">Phase {active + 1} of {phases.length}</p>
                <h3 className="mt-3 text-4xl font-medium">{phase.title}</h3>
                <p className="mt-3 font-display text-lg text-aqua italic">{phase.tagline}</p>
                <p className="eyebrow mt-10 text-aqua">Focus skills</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {phase.skills.map((s) => <li key={s} className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold">{s}</li>)}
                </ul>
                <div className="mt-auto flex gap-3 pt-10">
                  <button disabled={active === 0} onClick={() => setActive(active - 1)} aria-label="Previous phase" className="rounded-full border border-white/30 p-3 transition hover:bg-white/10 disabled:cursor-default disabled:opacity-30">
                    <ArrowLeft size={18} />
                  </button>
                  <button onClick={() => setActive((active + 1) % phases.length)} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-teal">
                    {active === phases.length - 1 ? <>Restart journey <Flag size={16} /></> : <>Next phase <ArrowRight size={16} /></>}
                  </button>
                </div>
              </div>
              <div className="p-8 sm:p-10">
                <p className="eyebrow mb-4 text-mute">Programme components</p>
                <Accordion items={phase.components} color={p.accent} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section id="approach" className="scroll-mt-32 py-20">
        <div className="wrap">
          <SectionHead eyebrow="Implementation approach" title="How the journey is delivered" color={p.accent} />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((a, i) => (
              <li key={a.name}>
                <Reveal delay={i * 0.1} className="h-full">
                  <div className="h-full rounded-2xl border border-line p-6 transition hover:-translate-y-1 hover:border-teal hover:shadow-lg">
                    <span className="font-display text-3xl text-teal">0{i + 1}</span>
                    <h3 className="mt-4 text-xl font-medium">{a.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mute">{a.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </PillarPage>
  )
}
