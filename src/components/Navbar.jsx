import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ChevronDown, Instagram, ExternalLink, Sun, Moon } from 'lucide-react'
import { communities, links } from '../data'
import Logo from './Logo'
import { useLanguage } from '../i18n'
import { useTheme } from '../theme'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dropdown, setDropdown] = useState(false)
  const { t, lang, setLang } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const close = () => { setOpen(false); setDropdown(false) }
  const navClass = ({ isActive }) => `text-sm font-bold transition ${isActive ? 'text-brand-orange' : 'text-brand-navy dark:text-slate-100 hover:text-brand-orange'}`
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 dark:border-slate-700 bg-white/95 dark:bg-[#071c30]/95 backdrop-blur-xl">
      <div className="container-wide flex min-h-[70px] items-center justify-between gap-2 sm:min-h-[82px] sm:gap-3">
        <Logo compact />
        <nav className="hidden items-center gap-5 xl:flex">
          <NavLink to="/" className={navClass}>{t('home')}</NavLink>
          <NavLink to="/about" className={navClass}>{t('about')}</NavLink>
          <div className="relative" onMouseEnter={() => setDropdown(true)} onMouseLeave={() => setDropdown(false)}>
            <button onClick={() => setDropdown(!dropdown)} className="flex items-center gap-1 text-sm font-bold text-brand-navy dark:text-slate-100 hover:text-brand-orange">
              {t('communities')} <ChevronDown size={15} className={dropdown ? 'rotate-180' : ''} />
            </button>
            {dropdown && <div className="absolute right-0 top-full w-72 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 shadow-xl">
              {communities.map(c => <a key={c.key} href={c.link} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-slate-800">{t(c.titleKey)}<ExternalLink size={13}/></a>)}
            </div>}
          </div>
          <a href={links.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-brand-orange/40 px-4 py-2 text-sm font-bold text-brand-navy dark:text-white hover:bg-orange-50 dark:hover:bg-slate-800"><Instagram size={16}/> {t('instagram')}</a>
          <button onClick={() => setLang(lang === 'en' ? 'fa' : 'en')} className="rounded-full bg-brand-orange px-4 py-2 text-sm font-extrabold text-white">{t('language')}</button>
          <button onClick={toggleTheme} aria-label="Toggle color theme" className="rounded-full border border-slate-300 dark:border-slate-600 p-2 text-brand-navy dark:text-white">{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</button>
          <a href={links.winter} target="_blank" rel="noreferrer" className="rounded-full bg-brand-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-orange">{t('joinWinter')}</a>
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 xl:hidden">
          <button onClick={() => setLang(lang === 'en' ? 'fa' : 'en')} className="rounded-full bg-brand-orange px-2.5 py-2 text-[11px] font-bold text-white sm:px-3 sm:text-xs">{t('language')}</button>
          <button onClick={toggleTheme} aria-label="Toggle color theme" className="grid h-9 w-9 place-items-center rounded-full border border-slate-300 bg-white text-brand-navy dark:border-slate-600 dark:bg-slate-800 dark:text-white">{theme === 'dark' ? <Sun size={17} strokeWidth={2.5}/> : <Moon size={17} strokeWidth={2.5}/>}</button>
          <button className="grid h-9 w-9 place-items-center rounded-xl border border-slate-300 bg-white text-brand-navy dark:border-slate-600 dark:bg-slate-800 dark:text-white" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>{open ? <X size={21} strokeWidth={2.5}/> : <Menu size={21} strokeWidth={2.5}/>}</button>
        </div>
      </div>
      {open && <div className="w-full border-t border-slate-200 bg-white px-5 py-5 dark:border-slate-700 dark:bg-slate-900 xl:hidden">
        <div className="mx-auto flex max-w-xl flex-col gap-4">
          <Link onClick={close} to="/" className="font-bold text-brand-navy dark:text-white">{t('home')}</Link>
          <Link onClick={close} to="/about" className="font-bold text-brand-navy dark:text-white">{t('about')}</Link>
          <p className="pt-1 text-xs font-bold uppercase tracking-widest text-brand-orange">{t('communities')}</p>
          {communities.map(c => <a key={c.key} onClick={close} href={c.link} target="_blank" rel="noreferrer" className="text-sm text-slate-700 dark:text-slate-200">{t(c.titleKey)} ↗</a>)}
          <a onClick={close} href={links.instagram} target="_blank" rel="noreferrer" className="font-semibold text-brand-orange">{t('instagram')} ↗</a>
          <a onClick={close} href={links.winter} target="_blank" rel="noreferrer" className="rounded-full bg-brand-navy px-5 py-3 text-center font-bold text-white">{t('joinWinter')}</a>
        </div>
      </div>}
    </header>
  )
}
