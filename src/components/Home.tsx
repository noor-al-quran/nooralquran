import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { BookOpen, Clock, GraduationCap, Link2 } from 'lucide-react'
import { Reveal, Section, Phone } from './ui'
import { PAGES, ROUTES, img } from '../data'

const card = 'rounded-2xl border border-gold/15 bg-card p-6 transition hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_10px_40px_rgba(212,175,55,.12)]'
const TOUR = ['01-home', '02-services', '03-mushaf-surahs', '20-khatma-planner', '21-hifz-mode', '06-adhkar-morning', '10-prayer-times', '23-adhan-voices', '11-qibla', '26-prayer-tracker', '13-assistant', '15-asma-allah']

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: x => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{v}</span>
}

export function Stats() {
  const items: { n?: number; t?: string; l: string }[] = [
    { n: 114, l: 'سورة' }, { n: 8, l: 'قرّاء' }, { n: 7, l: 'كتب حديث' }, { n: 99, l: 'اسماً من أسماء الله' }, { t: 'دون إنترنت', l: 'قراءة واستماع' },
  ]
  return (
    <section className="relative px-5 py-10">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {items.map(s => (
          <Reveal key={s.l}>
            <div className="rounded-2xl border border-gold/20 bg-card/80 p-5 text-center">
              <div className="gold-text text-3xl font-extrabold">{s.n !== undefined ? <Counter to={s.n} /> : s.t}</div>
              <div className="mt-1 text-sm text-cream/70">{s.l}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Definition() {
  const pillars = [
    { icon: BookOpen, t: 'اقرأ واستمع', items: ['القرآن الكريم: 114 سورة و30 جزءاً', 'تلاوات بأصوات ثمانية قرّاء، ودون إنترنت', 'بحث في الآيات، ومخطط ختمة، ووضع حفظ'] },
    { icon: Clock, t: 'اذكر وصلِّ', items: ['أذكار الصباح والمساء والنوم بصوت وعدّاد', 'مواقيت الصلاة وأذان تختاره لكل صلاة', 'القبلة والمسبحة ومتابع الصلوات'] },
    { icon: GraduationCap, t: 'تعلّم وتابع', items: ['موسوعة الحديث الشريف', 'أسماء الله الحسنى الـ99 بمعانيها', 'التقويم الهجري، والمساعد الإسلامي الذكي'] },
  ]
  return (
    <Section kicker="تعريف بالتطبيق" title="ما هو نور القرآن؟" alt>
      <Reveal className="mx-auto mb-12 max-w-3xl text-center text-lg leading-loose text-cream/80">
        <p>نور القرآن تطبيق إسلامي عربي لأندرويد، مجاني وصدقة جارية. يجمع في مكان واحد ما يحتاجه المسلم في يومه: كتاب الله بالقراءة والتلاوة، والأذكار، والصلاة والأذان والقبلة، والحديث، وأدوات تعينك على الختمة والحفظ، بتصميم هادئ وبوضع ليلي مريح للعين.</p>
      </Reveal>
      <div className="grid gap-5 md:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal key={p.t} delay={i * 0.1}>
            <div className={`${card} h-full`}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald text-gold-light"><p.icon size={24} /></div>
              <h3 className="mb-3 text-xl font-bold text-gold-light">{p.t}</h3>
              <ul className="space-y-2 text-cream/75">{p.items.map(x => <li key={x} className="flex gap-2"><span className="text-gold">✦</span><span>{x}</span></li>)}</ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Tour() {
  return (
    <Section title="جولة داخل التطبيق" kicker="لقطات حقيقية">
      <div className="-mx-5 flex snap-x gap-6 overflow-x-auto px-5 pb-6">
        {TOUR.map(n => <div key={n} className="w-56 shrink-0 snap-center md:w-64"><Phone file={`shots/${n}.jpg`} /></div>)}
      </div>
      <div className="mt-6 text-center"><a href="#/gallery" className="inline-block rounded-full border border-gold px-7 py-2 font-semibold text-gold-light hover:bg-gold hover:text-emerald-deep">افتح معرض الصور الكامل</a></div>
    </Section>
  )
}

export function Features() {
  return (
    <Section id="features" kicker="خدمات متكاملة" title="مميزات التطبيق" alt>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(PAGES).filter(([k]) => k !== 'about' && k !== 'offline').map(([k, p], i) => (
          <Reveal key={k} delay={(i % 3) * 0.08}>
            <a href={`#/${k}`} className={`${card} block h-full`}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald text-gold-light"><p.icon size={24} /></div>
              <h3 className="mb-2 text-xl font-bold">{p.label}</h3>
              <p className="leading-relaxed text-cream/70">{p.intro}</p>
              <span className="mt-4 inline-block text-sm text-gold-light">اقرأ المزيد ←</span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function AboutTeaser() {
  return (
    <Section kicker="تعرّف علينا" title="عن نور القرآن">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <Reveal className="space-y-5 text-lg leading-loose text-cream/80">
          <p>{PAGES.about.intro}</p>
          <p>رسالتنا أن نقرّب القرآن الكريم والعبادات اليومية من كل مسلم بتصميم هادئ وواضح، يجعل الرجوع إلى كتاب الله عادة يومية سهلة.</p>
          <a href="#/about" className="inline-block rounded-full border border-gold px-7 py-2 font-semibold text-gold-light hover:bg-gold hover:text-emerald-deep">المزيد عن التطبيق</a>
        </Reveal>
        <Reveal><img src={img('logo.jpg')} alt="هوية نور القرآن" width={288} height={280} loading="lazy" className="mx-auto w-64 rounded-[2rem] border border-gold/40 shadow-[0_0_60px_rgba(212,175,55,.2)] md:w-72" /></Reveal>
      </div>
    </Section>
  )
}

export function Teasers() {
  return (
    <Section kicker="معلومات" title="الخصوصية والمطور" alt>
      <div className="mx-auto grid max-w-3xl gap-5 md:grid-cols-2">
        <a href="#/privacy" className={card}><Link2 className="mb-3 text-gold-light" /><h3 className="mb-2 text-xl font-bold">خصوصية المستخدم</h3><p className="text-cream/70">صفحة مستقلة لسياسة الخصوصية.</p></a>
        <a href="#/developer" className={card}><Link2 className="mb-3 text-gold-light" /><h3 className="mb-2 text-xl font-bold">عن المطور</h3><p className="text-cream/70">حمزة أملال.</p></a>
      </div>
      <p className="mt-8 text-center text-sm text-cream/40">{ROUTES.length} صفحة في الموقع · القائمة الكاملة من زر «الصفحات»</p>
    </Section>
  )
}
