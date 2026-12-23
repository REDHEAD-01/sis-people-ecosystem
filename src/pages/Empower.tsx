import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, RefreshCw, Search } from 'lucide-react'
import PillarPage, { scrollToId } from '../components/PillarPage'
import { Accordion, Reveal, SectionHead } from '../components/ui'
import { stages, understanding } from '../data/empower'
import { pillarById } from '../data/pillars'

const p = pillarById('empower')
const lab = stages[4]
const dots = [
  'left-1/2 top-0 -translate-x-1/2',
  'right-0 top-1/2 -translate-y-1/2',
  'left-1/2 bottom-0 -translate-x-1/2',
  'left-0 top-1/2 -translate-y-1/2',
]

export default function Empower() {
  const [need, setNeed] = useState(0)
  const [stage, setStage] = useState(0)
  const [step, setStep] = useState(0)
  const current = stages[stage]

  return (
    <PillarPage
      id="empower"
      sections={[{ id: 'understanding', label: 'Understanding' }, { id: 'framework', label: 'Leadership journey' }, { id: 'action-lab', label: 'Action Lab' }]}
    >
      <section id="understanding" className="scroll-mt-32 bg-soft py-20">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHead eyebrow="Start here: Understanding" title="Begin with what leaders actually need" text="Initial leadership needs identification through stakeholder discussions." color={p.accent} />
          <Reveal>
            <ol className="space-y-3">
              {understanding.map((u, i) => (
                <li key={u.name}>
                  <button aria-expanded={need === i} onClick={() => setNeed(i)} className={`flex w-full gap-4 rounded-2xl border bg-white p-5 text-left transition hover:shadow-md ${need === i ? 'border-maroon' : 'border-line'}`}>
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold ${need === i ? 'bg-maroon text-white' : 'bg-soft text-maroon'}`}>
                      {i === 0 ? <Search size={17} /> : i + 1}
                    </span>
                    <span>
                      <span className="block font-display text-xl">{u.name}</span>
                      {need === i && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 block text-sm leading-relaxed text-mute">{u.text}</motion.span>}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section id="framework" className="scroll-mt-32 py-20">
        <div className="wrap">
          <SectionHead eyebrow="Leadership framework" title="The leadership journey" text="Four connected pillars and an Action Lab. Select a stage on the timeline." color={p.accent} />

          <div className="relative">
            <div className="absolute top-8 right-[10%] left-[10%] h-0.5 bg-line">
              <motion.div className="h-full bg-maroon" animate={{ width: `${stage * 25}%` }} transition={{ duration: 0.5 }} />
            </div>
            <div role="tablist" aria-label="Leadership stages" className="relative grid grid-cols-5 gap-1">
              {stages.map((s, i) => (
                <button key={s.number} role="tab" aria-selected={stage === i} aria-label={`${s.number} ${s.title}`} onClick={() => setStage(i)} className="group flex flex-col items-center text-center">
                  <motion.span animate={{ scale: stage === i ? 1.12 : 1 }} className={`flex h-12 w-12 items-center justify-center rounded-full border-2 sm:h-16 sm:w-16 ${i <= stage ? 'border-maroon bg-maroon text-white' : 'border-line bg-white text-maroon group-hover:border-maroon'}`}>
                    <s.icon size={22} strokeWidth={1.5} />
                  </motion.span>
                  <span className="mt-4 font-display text-lg text-maroon">{s.number}</span>
                  <span className={`hidden text-sm font-bold md:block ${stage === i ? '' : 'text-mute'}`}>{s.title}</span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={stage} role="tabpanel" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-10 grid overflow-hidden rounded-3xl border border-line lg:grid-cols-[1fr_1.5fr]">
              <div className="flex flex-col p-8 sm:p-10" style={{ background: p.tint }}>
                <span className="font-display text-7xl text-maroon">{current.number}</span>
                <h3 className="mt-4 text-3xl font-medium">{current.title}</h3>
                <p className="mt-3 text-navy/80">{current.line}</p>
                <button onClick={() => setStage((stage + 1) % stages.length)} className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-teal lg:mt-auto">
                  {stage === stages.length - 1 ? 'Back to 01' : `Next: ${stages[stage + 1].title}`} <ArrowRight size={16} />
                </button>
              </div>
              <div className="bg-white p-8 sm:p-10">
                <Accordion items={current.items} color={p.accent} />
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stages.slice(0, 4).map((s, i) => (
              <Reveal key={s.number} delay={i * 0.08}>
                <button aria-pressed={stage === i} onClick={() => { setStage(i); scrollToId('framework') }} className={`h-full w-full rounded-2xl border border-t-4 p-5 text-left transition hover:-translate-y-1 hover:shadow-lg ${stage === i ? 'border-maroon' : 'border-line border-t-maroon/40'}`}>
                  <span className="eyebrow text-maroon">{s.number}</span>
                  <span className="mt-2 block font-display text-lg">{s.title}</span>
                  <span className="mt-1 block text-sm text-mute">{s.items.length} initiatives</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="action-lab" className="scroll-mt-32 bg-beige py-20">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHead eyebrow="05 · Action Lab" title="Where learning becomes practice" text="A repeating cycle that carries every stage into real work." color={p.accent} />
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} aria-live="polite" className="rounded-2xl bg-white p-7">
                <p className="eyebrow text-maroon">Step {step + 1} of {lab.items.length}</p>
                <h3 className="mt-2 text-2xl font-medium">{lab.items[step].name}</h3>
                <p className="mt-2 text-mute">{lab.items[step].detail}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <Reveal>
            <div className="relative mx-auto aspect-square w-full max-w-md">
              <div className="absolute inset-12 rounded-full border-2 border-dashed border-maroon/40" />
              <button onClick={() => setStep((step + 1) % lab.items.length)} className="absolute inset-0 m-auto flex h-32 w-32 flex-col items-center justify-center gap-2 rounded-full bg-navy text-sm font-bold text-white transition hover:bg-teal">
                <motion.span animate={{ rotate: step * 90 }}><RefreshCw size={26} strokeWidth={1.5} /></motion.span>
                Next step
              </button>
              {['Apply', 'Reflect', 'Share', 'Measure'].map((label, i) => (
                <button key={label} aria-pressed={step === i} aria-label={lab.items[i].name} onClick={() => setStep(i)} className={`absolute flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 text-sm font-bold transition hover:border-maroon ${dots[i]} ${step === i ? 'border-maroon bg-maroon text-white' : 'border-white bg-white'}`}>
                  <span className="font-display text-xl">{i + 1}</span>
                  {label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </PillarPage>
  )
}
