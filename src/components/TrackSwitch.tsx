import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { customerPath, customerTitle } from '../data/customer'

export default function TrackSwitch() {
  return (
    <nav aria-label="Elevate tracks" className="border-b border-line bg-white">
      <div className="wrap flex flex-col gap-2 py-4 sm:flex-row sm:items-center">
        <span className="eyebrow mr-3 text-mute">Elevate tracks</span>
        {[
          { to: '/elevate', label: 'Learning & Development' },
          { to: customerPath, label: customerTitle },
        ].map((t) => (
          <NavLink key={t.to} to={t.to} end className={({ isActive }) => `relative rounded-full border px-5 py-2.5 text-sm font-bold transition ${isActive ? 'border-navy text-white' : 'border-line text-mute hover:text-navy'}`}>
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId="track-mark" className="absolute inset-0 rounded-full bg-navy" />}
                <span className="relative">{t.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
