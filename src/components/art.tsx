import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { pillars, type PillarId } from '../data/pillars'

const spots = [
  { x: 280, y: 92 },
  { x: 468, y: 280 },
  { x: 280, y: 468 },
  { x: 92, y: 280 },
]

const people = [
  [132, 130], [176, 74], [78, 178], [430, 126], [386, 70], [486, 182],
  [428, 432], [488, 378], [378, 494], [134, 430], [74, 376], [184, 490],
]

export function EcosystemNetwork() {
  const navigate = useNavigate()
  const reduced = useReducedMotion()
  const [active, setActive] = useState<number | null>(null)
  const current = active === null ? null : pillars[active]

  return (
    <svg viewBox="0 0 560 560" className="h-auto w-full max-w-[35rem]" role="group" aria-label="The four connected pillars of the S.I.S. People Ecosystem">
      <circle cx="280" cy="280" r="188" fill="none" stroke="#124b59" strokeOpacity="0.25" />
      <circle cx="280" cy="280" r="244" fill="none" stroke="#124b59" strokeOpacity="0.14" strokeDasharray="2 8" className="spin-slow" />
      <circle cx="280" cy="280" r="128" fill="none" stroke="#124b59" strokeOpacity="0.14" />
      {people.map(([x, y], i) => {
        const hub = spots[[0, 0, 3, 1, 0, 1, 2, 1, 2, 2, 3, 2][i]]
        return (
          <g key={i} className="drift" style={{ animationDelay: `${-i * 1.3}s` }}>
            <line x1={x} y1={y} x2={hub.x} y2={hub.y} stroke="#124b59" strokeOpacity="0.16" />
            <circle cx={x} cy={y - 5} r="4.5" fill="#124b59" fillOpacity="0.55" />
            <path d={`M${x - 8} ${y + 9}a8 8 0 0 1 16 0`} fill="#124b59" fillOpacity="0.55" />
          </g>
        )
      })}
      {spots.map((s, i) => (
        <motion.line
          key={i}
          x1="280" y1="280" x2={s.x} y2={s.y}
          stroke={pillars[i].accent}
          strokeWidth={active === i ? 3 : 1.5}
          className="flow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 + i * 0.15 }}
        />
      ))}
      {!reduced && spots.map((s, i) => (
        <circle key={i} r="5" fill={pillars[i].accent} opacity="0">
          <set attributeName="opacity" to="1" begin={`${i * 0.7}s`} />
          <animateMotion path={`M280 280 L${s.x} ${s.y}`} dur="2.8s" begin={`${i * 0.7}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <motion.circle cx="280" cy="280" r="84" fill="#172f3c" animate={{ fill: current ? current.accent : '#172f3c' }} />
      <text x="280" y="272" textAnchor="middle" fill="#fff" fontSize="24" className="font-display">
        {current ? current.name : 'People'}
      </text>
      <text x="280" y="298" textAnchor="middle" fill="#dcebed" fontSize="10" letterSpacing="2" fontWeight="700">
        {current ? current.programme.toUpperCase() : 'PURPOSE · PROGRESS'}
      </text>
      {!reduced && (
        <circle r="5" fill="#124b59">
          <animateMotion path="M280 92 A188 188 0 1 1 279.9 92" dur="18s" repeatCount="indefinite" />
        </circle>
      )}
      {spots.map((s, i) => {
        const p = pillars[i]
        return (
          <motion.g
            key={p.id}
            role="link"
            tabIndex={0}
            aria-label={`Explore ${p.name}: ${p.programme}`}
            className="cursor-pointer outline-none"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: active === i ? 1.12 : 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            onClick={() => navigate(`/${p.id}`)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                navigate(`/${p.id}`)
              }
            }}
          >
            <circle cx={s.x} cy={s.y} r="52" fill={p.tint} stroke={p.accent} strokeWidth={active === i ? 3 : 1.2} />
            <p.icon x={s.x - 14} y={s.y - 26} width={28} height={28} color={p.accent} strokeWidth={1.5} />
            <text x={s.x} y={s.y + 24} textAnchor="middle" fontSize="13" fontWeight="800" letterSpacing="1" fill="#172f3c">
              {p.name.toUpperCase()}
            </text>
          </motion.g>
        )
      })}
    </svg>
  )
}

const draw = (delay = 0) => ({
  initial: { pathLength: 0, opacity: 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true },
  transition: { duration: 1.4, delay, ease: 'easeInOut' as const },
})

const pop = (delay = 0) => ({
  initial: { scale: 0, opacity: 0 },
  whileInView: { scale: 1, opacity: 1 },
  viewport: { once: true },
  transition: { type: 'spring' as const, stiffness: 200, damping: 16, delay },
})

function Person({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g fill={color} stroke="none">
      <circle cx={x} cy={y - 4} r="4" />
      <path d={`M${x - 7} ${y + 8}a7 7 0 0 1 14 0z`} />
    </g>
  )
}

function Pulse({ path, color, delay, duration = 3 }: { path: string; color: string; delay: number; duration?: number }) {
  const reduced = useReducedMotion()
  if (reduced) return null
  return (
    <circle r="3.2" fill={color} stroke="none" opacity="0">
      <animateMotion path={path} dur={`${duration}s`} begin={`${delay}s`} repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;1;1;0" dur={`${duration}s`} begin={`${delay}s`} repeatCount="indefinite" />
    </circle>
  )
}

function AlignScene({ color }: { color: string }) {
  const routes = ['M12 30 C70 30 80 90 158 90', 'M12 90 L158 90', 'M12 150 C70 150 80 90 158 90']
  return (
    <>
      {[74, 54, 34].map((r, i) => (
        <motion.circle key={r} cx="158" cy="90" r={r} fill={color} fillOpacity="0.05" strokeOpacity="0.45" {...pop(i * 0.12)} />
      ))}
      <circle cx="158" cy="90" r="64" strokeDasharray="1 7" className="spin-slow" />
      <g className="sweep" style={{ transformOrigin: '158px 90px' }}>
        <path d="M158 90 L158 16 A74 74 0 0 1 222 53 Z" fill={color} fillOpacity="0.14" stroke="none" />
      </g>
      {routes.map((d, i) => (
        <g key={d}>
          <motion.path d={d} strokeOpacity="0.6" {...draw(i * 0.2)} />
          <Pulse path={d} color={color} delay={1.4 + i * 0.7} />
          <Person x={[14, 14, 14][i]} y={[30, 90, 150][i]} color={color} />
        </g>
      ))}
      <motion.g {...pop(1)}>
        <circle cx="158" cy="90" r="17" fill={color} stroke="none" />
        <path d="M158 78 L163 90 L158 102 L153 90 Z" fill="#fff" stroke="none" />
      </motion.g>
    </>
  )
}

function ConnectScene({ color }: { color: string }) {
  const nodes = [[52, 46], [124, 24], [196, 52], [204, 128], [128, 156], [46, 126]]
  return (
    <>
      {nodes.map(([x, y], i) => {
        const [nx, ny] = nodes[(i + 1) % nodes.length]
        const spoke = `M120 90 L${x} ${y}`
        return (
          <g key={i}>
            <motion.path d={`M${x} ${y} Q120 90 ${nx} ${ny}`} strokeOpacity="0.3" {...draw(i * 0.1)} />
            <motion.path d={spoke} strokeOpacity="0.6" {...draw(0.4 + i * 0.08)} />
            <Pulse path={i % 2 ? spoke : `M${x} ${y} L120 90`} color={color} delay={1.2 + i * 0.45} duration={2.6} />
          </g>
        )
      })}
      {nodes.map(([x, y], i) => (
        <g key={i} className="drift" style={{ animationDelay: `${-i * 1.7}s` }}>
          <motion.g {...pop(0.3 + i * 0.1)}>
            <circle cx={x} cy={y} r="17" fill="#fff" />
            <Person x={x} y={y} color={color} />
          </motion.g>
        </g>
      ))}
      <motion.g {...pop(1)}>
        <circle cx="120" cy="90" r="24" fill={color} stroke="none" />
        <Person x={111} y={91} color="#fff" />
        <Person x={129} y={91} color="#fff" />
      </motion.g>
    </>
  )
}

function ElevateScene({ color }: { color: string }) {
  const route = 'M32 118 C80 112 130 90 208 26'
  return (
    <>
      <motion.path d="M10 164 H230" strokeOpacity="0.4" {...draw()} />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 18 + i * 42
        const h = 24 + i * 21
        const top = 156 - h
        return (
          <motion.g key={i} initial={{ y: 30, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.14, duration: 0.6 }}>
            <path d={`M${x} ${top} h28 v${h} h-28 z`} fill={color} fillOpacity={0.14 + i * 0.07} />
            <path d={`M${x} ${top} l8 -8 h28 l-8 8 z`} fill="#fff" />
            <path d={`M${x + 28} ${top} l8 -8 v${h} l-8 8 z`} fill={color} fillOpacity={0.35 + i * 0.08} />
          </motion.g>
        )
      })}
      <motion.path d={route} strokeWidth="2" {...draw(0.8)} />
      <motion.path d="M192 27 L209 25 L206 42" strokeWidth="2" {...draw(2)} />
      <Pulse path={route} color={color} delay={2.2} />
      <g className="drift">
        <path d="M38 28 l22 -10 22 10 -22 10 z M48 34 v10 q12 8 24 0 V34 M82 28 v16" fill="#fff" />
      </g>
    </>
  )
}

function EmpowerScene({ color }: { color: string }) {
  const route = 'M20 160 C66 154 52 122 92 118 S118 92 110 80 S126 58 138 40'
  return (
    <>
      <circle cx="138" cy="44" r="30" fill={color} fillOpacity="0.1" stroke="none" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const a = Math.PI + (i * Math.PI) / 8
        return <motion.line key={i} x1={138 + Math.cos(a) * 38} y1={44 + Math.sin(a) * 38} x2={138 + Math.cos(a) * 52} y2={44 + Math.sin(a) * 52} strokeOpacity="0.45" {...draw(1.4 + i * 0.06)} />
      })}
      <motion.path d="M2 164 L66 92 L90 116 L138 40 L188 118 L208 98 L238 164 Z" fill={color} fillOpacity="0.09" {...draw()} />
      <path d="M138 40 L188 118 L208 98 L238 164 L150 164 Z" fill={color} fillOpacity="0.1" stroke="none" />
      <motion.path d={route} strokeWidth="2" {...draw(0.5)} />
      <Pulse path={route} color={color} delay={2} duration={4} />
      {[[53, 143], [92, 118], [112, 87], [123, 62]].map(([x, y], i) => (
        <motion.g key={i} {...pop(0.8 + i * 0.25)}>
          <circle cx={x} cy={y} r="8" fill="#fff" />
          <circle cx={x} cy={y} r="3" fill={color} stroke="none" />
        </motion.g>
      ))}
      <motion.g {...pop(1.9)}>
        <path d="M138 40 V8" strokeWidth="2" />
        <path d="M138 9 Q150 4 160 11 T178 12 V26 Q168 30 158 25 T138 24 Z" fill={color} stroke="none" />
      </motion.g>
    </>
  )
}

const scenes = { align: AlignScene, connect: ConnectScene, elevate: ElevateScene, empower: EmpowerScene }

export function PillarArt({ id, color, className }: { id: PillarId; color: string; className?: string }) {
  const Scene = scenes[id]
  return (
    <svg viewBox="0 0 240 180" className={`overflow-visible ${className ?? ''}`} fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <Scene color={color} />
    </svg>
  )
}
