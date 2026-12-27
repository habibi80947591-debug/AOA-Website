import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Instagram, BookOpen, Users, HeartHandshake, Sparkles, CalendarDays, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { communities, links } from '../data'
import { useLanguage } from '../i18n'
import SectionHeading from '../components/SectionHeading'
import CommunityCard from '../components/CommunityCard'

const slides = [
  { src: '/images/aoa-photo-cake.jpg', alt: 'AOA anniversary cake and academy emblem', key: 'slideOne' },
  { src: '/images/aoa-photo-meeting.jpg', alt: 'AOA community members gathered at a meeting', key: 'slideTwo' }
]
export default function Home() {
  const [active, setActive] = useState(0)
  const { t, lang } = useLanguage()
  useEffect(() => {
    const timer = setInterval(() => setActive(v => (v + 1) % slides.length), 5000)
    return () => clearInterval(timer)
  }, [])
  const features = [
    { icon: BookOpen, title: t('learningFirst'), text: t('learningFirstText') },
    { icon: Users, title: t('stronger'), text: t('strongerText') },
    { icon: HeartHandshake, title: t('volunteer'), text: t('volunteerText') },
    { icon: Sparkles, title: t('roomGrow'), text: t('roomGrowText') }
  ]
  return <main className="w-full min-w-0 overflow-x-clip" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-blue-50 dark:from-[#071c30] dark:via-[#0a2944] dark:to-[#102f4c]">
      <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-orange-200/40 blur-3xl dark:bg-orange-500/10"/>
      <div className="container-wide grid min-h-[620px] items-center gap-12 py-16 lg:grid-cols-[1fr_1fr] lg:py-20">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-orange/25 bg-white/80 dark:bg-slate-900/70 px-4 py-2 text-xs font-extrabold uppercase tracking-[.12em] text-brand-orange"><Sparkles size={14}/> {t('heroEyebrow')}</span>
          <h1 className="mt-7 max-w-2xl text-5xl font-black leading-[1.12] tracking-tight text-brand-navy dark:text-white sm:text-6xl">{t('heroTitle')}</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-700 dark:text-slate-200">{t('heroText')}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={links.winter} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-orange-700">{t('joinWinter')} <ArrowRight size={17}/></a>
            <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-brand-navy/25 dark:border-white/30 bg-white/80 dark:bg-slate-900/60 px-6 py-3.5 text-sm font-extrabold text-brand-navy dark:text-white transition hover:border-brand-orange hover:text-brand-orange">{t('discover')} <ArrowUpRight size={16}/></Link>
          </div>
          <a href={links.instagram} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-brand-navy dark:text-slate-200 transition hover:text-brand-orange"><Instagram size={17}/> {t('followInstagram')} <ArrowUpRight size={14}/></a>
        </motion.div>
        <div className="relative mx-auto w-full max-w-[590px]">
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-brand-orange to-brand-navy opacity-20 blur-xl"/>
          <div className="relative overflow-hidden rounded-[1.8rem] border-[7px] border-white dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl">
            <div className="relative h-[360px] sm:h-[430px]">
              <AnimatePresence mode="wait">
                <motion.img key={slides[active].src} src={slides[active].src} alt={slides[active].alt} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .8 }} className="absolute inset-0 h-full w-full object-cover"/>
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061b30]/90 to-transparent p-6 pt-24 text-white sm:p-8 sm:pt-28">
                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-orange-300">AOA • 2022</p>
                <p className="mt-2 text-xl font-bold sm:text-2xl">{t(slides[active].key)}</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 bg-white dark:bg-slate-900 py-3">
              {slides.map((slide, i) => <button key={slide.src} onClick={() => setActive(i)} aria-label={`Show slide ${i + 1}`} className={`h-2.5 rounded-full transition-all ${active === i ? 'w-8 bg-brand-orange' : 'w-2.5 bg-slate-300 dark:bg-slate-600'}`}/>)}
              <span className="ms-3 text-xs font-semibold text-slate-500 dark:text-slate-300">Auto slideshow</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="border-y border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0b2238] py-8">
      <div className="container-wide grid gap-6 sm:grid-cols-3">
        {[[t('freeLearning'),t('freeLearningText')],[t('supportive'),t('supportiveText')],[t('opportunities'),t('opportunitiesText')]].map(([title,desc],i)=><div key={title} className="flex items-center gap-4"><span className="text-3xl font-black text-brand-orange">0{i+1}</span><div><p className="font-extrabold text-brand-navy dark:text-white">{title}</p><p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{desc}</p></div></div>)}
      </div>
    </section>

    <section className="container-wide py-20 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr]">
        <div><SectionHeading eyebrow={t('welcome')} title={t('homeSectionTitle')} text={t('homeSectionText')}/><Link to="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-brand-orange hover:text-brand-navy dark:hover:text-white">{t('learnMore')} <ArrowRight size={16}/></Link></div>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((x,i)=><motion.div key={x.title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}} className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-orange-50/70 dark:bg-slate-900 p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-white dark:bg-slate-800 text-brand-orange"><x.icon size={21}/></span><h3 className="mt-5 font-extrabold text-brand-navy dark:text-white">{x.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{x.text}</p></motion.div>)}
        </div>
      </div>
    </section>

    <section className="bg-brand-navy py-16 text-white sm:py-20">
      <div className="container-wide grid items-center gap-8 lg:grid-cols-[1fr_auto]">
        <div><p className="text-xs font-extrabold uppercase tracking-[.2em] text-orange-300">{t('stayConnected')}</p><h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight sm:text-5xl">{t('winterTitle')}</h2><p className="mt-4 max-w-xl text-base leading-7 text-white/80">{t('winterText')}</p></div>
        <a href={links.winter} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full bg-brand-orange px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-orange-700"><CalendarDays size={18}/> {t('winterButton')} <ArrowUpRight size={16}/></a>
      </div>
    </section>

    <section className="container-wide py-20 sm:py-24">
      <SectionHeading eyebrow={t('stayConnected')} title={t('communityTitle')} text={t('communityText')}/>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{communities.map((c,i)=><CommunityCard key={c.key} item={c} index={i}/>)}</div>
      <div className="mt-10 flex flex-col items-center justify-center gap-3 rounded-3xl border border-orange-200 dark:border-slate-700 bg-orange-50 dark:bg-slate-900 px-6 py-8 text-center sm:flex-row"><MessageCircle className="text-brand-orange" size={25}/><p className="text-sm text-slate-700 dark:text-slate-200">{t('officialChannel')}</p><a href={links.mainChannel} target="_blank" rel="noreferrer" className="whitespace-nowrap text-sm font-extrabold text-brand-orange">{t('followAOA')} ↗</a></div>
    </section>
  </main>
}
