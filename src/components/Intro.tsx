import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Crescent, Stars } from './ui'
import { img } from '../data'

export default function Intro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion()
  useEffect(() => {
    const t = window.setTimeout(onDone, reduce ? 1200 : 3600)
    return () => window.clearTimeout(t)
  }, [onDone, reduce])
  const d = (s: number) => (reduce ? 0 : s)
  return (
    <motion.div
      role="dialog" aria-label="نور القرآن" onClick={onDone}
      className="fixed inset-0 z-[80] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-night px-6 text-center"
      initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.6 }}
    >
      <div className="pattern absolute inset-0 opacity-70" />
      <motion.div className="absolute h-[520px] w-[520px] rounded-full bg-emerald/50 blur-[110px]" initial={reduce ? false : { opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6 }} />
      <Stars />
      <motion.div className="absolute top-[12%]" initial={reduce ? false : { opacity: 0, y: -30, rotate: -25 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1.2 }}>
        <Crescent className="h-14 w-14 text-gold-light drop-shadow-[0_0_18px_rgba(243,202,82,.8)]" />
      </motion.div>
      <motion.img src={img('logo.jpg')} alt="" width={128} height={128}
        className="relative z-10 h-32 w-32 rounded-[2rem] border-2 border-gold/70 object-cover shadow-[0_0_70px_rgba(212,175,55,.45)]"
        initial={reduce ? false : { scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 120, damping: 14, delay: d(0.3) }} />
      <motion.p className="relative z-10 mt-8 font-amiri text-2xl text-gold-light md:text-3xl"
        initial={reduce ? false : { opacity: 0, filter: 'blur(8px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 1.2, delay: d(1) }}>
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </motion.p>
      <motion.h1 className="gold-text relative z-10 mt-3 text-5xl font-extrabold md:text-6xl"
        initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: d(1.6) }}>
        نور القرآن
      </motion.h1>
      <motion.p className="relative z-10 mt-2 text-cream/70" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: d(2.1) }}>
        Noor Al-Qur'an · رفيقك اليومي مع القرآن الكريم
      </motion.p>
      <motion.div className="relative z-10 mt-8 h-px w-40 origin-center bg-gradient-to-l from-transparent via-gold to-transparent"
        initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: d(2) }} />
      <button onClick={e => { e.stopPropagation(); onDone() }} className="absolute bottom-8 z-10 rounded-full border border-gold/40 px-5 py-1.5 text-sm text-cream/70 hover:text-gold-light">تخطي</button>
    </motion.div>
  )
}
