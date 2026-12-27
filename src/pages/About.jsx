import { motion } from 'framer-motion'
import { ArrowUpRight, HeartHandshake, BookOpen, Target, Instagram } from 'lucide-react'
import { links } from '../data'
import SectionHeading from '../components/SectionHeading'
import { useLanguage } from '../i18n'

export default function About() {
  const { t, lang } = useLanguage()
  const values = [
    { icon: BookOpen, title: t('accessible'), desc: t('accessibleText') },
    { icon: HeartHandshake, title: t('service'), desc: t('serviceText') },
    { icon: Target, title: t('empowerment'), desc: t('empowermentText') }
  ]
  return <main className="w-full min-w-0 overflow-x-clip" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
    <section className="bg-gradient-to-br from-orange-50 via-white to-blue-50 dark:from-[#071c30] dark:via-[#0a2944] dark:to-[#102f4c]">
      <div className="container-wide grid items-center gap-10 py-16 lg:grid-cols-[1fr_.8fr] lg:py-20">
        <div><p className="section-kicker">{t('aboutEyebrow')}</p><h1 className="mt-4 text-4xl font-black leading-tight text-brand-navy dark:text-white sm:text-6xl">{t('aboutTitle')}</h1><p className="mt-6 max-w-xl text-lg leading-8 text-slate-700 dark:text-slate-200">{t('aboutIntro')}</p></div>
        <div className="overflow-hidden rounded-[2rem] border-8 border-white dark:border-slate-700 shadow-xl"><img className="h-[340px] w-full object-cover" src="/images/aoa-photo-meeting.jpg" alt="AOA community members gathered at a meeting"/></div>
      </div>
    </section>
    <section className="container-wide grid gap-10 py-20 lg:grid-cols-[.75fr_1.25fr]">
      <div><p className="section-kicker">{t('ourStory')}</p><h2 className="mt-3 text-3xl font-black text-brand-navy dark:text-white sm:text-4xl">{t('storyTitle')}</h2></div>
      <div className="space-y-5 text-base leading-8 text-slate-700 dark:text-slate-200"><p>{t('storyOne')}</p><p>{t('storyTwo')}</p><p className="font-extrabold text-brand-orange">{t('slogan')}</p></div>
    </section>
    <section className="bg-orange-50 dark:bg-[#0b2238] py-20">
      <div className="container-wide grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <div className="overflow-hidden rounded-[2rem] shadow-xl"><img className="h-[380px] w-full object-cover" src="/images/aoa-photo-cake.jpg" alt="AOA anniversary cake with academy emblem"/></div>
        <div><p className="section-kicker">{t('founderTeam')}</p><h2 className="mt-3 text-3xl font-black text-brand-navy dark:text-white sm:text-4xl">{t('founderTitle')}</h2><p className="mt-5 text-base leading-8 text-slate-700 dark:text-slate-200">{t('founderText')}</p><p className="mt-4 text-base leading-8 text-slate-700 dark:text-slate-200">{t('teamText')}</p><a href={links.instagram} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-sm font-extrabold text-white transition hover:bg-orange-700"><Instagram size={16}/> {t('meetCommunity')} <ArrowUpRight size={15}/></a></div>
      </div>
    </section>
    <section className="container-wide py-20 sm:py-24">
      <SectionHeading center eyebrow={t('values')} title={t('valuesTitle')} text={t('valuesText')}/>
      <div className="mt-12 grid gap-5 md:grid-cols-3">{values.map((v,i)=><motion.div key={v.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}} className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-7 text-center shadow-sm"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-orange-50 dark:bg-slate-800 text-brand-orange"><v.icon size={25}/></span><h3 className="mt-5 text-lg font-extrabold text-brand-navy dark:text-white">{v.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{v.desc}</p></motion.div>)}</div>
    </section>
    <section className="container-wide pb-20">
      <a href={links.mainChannel} target="_blank" rel="noreferrer" className="group relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[2rem] bg-brand-navy p-8 text-white sm:flex-row sm:items-center sm:p-12">
        <div className="absolute -right-10 -top-24 h-72 w-72 rounded-full border-[45px] border-brand-orange/30 transition-transform duration-700 group-hover:scale-110"/>
        <div className="relative"><p className="text-xs font-extrabold uppercase tracking-[.2em] text-orange-300">{t('stayTouch')}</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">{t('whatsappTitle')}</h2><p className="mt-3 max-w-xl text-sm leading-7 text-white/80">{t('whatsappText')}</p></div>
        <span className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 text-sm font-extrabold text-white">{t('followChannel')} <ArrowUpRight size={17}/></span>
      </a>
    </section>
  </main>
}
