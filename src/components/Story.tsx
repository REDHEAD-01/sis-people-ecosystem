import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Reveal } from './ui'
import { scrollToId } from './PillarPage'

const logo = `${import.meta.env.BASE_URL}nxg-logo.png`

const chapters = [
  { id: 'who', label: 'Who we are' },
  { id: 'believe', label: 'What we believe' },
  { id: 'create', label: 'What we create' },
  { id: 'approach', label: 'How it works' },
]

const paragraphs = [
  'NXG Talent Lab is a people and organisational development initiative focused on strengthening workplace capabilities, enhancing employee experiences and enabling organisations to grow through people.',
  'We believe that organisational excellence is built not just through processes and performance, but through the capabilities, connections and experiences of the people who drive it.',
  'Through thoughtfully designed learning experiences, employee engagement initiatives and organisational development interventions, we work towards creating workplaces where individuals are equipped to contribute, collaborate and continuously evolve.',
]

const questions = [
  'What if every interaction created a connection?',
  'What if every experience brought people closer to a shared purpose?',
  'What if people came together, exchanged perspectives and discovered new possibilities?',
  'What if experiences became opportunities for growth?',
]

export function ChapterRail() {
  const [active, setActive] = useState('who')

  useEffect(() => {
    const update = () => {
      const passed = chapters.filter((c) => (document.getElementById(c.id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight / 2)
      setActive(passed.at(-1)?.id ?? 'who')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <nav aria-label="Story chapters" className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col gap-1 rounded-full border border-line bg-white/95 px-1.5 py-2 shadow-lg min-[1360px]:flex">
      {chapters.map((c) => (
        <button key={c.id} onClick={() => scrollToId(c.id)} aria-label={c.label} aria-current={active === c.id} className="group relative flex h-7 w-7 items-center justify-center">
          <span className={`w-2 rounded-full transition-all duration-300 ${active === c.id ? 'h-5 bg-teal' : 'h-2 bg-line group-hover:bg-teal'}`} />
          <span className="pointer-events-none absolute right-10 rounded-full bg-navy px-3 py-1 text-xs font-bold whitespace-nowrap text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">{c.label}</span>
        </button>
      ))}
    </nav>
  )
}

export function Introduction() {
  return (
    <section id="who" className="relative flex min-h-[calc(100svh-4.5rem)] scroll-mt-18 items-center overflow-hidden">
      <svg aria-hidden viewBox="0 0 400 400" className="pointer-events-none absolute -top-10 -right-24 h-[34rem] w-[34rem] text-[#7a0c14]/15" fill="none" stroke="currentColor">
        {[0, 1, 2].map((i) => (
          <motion.rect key={i} x={90 + i * 28} y={90 + i * 28} width={220 - i * 56} height={220 - i * 56} transform="rotate(45 200 200)" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, delay: i * 0.25 }} />
        ))}
      </svg>
      <div className="wrap relative py-16">
        <Reveal>
          <img src={logo} alt="NXG Talent Lab" className="h-auto w-64 sm:w-80" />
        </Reveal>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal delay={0.1}>
            <h1 className="text-4xl leading-tight font-medium uppercase sm:text-5xl">Introducing NXG Talent Lab</h1>
            <motion.span aria-hidden initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5, duration: 0.9 }} className="mt-7 block h-0.5 w-24 origin-left bg-[#b8892b]" />
            <p className="eyebrow mt-6 leading-loose text-[#7a0c14]">
              Advancing capabilities.
              <br />
              Enabling excellence.
            </p>
          </Reveal>
          <div className="space-y-5">
            {paragraphs.map((text, i) => (
              <Reveal key={text} delay={0.15 + i * 0.12}>
                <p className={`leading-relaxed ${i === 0 ? 'text-lg text-navy' : 'text-mute'}`}>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal>
          <div className="mt-14 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl font-display text-2xl leading-snug italic">Our focus is simple: To make every people experience an opportunity for progress.</p>
            <button onClick={() => scrollToId('believe')} className="group flex w-fit shrink-0 items-center gap-3 text-sm font-bold">
              What we believe
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#141518] text-white transition group-hover:translate-y-1">
                <ArrowDown size={18} />
              </span>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Question({ text, number }: { text: string; number: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'start 0.55'] })
  const opacity = useTransform(scrollYProgress, [0, 1], [0.08, 1])
  const x = useTransform(scrollYProgress, [0, 1], [32, 0])

  return (
    <li ref={ref} className="border-t border-white/10">
      <motion.div style={reduced ? undefined : { opacity, x }} className="grid gap-3 py-12 sm:grid-cols-[6rem_1fr] sm:py-16">
        <span className="font-display text-lg text-[#c2a66b]">0{number}</span>
        <p className="font-display text-3xl leading-snug sm:text-4xl">{text}</p>
      </motion.div>
    </li>
  )
}

export function Philosophy() {
  return (
    <section id="believe" className="scroll-mt-18 bg-[#141518] py-28 text-white">
      <div className="wrap max-w-4xl">
        <Reveal>
          <p className="eyebrow text-white/60">Our philosophy</p>
          <h2 className="mt-6 text-4xl leading-tight font-medium uppercase sm:text-6xl">What if workplace experiences could mean more?</h2>
        </Reveal>
        <ol className="mt-16">
          {questions.map((q, i) => <Question key={q} text={q} number={i + 1} />)}
        </ol>
        <div className="border-t border-white/10 pt-20 text-center">
          <motion.span aria-hidden initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="mx-auto block h-16 w-px origin-top bg-[#c2a66b]" />
          <Reveal>
            <p className="mt-10 font-display text-3xl leading-snug text-[#c2a66b] italic sm:text-5xl">
              Because meaningful experiences can change the way people connect, collaborate and grow.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
