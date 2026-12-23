import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import PillarPage from '../components/PillarPage'
import { Collapse, Reveal, SectionHead } from '../components/ui'
import { activities, initiatives, rhythm, themes, type Theme } from '../data/connect'
import { pillarById } from '../data/pillars'

const p = pillarById('connect')

export default function Connect() {
  const [theme, setTheme] = useState<Theme>('All')
  const [open, setOpen] = useState<string | null>(null)
  const [activity, setActivity] = useState(0)
  const [beat, setBeat] = useState(0)
  const visible = initiatives.filter((i) => theme === 'All' || i.theme === theme)
  const current = activities[activity]

  return (
    <PillarPage
      id="connect"
      sections={[{ id: 'initiatives', label: 'Initiatives' }, { id: 'activities', label: 'Activities' }, { id: 'rhythm', label: 'Engagement rhythm' }]}
    >
      <section id="initiatives" className="scroll-mt-32 bg-soft py-20">
        <div className="wrap">
          <SectionHead eyebrow="Key initiatives" title="Ten ways to take part" text="Filter by theme, then open any initiative to read more." color={p.accent} />
          <div className="mb-8 flex flex-wrap gap-2">
            {themes.map((t) => (
              <button
                key={t}
                aria-pressed={theme === t}
                onClick={() => { setTheme(t); setOpen(null) }}
                className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${theme === t ? 'border-navy bg-navy text-white' : 'border-line bg-white text-mute hover:text-navy'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <motion.ul layout className="grid items-start gap-4 sm:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visible.map((item) => {
                const isOpen = open === item.name
                const panel = `initiative-${initiatives.indexOf(item)}`
                return (
                  <motion.li
                    key={item.name}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`rounded-2xl border bg-white transition-shadow hover:shadow-lg ${isOpen ? 'border-[#3d7354] shadow-lg' : 'border-line'}`}
                  >
                    <button className="group flex w-full items-center gap-4 p-5 text-left sm:p-6" aria-expanded={isOpen} aria-controls={panel} onClick={() => setOpen(isOpen ? null : item.name)}>
                      <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full transition group-hover:scale-110" style={{ background: p.tint, color: p.accent }}>
                        <item.icon size={24} strokeWidth={1.5} />
                      </span>
                      <span className="flex-1">
                        <span className="block font-display text-xl">{item.name}</span>
                        <span className="block text-sm text-mute">{item.short}</span>
                      </span>
                      <span style={{ color: p.accent }}>{isOpen ? <Minus size={20} /> : <Plus size={20} />}</span>
                    </button>
                    <Collapse open={isOpen} id={panel}>
                      <div className="border-t border-line px-6 py-5">
                        <p className="leading-relaxed">{item.detail}</p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {item.includes.map((x) => <li key={x} className="rounded-full px-3 py-1.5 text-xs font-bold" style={{ background: p.tint }}>{x}</li>)}
                        </ul>
                        <p className="eyebrow mt-4 text-mute">Theme: {item.theme}</p>
                      </div>
                    </Collapse>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </motion.ul>
        </div>
      </section>

      <section id="activities" className="scroll-mt-32 py-20">
        <div className="wrap">
          <SectionHead eyebrow="Additional engagement activities" title="Small moments that keep energy up" color={p.accent} />
          <Reveal className="grid gap-4 lg:grid-cols-[1fr_1.3fr]">
            <div role="tablist" aria-label="Engagement activities" aria-orientation="vertical" className="flex flex-col gap-2">
              {activities.map((a, i) => (
                <button key={a.name} role="tab" aria-selected={activity === i} onClick={() => setActivity(i)} className={`flex items-center gap-3 rounded-xl border px-5 py-4 text-left font-bold transition ${activity === i ? 'border-navy bg-navy text-white' : 'border-line hover:translate-x-1 hover:bg-soft'}`}>
                  <a.icon size={20} strokeWidth={1.6} /> {a.name}
                </button>
              ))}
            </div>
            <div role="tabpanel" className="relative flex min-h-72 items-center overflow-hidden rounded-3xl p-8 sm:p-12" style={{ background: p.tint }}>
              <AnimatePresence mode="wait">
                <motion.div key={activity} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <current.icon size={48} strokeWidth={1.2} style={{ color: p.accent }} />
                  <h3 className="mt-6 text-3xl font-medium">{current.name}</h3>
                  <p className="mt-3 max-w-md text-lg leading-relaxed text-navy/80">{current.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="rhythm" className="scroll-mt-32 bg-soft py-20">
        <div className="wrap">
          <SectionHead eyebrow="Implementation approach" title="A suggested engagement rhythm" text="An illustrative cadence. The final calendar is set with teams and leadership." color={p.accent} />
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {rhythm.map((r, i) => (
              <button key={r.name} aria-pressed={beat === i} onClick={() => setBeat(i)} className="self-start text-left">
                <span className={`block h-1.5 rounded-full transition-colors ${beat >= i ? 'bg-[#3d7354]' : 'bg-line'}`} />
                <span className={`mt-3 block font-display text-xl ${beat === i ? '' : 'text-mute'}`}>{r.name}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={beat} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-8 rounded-2xl border border-line bg-white p-8">
              <p className="font-display text-2xl">{rhythm[beat].text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {rhythm[beat].items.map((x) => <li key={x} className="rounded-full px-4 py-2 text-sm font-bold" style={{ background: p.tint }}>{x}</li>)}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </PillarPage>
  )
}
