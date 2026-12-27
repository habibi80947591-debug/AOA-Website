import { ArrowUpRight, BriefcaseBusiness, ChartNoAxesCombined, MoonStar, HeartPulse, Code2, GraduationCap } from 'lucide-react'
import { useLanguage } from '../i18n'
const icons = { briefcase: BriefcaseBusiness, chart: ChartNoAxesCombined, moon: MoonStar, heart: HeartPulse, code: Code2, graduation: GraduationCap }
export default function CommunityCard({ item, index = 0 }) {
  const Icon = icons[item.icon] || GraduationCap
  const { t } = useLanguage()
  return <a href={item.link} target="_blank" rel="noreferrer" className="community-card group flex h-full flex-col rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-sm">
    <div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-50 text-brand-orange dark:bg-slate-800"><Icon size={22}/></span><span className="text-xs font-bold text-brand-orange">0{index + 1}</span></div>
    <p className="mt-6 text-[10px] font-bold uppercase tracking-[.16em] text-brand-orange">{t(item.labelKey)}</p>
    <h3 className="mt-2 text-xl font-bold text-brand-navy dark:text-white">{t(item.titleKey)}</h3>
    <p className="mt-3 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{t(item.shortKey)}</p>
    <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-orange">{t('exploreChannel')} <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/></span>
  </a>
}
