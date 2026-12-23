import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Footer, Header } from './components/Layout'
import { pillars } from './data/pillars'
import Home from './pages/Home'
import Align from './pages/Align'
import Connect from './pages/Connect'
import Elevate from './pages/Elevate'
import CustomerExperience from './pages/CustomerExperience'
import { customerPath, customerTitle } from './data/customer'
import Empower from './pages/Empower'
import NotFound from './pages/NotFound'

export default function App() {
  const location = useLocation()
  const reduced = useReducedMotion()
  const firstKey = useRef(location.key)
  const target = pillars.find((p) => location.pathname.split('/')[1] === p.id)
  const customer = location.pathname === customerPath

  useEffect(() => {
    const pillar = pillars.find((p) => location.pathname === `/${p.id}`)
    if (location.pathname === customerPath) document.title = `${customerTitle} | S.I.S.`
    else document.title = pillar ? `${pillar.name}: ${pillar.programme} | S.I.S.` : 'NXG Talent Lab | S.I.S. People Ecosystem'
  }, [location.pathname])

  return (
    <>
      <Header />
      <AnimatePresence
        mode="wait"
        onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}
      >
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/align" element={<Align />} />
            <Route path="/connect" element={<Connect />} />
            <Route path="/elevate" element={<Elevate />} />
            <Route path={customerPath} element={<CustomerExperience />} />
            <Route path="/empower" element={<Empower />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
      {!reduced && location.key !== firstKey.current && (
        <motion.div
          key={location.pathname}
          aria-hidden
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: target?.accent ?? '#124b59' }}
          initial={{ x: '-100%' }}
          animate={{ x: ['-100%', '0%', '0%', '100%'] }}
          transition={{ duration: 1, times: [0, 0.38, 0.55, 1], ease: 'easeInOut' }}
        >
          <span className="px-6 text-center font-display text-4xl text-white italic sm:text-5xl">{customer ? 'Customer Experience' : (target?.programme ?? 'Beyond the workplace.')}</span>
        </motion.div>
      )}
    </>
  )
}
