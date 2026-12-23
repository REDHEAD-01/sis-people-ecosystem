import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { pillars } from '../data/pillars'
import { customerPath } from '../data/customer'

const logo = `${import.meta.env.BASE_URL}sis-logo.png`

export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { scrollYProgress } = useScroll()
  const width = useSpring(scrollYProgress, { stiffness: 140, damping: 26 })

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-sm">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Link to="/" aria-label="S.I.S. People Ecosystem home" className="flex items-center gap-4">
          <img src={logo} alt="S.I.S." width={89} height={44} className="h-11 w-auto" />
          <span className="eyebrow hidden border-l border-line pl-4 text-mute sm:block">People Ecosystem</span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {[{ to: '/', label: 'Ecosystem' }, ...pillars.map((p) => ({ to: `/${p.id}`, label: p.name }))].map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className="relative py-2 text-sm font-semibold text-navy/70 hover:text-navy">
              {({ isActive }) => (
                <>
                  <span className={isActive ? 'text-navy' : undefined}>{item.label}</span>
                  {isActive && <motion.span layoutId="nav-mark" className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-maroon" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <button
          className="rounded-full border border-line p-2.5 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t border-line bg-white md:hidden"
          >
            <div className="wrap flex flex-col py-3">
              <NavLink to="/" end onClick={() => setOpen(false)} className="py-3 font-semibold">Ecosystem</NavLink>
              {pillars.map((p) => (
                <NavLink key={p.id} to={`/${p.id}`} end onClick={() => setOpen(false)} className="flex items-center gap-3 border-t border-line py-3 font-semibold">
                  <p.icon size={18} style={{ color: p.accent }} />
                  {p.name}
                  <span className="ml-auto text-xs font-medium text-mute">{p.programme}</span>
                </NavLink>
              ))}
              <NavLink to={customerPath} onClick={() => setOpen(false)} className="border-t border-line py-3 pl-8 text-sm font-semibold">
                Elevate: Customer Experience (CRM)
              </NavLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      <motion.div aria-hidden className="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-teal" style={{ scaleX: width }} />
    </header>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-soft">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_2fr]">
        <div>
          <img src={logo} alt="S.I.S." width={113} height={56} className="h-14 w-auto" />
          <p className="mt-4 font-display text-xl text-teal">Beyond the workplace. Into the experience.</p>
          <p className="mt-2 max-w-sm text-sm text-mute">Four journeys. One connected workplace experience.</p>
          <img src={`${import.meta.env.BASE_URL}nxg-logo.png`} alt="NXG Talent Lab" className="mt-8 h-auto w-44" />
        </div>
        <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
          {pillars.map((p) => (
            <li key={p.id}>
              <Link to={`/${p.id}`} className="group block border-t border-line pt-3">
                <span className="eyebrow" style={{ color: p.accent }}>{p.number} {p.name}</span>
                <span className="mt-1 block font-display text-lg group-hover:underline">{p.programme}</span>
                <span className="text-sm text-mute">{p.focus}</span>
              </Link>
              {p.id === 'elevate' && (
                <Link to={customerPath} className="mt-2 block text-sm font-semibold text-teal hover:underline">
                  Customer Experience (CRM) track
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
