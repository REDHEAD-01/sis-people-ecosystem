import { Fragment, useId, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({ eyebrow, title, text, color, light }: { eyebrow: string; title: string; text?: string; color?: string; light?: boolean }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className={`eyebrow ${light ? 'text-aqua' : 'text-teal'}`} style={color ? { color } : undefined}>{eyebrow}</p>
      <motion.h2
        className="mt-3 text-3xl leading-tight font-medium sm:text-4xl"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.06 }}
      >
        {title.split(' ').map((word, i) => (
          <Fragment key={i}>
            <span className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top">
              <motion.span className="inline-block" variants={{ hidden: { y: '110%' }, shown: { y: 0 } }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                {word}
              </motion.span>
            </span>{' '}
          </Fragment>
        ))}
      </motion.h2>
      {text && <p className={`mt-4 leading-relaxed ${light ? 'text-aqua/80' : 'text-mute'}`}>{text}</p>}
    </Reveal>
  )
}

export function Collapse({ open, id, children }: { open: boolean; id?: string; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={id}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Accordion({ items, color = '#124b59' }: { items: { name: string; detail: string }[]; color?: string }) {
  const [open, setOpen] = useState<number | null>(0)
  const base = useId()
  return (
    <ul className="border-t border-line">
      {items.map((item, i) => (
        <li key={item.name} className="border-b border-line">
          <button
            className="flex w-full items-center justify-between gap-4 py-4 text-left font-semibold"
            aria-expanded={open === i}
            aria-controls={`${base}-${i}`}
            onClick={() => setOpen(open === i ? null : i)}
          >
            {item.name}
            <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="shrink-0" style={{ color }}>
              <Plus size={18} />
            </motion.span>
          </button>
          <Collapse open={open === i} id={`${base}-${i}`}>
            <p className="pr-10 pb-5 text-sm leading-relaxed text-mute">{item.detail}</p>
          </Collapse>
        </li>
      ))}
    </ul>
  )
}
