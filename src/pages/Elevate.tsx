import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Search } from 'lucide-react'
import PillarPage, { scrollToId } from '../components/PillarPage'
import LearnersHub from '../components/LearnersHub'
import { Reveal, SectionHead } from '../components/ui'
import { areas, formats, shelves } from '../data/elevate'
import { pillarById } from '../data/pillars'
import { customerIntro, customerPath, customerTitle, developmentAreas } from '../data/customer'

const p = pillarById('elevate')

export default function Elevate() {
  const [shelf, setShelf] = useState<(typeof shelves)[number]>('All')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string>(areas[0].name)
  const [format, setFormat] = useState(0)
  const term = query.trim().toLowerCase()
  const visible = areas.filter(
    (a) => (shelf === 'All' || a.shelf === shelf) && [a.name, a.detail, ...a.topics].join(' ').toLowerCase().includes(term),
  )
  const book = visible.find((a) => a.name === selected) ?? visible[0]
  const active = formats[format]

  return (
    <PillarPage
      id="elevate"
      sections={[{ id: 'library', label: 'Learning library' }, { id: 'formats', label: 'Learning formats' }, { id: 'hub', label: 'Learners Hub' }, { id: 'crm', label: 'CRM programme' }]}
    >
      <section id="library" className="scroll-mt-32 bg-soft py-20">
        <div className="wrap">
          <SectionHead eyebrow="Key learning areas" title="The learning library" text="Eight areas of learning. Browse a shelf, search a topic and open a title." color={p.accent} />
          <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {shelves.map((s) => (
                <button key={s} aria-pressed={shelf === s} onClick={() => setShelf(s)} className={`rounded-full border px-4 py-2 text-sm font-bold transition ${shelf === s ? 'border-navy bg-navy text-white' : 'border-line bg-white text-mute hover:text-navy'}`}>
                  {s}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 focus-within:border-teal">
              <Search size={16} className="text-mute" />
              <span className="sr-only">Search learning areas</span>
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search learning areas" className="w-full bg-transparent text-sm outline-none" />
            </label>
          </div>

          {book ? (
            <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:items-start">
              <motion.ul layout className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <AnimatePresence mode="popLayout">
                  {visible.map((a) => {
                    const isSelected = book.name === a.name
                    return (
                      <motion.li key={a.name} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} whileHover={{ y: -6 }}>
                        <button
                          aria-pressed={isSelected}
                          onClick={() => setSelected(a.name)}
                          className={`flex h-52 w-full flex-col justify-between rounded-r-xl rounded-l-sm border border-l-8 p-4 text-left transition ${isSelected ? 'border-navy bg-navy text-white shadow-xl' : 'border-line border-l-[#86642f] bg-white hover:shadow-lg'}`}
                        >
                          <a.icon size={26} strokeWidth={1.4} />
                          <span>
                            <span className="block font-display text-lg leading-snug hyphens-auto">{a.name}</span>
                            <span className={`mt-2 block text-[0.65rem] font-bold tracking-widest uppercase ${isSelected ? 'text-aqua' : 'text-mute'}`}>{a.shelf}</span>
                          </span>
                        </button>
                      </motion.li>
                    )
                  })}
                </AnimatePresence>
              </motion.ul>
              <AnimatePresence mode="wait">
                <motion.div key={book.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} aria-live="polite" className="rounded-2xl border border-line bg-white p-8">
                  <p className="eyebrow" style={{ color: p.accent }}>{book.shelf}</p>
                  <h3 className="mt-3 text-3xl font-medium">{book.name}</h3>
                  <p className="mt-4 leading-relaxed text-mute">{book.detail}</p>
                  <ul className="mt-6 space-y-2">
                    {book.topics.map((t, i) => (
                      <li key={t} className="flex gap-3 rounded-lg px-4 py-3 text-sm font-semibold" style={{ background: p.tint }}>
                        <span style={{ color: p.accent }}>{String(i + 1).padStart(2, '0')}</span> {t}
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => scrollToId('hub')} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal hover:underline">
                    See it in the Learners Hub <ArrowRight size={15} />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-line bg-white p-10 text-center">
              <p className="font-display text-xl">No learning area matches that search.</p>
              <button onClick={() => { setQuery(''); setShelf('All') }} className="mt-4 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white">Clear search</button>
            </div>
          )}
        </div>
      </section>

      <section id="formats" className="scroll-mt-32 py-20">
        <div className="wrap">
          <SectionHead eyebrow="Learning formats" title="Six ways to learn" color={p.accent} />
          <Reveal>
            <div role="tablist" aria-label="Learning formats" className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
              {formats.map((f, i) => (
                <button key={f.name} role="tab" aria-selected={format === i} onClick={() => setFormat(i)} className={`flex flex-col items-center gap-3 px-3 py-6 text-center text-sm font-bold transition ${format === i ? 'bg-navy text-white' : 'bg-white hover:bg-soft'}`}>
                  <f.icon size={28} strokeWidth={1.4} />
                  {f.name}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={format} role="tabpanel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 grid gap-6 rounded-2xl p-8 md:grid-cols-[2fr_1fr]" style={{ background: p.tint }}>
                <div>
                  <h3 className="text-2xl font-medium">{active.name}</h3>
                  <p className="mt-2 leading-relaxed text-navy/80">{active.text}</p>
                </div>
                <div className="border-navy/15 md:border-l md:pl-6">
                  <p className="eyebrow" style={{ color: p.accent }}>Well suited to</p>
                  <p className="mt-2 font-display text-lg">{active.best}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </section>

      <LearnersHub />

      <section id="crm" className="scroll-mt-32 py-20">
        <div className="wrap">
          <Reveal>
            <div className="grid gap-10 rounded-3xl p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:items-center" style={{ background: p.tint }}>
              <div>
                <p className="eyebrow" style={{ color: p.accent }}>Also in Elevate</p>
                <h2 className="mt-3 text-3xl font-medium sm:text-4xl">{customerTitle}</h2>
                <p className="mt-4 leading-relaxed text-navy/80">{customerIntro}</p>
                <Link to={customerPath} className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-teal">
                  Open the CRM programme <ArrowRight size={16} />
                </Link>
              </div>
              <ul className="grid grid-cols-4 gap-3">
                {developmentAreas.map((a, i) => (
                  <motion.li key={a.name} title={a.name} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08, type: 'spring' }} className="flex aspect-square items-center justify-center rounded-2xl bg-white" style={{ color: p.accent }}>
                    <a.icon size={28} strokeWidth={1.4} />
                    <span className="sr-only">{a.name}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </PillarPage>
  )
}
