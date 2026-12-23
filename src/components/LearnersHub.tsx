import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bot, BookOpen, Check, ChartNoAxesColumn, Laptop, NotebookPen, Send, Smartphone, UsersRound } from 'lucide-react'
import { Reveal, SectionHead } from './ui'

const features = [
  { name: 'Learning Library', short: 'Library', icon: BookOpen, text: 'Courses, references and SOPs gathered in one place.' },
  { name: 'Mentor Connect', short: 'Mentors', icon: UsersRound, text: 'Find guidance and request a conversation with a mentor.' },
  { name: 'AI Learning Assistant', short: 'Assistant', icon: Bot, text: 'Ask for explanations, summaries and suggested next steps.' },
  { name: 'Action & Reflection', short: 'Actions', icon: NotebookPen, text: 'Turn learning into actions and record what changed.' },
  { name: 'Progress Tracking', short: 'Progress', icon: ChartNoAxesColumn, text: 'See how far each learning path has come.' },
]

const courses = [
  { title: 'Communicating with clarity', tag: 'Soft Skills', length: '20 min' },
  { title: 'SOP refresher: process basics', tag: 'Knowledge-Assisted SOP', length: '15 min' },
  { title: 'A safe and respectful workplace', tag: 'POSH', length: '30 min' },
  { title: 'Leading your first team', tag: 'Leadership', length: '45 min' },
]

const mentors = [
  { name: 'Mentor A', area: 'Leadership & people', initials: 'A' },
  { name: 'Mentor B', area: 'Functional excellence', initials: 'B' },
  { name: 'Mentor C', area: 'Communication', initials: 'C' },
]

const prompts = [
  { q: 'Summarise the SOP refresher', a: 'Three points to remember: follow the current version of the procedure, record each handover, and raise exceptions early with your manager.' },
  { q: 'How do I give useful feedback?', a: 'Describe the situation, name the behaviour you saw, explain its impact, then agree one next step together.' },
  { q: 'What should I learn next?', a: 'After communication basics, try a short module on collaboration, then apply it in one cross-functional task this week.' },
]

const actions = [
  'Use one feedback technique in a team conversation',
  'Review an SOP with a colleague',
  'Write three lines on what worked this week',
]

interface HubState {
  saved: string[]
  requested: string[]
  asked: number[]
  done: string[]
}

const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((x) => x !== value) : [...list, value])

function Screen({ tab, state, update }: { tab: number; state: HubState; update: (patch: Partial<HubState>) => void }) {
  const paths = [
    { name: 'Capability', value: 60 },
    { name: 'Compliance & process', value: 80 },
    { name: 'Actions applied', value: Math.round((state.done.length / actions.length) * 100) },
  ]
  const chip = 'shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition'

  if (tab === 0) {
    return (
      <ul className="grid gap-3 @lg:grid-cols-2">
        {courses.map((c) => {
          const saved = state.saved.includes(c.title)
          return (
            <li key={c.title} className="flex flex-col rounded-xl border border-line bg-white p-4">
              <span className="text-[0.65rem] font-bold tracking-widest text-mute uppercase">{c.tag}</span>
              <span className="mt-1 flex-1 font-display text-base">{c.title}</span>
              <span className="mt-3 flex items-center justify-between gap-2">
                <span className="text-xs text-mute">{c.length}</span>
                <button aria-pressed={saved} onClick={() => update({ saved: toggle(state.saved, c.title) })} className={`${chip} ${saved ? 'bg-teal text-white' : 'bg-aqua text-teal'}`}>
                  {saved ? 'Saved' : 'Save'}
                </button>
              </span>
            </li>
          )
        })}
      </ul>
    )
  }

  if (tab === 1) {
    return (
      <ul className="space-y-3">
        {mentors.map((m) => {
          const requested = state.requested.includes(m.name)
          return (
            <li key={m.name} className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-white p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage font-display text-teal">{m.initials}</span>
              <span className="min-w-32 flex-1">
                <span className="block text-sm font-bold">{m.name}</span>
                <span className="block text-xs text-mute">{m.area}</span>
              </span>
              <button aria-pressed={requested} onClick={() => update({ requested: toggle(state.requested, m.name) })} className={`${chip} ${requested ? 'bg-teal text-white' : 'bg-aqua text-teal'}`}>
                {requested ? 'Requested (demo)' : 'Request a session'}
              </button>
            </li>
          )
        })}
      </ul>
    )
  }

  if (tab === 2) {
    return (
      <div className="flex flex-col gap-3">
        <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-white p-3 text-sm">Hello. Pick a question to see how an assistant could respond.</p>
        <div aria-live="polite" className="flex flex-col gap-3">
          {state.asked.map((i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-3">
              <p className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-teal p-3 text-sm text-white">{prompts[i].q}</p>
              <p className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white p-3 text-sm">{prompts[i].a}</p>
            </motion.div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          {prompts.map((pr, i) =>
            state.asked.includes(i) ? null : (
              <button key={pr.q} onClick={() => update({ asked: [...state.asked, i] })} className="flex items-center gap-2 rounded-full border border-teal/30 bg-white px-3 py-2 text-xs font-bold text-teal hover:bg-aqua">
                {pr.q} <Send size={12} />
              </button>
            ),
          )}
          {state.asked.length > 0 && (
            <button onClick={() => update({ asked: [] })} className="px-2 text-xs font-bold text-mute underline">Reset chat</button>
          )}
        </div>
      </div>
    )
  }

  if (tab === 3) {
    return (
      <div>
        <p className="mb-3 text-sm text-mute">Tick an action once you have applied it. Progress updates straight away.</p>
        <ul className="space-y-3">
          {actions.map((a) => {
            const done = state.done.includes(a)
            return (
              <li key={a}>
                <button role="checkbox" aria-checked={done} onClick={() => update({ done: toggle(state.done, a) })} className="flex w-full items-center gap-3 rounded-xl border border-line bg-white p-4 text-left text-sm font-semibold">
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-teal ${done ? 'bg-teal text-white' : ''}`}>
                    {done && <Check size={14} />}
                  </span>
                  <span className={done ? 'text-mute line-through' : ''}>{a}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {[
          [state.saved.length, 'Saved'],
          [state.requested.length, 'Mentor requests'],
          [state.done.length, 'Actions done'],
        ].map(([value, label]) => (
          <div key={label} className="rounded-xl border border-line bg-white p-3 text-center">
            <span className="block font-display text-2xl text-teal">{value}</span>
            <span className="block text-xs text-mute">{label}</span>
          </div>
        ))}
      </div>
      <div className="space-y-4 rounded-xl border border-line bg-white p-4">
        {paths.map((path) => (
          <div key={path.name}>
            <div className="mb-1.5 flex justify-between text-xs font-bold">
              <span>{path.name}</span>
              <span>{path.value}%</span>
            </div>
            <div role="progressbar" aria-label={path.name} aria-valuenow={path.value} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-soft">
              <motion.div className="h-full rounded-full bg-teal" initial={{ width: 0 }} animate={{ width: `${path.value}%` }} transition={{ duration: 0.7 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function LearnersHub() {
  const [tab, setTab] = useState(0)
  const [device, setDevice] = useState<'laptop' | 'mobile'>('laptop')
  const [state, setState] = useState<HubState>({ saved: [], requested: [], asked: [], done: [] })
  const update = (patch: Partial<HubState>) => setState((s) => ({ ...s, ...patch }))
  const mobile = device === 'mobile'
  const feature = features[tab]

  return (
    <section id="hub" className="scroll-mt-32 bg-aqua/60 py-20">
      <div className="wrap">
        <SectionHead eyebrow="Learners Hub" title="A digital extension of the learning journey" text="Choose a feature and try it in the preview. This is a visual demonstration only: no user accounts, AI service or learning data are connected, and all content shown is sample content." />

        <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((f, i) => (
            <button key={f.name} aria-pressed={tab === i} onClick={() => setTab(i)} className={`rounded-2xl border p-5 text-left transition hover:-translate-y-1 ${tab === i ? 'border-navy bg-navy text-white shadow-xl' : 'border-transparent bg-white'}`}>
              <f.icon size={24} strokeWidth={1.5} />
              <span className="mt-3 block font-bold">{f.name}</span>
              <span className={`mt-1 block text-xs leading-relaxed ${tab === i ? 'text-aqua' : 'text-mute'}`}>{f.text}</span>
            </button>
          ))}
        </div>

        <div className="mb-6 flex justify-center">
          <div className="flex rounded-full border border-line bg-white p-1">
            {([['laptop', 'Laptop view', Laptop], ['mobile', 'Mobile view', Smartphone]] as const).map(([id, label, Icon]) => (
              <button key={id} aria-pressed={device === id} onClick={() => setDevice(id)} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${device === id ? 'bg-teal text-white' : 'text-mute'}`}>
                <Icon size={15} /> {label}
              </button>
            ))}
          </div>
        </div>

        <Reveal>
          <motion.div layout transition={{ duration: 0.4 }} className={`mx-auto bg-navy shadow-2xl shadow-navy/20 ${mobile ? 'max-w-80 rounded-[2.5rem] p-3' : 'max-w-4xl rounded-t-3xl rounded-b-md p-2 sm:p-3'}`}>
            <div className={`@container overflow-hidden bg-soft ${mobile ? 'rounded-[1.9rem]' : 'rounded-2xl'}`}>
              <div className="flex items-center justify-between gap-3 border-b border-line bg-white px-4 py-3">
                <span className="font-display text-lg text-teal">Learners Hub</span>
                <span className="rounded-full bg-beige px-3 py-1 text-[0.65rem] font-bold tracking-widest uppercase">Demo</span>
              </div>
              <div className={`flex flex-col ${mobile ? '' : '@2xl:flex-row'}`}>
                <div role="tablist" aria-label="Hub features" className={`flex justify-between gap-1 border-line bg-white p-2 ${mobile ? 'order-2 border-t' : 'border-b @2xl:w-44 @2xl:flex-col @2xl:justify-start @2xl:border-r @2xl:border-b-0'}`}>
                  {features.map((f, i) => (
                    <button key={f.name} role="tab" aria-selected={tab === i} aria-label={f.name} onClick={() => setTab(i)} className={`flex flex-1 flex-col items-center gap-1 rounded-lg px-1 py-2 text-[0.65rem] font-bold ${mobile ? '' : '@2xl:flex-none @2xl:flex-row @2xl:gap-2 @2xl:px-3 @2xl:text-xs'} ${tab === i ? 'bg-aqua text-teal' : 'text-mute hover:bg-soft'}`}>
                      <f.icon size={17} strokeWidth={1.7} />
                      <span className={mobile ? '' : 'hidden @md:inline'}>{f.short}</span>
                    </button>
                  ))}
                </div>
                <div role="tabpanel" className={`flex-1 overflow-y-auto p-4 ${mobile ? 'h-[26rem]' : 'h-[26rem] @2xl:p-6'}`}>
                  <AnimatePresence mode="wait">
                    <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                      <h3 className="mb-4 text-xl font-medium">{feature.name}</h3>
                      <Screen tab={tab} state={state} update={update} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
          {!mobile && <div aria-hidden className="mx-auto h-3 max-w-[60rem] rounded-b-3xl bg-navy/80" />}
        </Reveal>
      </div>
    </section>
  )
}
