import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Blocks, HeartHandshake, Share2 } from 'lucide-react'
import { pillars } from '../data/pillars'
import { EcosystemNetwork, PillarArt } from '../components/art'
import { Reveal, SectionHead } from '../components/ui'
import { Constellation, CountUp, Ripples, ScrollBands, Tilt } from '../components/motion'
import { initiatives } from '../data/connect'
import { areas, formats } from '../data/elevate'
import { phases } from '../data/align'
import { ChapterRail, Introduction, Philosophy } from '../components/Story'
import { scrollToId } from '../components/PillarPage'

const purpose = [
  { title: 'Build capability.', icon: Blocks, text: 'Equip people with the skills, knowledge and confidence their roles ask for.', links: [0, 2, 3] },
  { title: 'Strengthen engagement.', icon: HeartHandshake, text: 'Make recognition, participation and wellbeing part of everyday work.', links: [1, 3] },
  { title: 'Create a collaborative environment and align to S.I.S.’s culture.', icon: Share2, text: 'Connect teams around shared values, expectations and ways of working.', links: [0, 1] },
]

const figures = [
  { value: pillars.length, label: 'Connected pillars' },
  { value: phases.length, label: 'Onboarding phases' },
  { value: initiatives.length, label: 'Engagement initiatives' },
  { value: areas.length, label: 'Learning areas' },
  { value: formats.length, label: 'Learning formats' },
]

const bands: [string[], string[]] = [
  ['Align', 'Connect', 'Elevate', 'Empower'],
  ['Connect people', 'Strengthen capabilities', 'Inspire growth'],
]

const journey = [
  { id: 0, title: 'A person joins', text: 'Align gives a clear start: purpose, values, role and readiness.' },
  { id: 1, title: 'They belong', text: 'Connect builds relationships, recognition and collaboration around them.' },
  { id: 2, title: 'They grow', text: 'Elevate develops capability continuously, supported by the Learners Hub.' },
  { id: 3, title: 'They lead', text: 'Empower turns capability into leadership, which shapes the next joiner’s experience.' },
]

export default function Home() {
  const [step, setStep] = useState(0)
  const stepPillar = pillars[journey[step].id]
  const hero = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const artY = useTransform(scrollYProgress, [0, 1], [0, -50])
  const artScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  return (
    <>
      <ChapterRail />
      <Introduction />
      <Philosophy />

      <section id="create" ref={hero} className="relative flex min-h-[calc(100svh-4.5rem)] scroll-mt-18 items-center overflow-hidden bg-soft">
        <div className="grid-paper absolute inset-0" />
        <Constellation />
        <div className="wrap relative grid items-center gap-10 py-20 lg:grid-cols-[1.2fr_1fr]">
          <motion.div style={{ y: textY }}>
            <Reveal>
              <img src={`${import.meta.env.BASE_URL}sis-logo.png`} alt="S.I.S." width={129} height={64} className="h-16 w-auto" />
              <p className="eyebrow mt-6 text-maroon">S.I.S. People Ecosystem</p>
              <h2 className="mt-5 text-4xl leading-[1.05] font-medium uppercase sm:text-6xl">
                Beyond the workplace. <span className="text-teal italic">Into the experience.</span>
              </h2>
              <p className="mt-6 max-w-xl font-display text-xl leading-snug sm:text-2xl">
                Creating meaningful workplace experiences that connect people, strengthen capabilities and inspire collective growth.
              </p>
              <div className="mt-6 max-w-xl space-y-4 leading-relaxed text-mute">
                <p>The workplace is more than a place where work gets done. It is where people interact, learn, collaborate, contribute and develop.</p>
                <p>The S.I.S. People Ecosystem brings together four interconnected development journeys to shape a more meaningful employee experience.</p>
                <p>From organisational alignment and employee engagement to continuous learning and leadership development, each journey is designed to make workplace experiences more purposeful and impactful.</p>
              </div>
              <div className="mt-9 flex flex-wrap gap-3">
                <button onClick={() => scrollToId('pillars')} className="group inline-flex items-center gap-3 rounded-full bg-navy px-7 py-4 text-sm font-bold text-white uppercase transition hover:-translate-y-0.5 hover:bg-teal">
                  Explore the ecosystem <ArrowDown size={16} className="transition group-hover:translate-y-1" />
                </button>
                <button onClick={() => scrollToId('approach')} className="rounded-full border border-navy/25 px-7 py-4 text-sm font-bold uppercase transition hover:border-navy hover:bg-white">
                  Discover our approach
                </button>
              </div>
            </Reveal>
          </motion.div>
          <motion.div style={{ y: artY, scale: artScale }} className="flex justify-center"><EcosystemNetwork /></motion.div>
        </div>
      </section>

      <div className="bg-teal py-12 text-white">
        <Reveal className="wrap text-center">
          <p className="font-display text-2xl leading-snug uppercase sm:text-3xl">Four journeys. One connected workplace experience.</p>
        </Reveal>
      </div>

      <section aria-label="The ecosystem in numbers" className="border-b border-line">
        <dl className="wrap grid grid-cols-2 gap-y-8 py-10 sm:grid-cols-3 lg:grid-cols-5">
          {figures.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.08} className="flex flex-col-reverse border-l-2 border-teal pl-5">
              <dt className="text-sm text-mute">{f.label}</dt>
              <dd className="font-display text-5xl text-teal"><CountUp to={f.value} /></dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <div className="flex justify-center" aria-hidden>
        <motion.div initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="h-24 w-px origin-top bg-teal" />
      </div>

      <ScrollBands rows={bands} />

      <section id="pillars" className="scroll-mt-20 py-20">
        <div className="wrap">
          <SectionHead eyebrow="The ecosystem" title="Four interconnected pillars" text="Each journey stands on its own and feeds the next. Choose one to explore its programme in detail." />
          <div className="grid gap-6 md:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.id} delay={(i % 2) * 0.12}>
                <Tilt className="h-full" glow={`${p.accent}1f`}>
                  <Link to={`/${p.id}`} className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-8 transition-shadow duration-300 hover:shadow-2xl hover:shadow-navy/10 sm:p-10">
                    <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 group-hover:scale-y-100 group-focus-visible:scale-y-100" style={{ background: p.tint }} />
                    <span className="relative flex items-start justify-between gap-4">
                      <span className="font-display text-5xl" style={{ color: p.accent }}>{p.number}</span>
                      <PillarArt id={p.id} color={p.accent} className="h-32 w-44 transition duration-500 group-hover:scale-110" />
                    </span>
                    <div className="relative mt-6 flex items-center gap-3">
                      <p.icon size={24} strokeWidth={1.5} style={{ color: p.accent }} />
                      <h3 className="text-4xl font-medium">{p.name}</h3>
                    </div>
                    <span className="relative mt-2 font-display text-lg italic" style={{ color: p.accent }}>{p.programme}</span>
                    <span className="eyebrow relative mt-1 text-mute">{p.focus}</span>
                    <span className="relative mt-4 flex-1 text-sm leading-relaxed text-navy/80">{p.summary}</span>
                    <span className="relative mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white">
                      Explore {p.name} <ArrowRight size={16} className="transition group-hover:translate-x-1.5" />
                    </span>
                  </Link>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="purpose" className="scroll-mt-20 py-24">
        <div className="wrap">
          <SectionHead eyebrow="Our shared purpose" title="One direction for every person’s development" />
          <div className="grid gap-10 md:grid-cols-3">
            {purpose.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.12}>
                <div className="group h-full border-t-2 border-navy pt-6">
                  <item.icon size={30} strokeWidth={1.4} className="text-teal transition group-hover:-translate-y-1" />
                  <h3 className="mt-5 text-2xl leading-snug font-medium">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mute">{item.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.links.map((n) => (
                      <Link key={n} to={`/${pillars[n].id}`} className="rounded-full px-3 py-1.5 text-xs font-bold transition hover:-translate-y-0.5" style={{ background: pillars[n].tint, color: pillars[n].accent }}>
                        {pillars[n].name}
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="relative scroll-mt-18 overflow-hidden bg-navy py-24 text-white">
        <Ripples className="-top-40 -right-40 h-[40rem] w-[40rem] text-aqua" />
        <div className="wrap relative">
          <SectionHead eyebrow="How it connects" title="A continuous cycle of development" text="Follow one person through the ecosystem." light />
          <div role="tablist" aria-label="Employee journey" className="grid grid-cols-4 gap-2">
            {journey.map((j, i) => (
              <button key={j.title} role="tab" aria-selected={step === i} onClick={() => setStep(i)} className="group self-start text-left">
                <span className="block h-1 overflow-hidden rounded-full bg-white/15">
                  <motion.span className="block h-full bg-aqua" animate={{ width: step >= i ? '100%' : '0%' }} />
                </span>
                <span className={`mt-4 block font-display text-base sm:text-xl ${step === i ? 'text-white' : 'text-white/55 group-hover:text-white'}`}>{j.title}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-white p-8 text-navy sm:flex-row sm:items-center">
              <div>
                <p className="eyebrow" style={{ color: stepPillar.accent }}>{stepPillar.number} {stepPillar.name}</p>
                <p className="mt-2 max-w-xl font-display text-2xl">{journey[step].text}</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <button onClick={() => setStep((step + 1) % journey.length)} className="rounded-full border border-line px-5 py-3 text-sm font-bold hover:bg-soft">
                  {step === journey.length - 1 ? 'Start again' : 'Next step'}
                </button>
                <Link to={`/${stepPillar.id}`} className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-teal">
                  Open {stepPillar.name} <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
