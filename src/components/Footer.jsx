import { Instagram, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { links } from '../data'
import Logo from './Logo'
import { useLanguage } from '../i18n'
export default function Footer() {
  const { t, lang } = useLanguage()
  return <footer dir={lang === 'fa' ? 'rtl' : 'ltr'} className="bg-[#061a2c] text-white">
    <div className="container-wide grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
      <div><Logo light/><p className="mt-6 max-w-sm text-sm leading-7 text-white/75">{t('footerText')}</p></div>
      <div><h3 className="mb-4 text-xs font-extrabold uppercase tracking-[.18em] text-orange-300">{t('explore')}</h3><div className="flex flex-col gap-3 text-sm text-white/75"><Link className="hover:text-orange-300" to="/">{t('home')}</Link><Link className="hover:text-orange-300" to="/about">{t('about')}</Link><a className="hover:text-orange-300" href={links.mainChannel} target="_blank" rel="noreferrer">WhatsApp</a></div></div>
      <div><h3 className="mb-4 text-xs font-extrabold uppercase tracking-[.18em] text-orange-300">{t('connect')}</h3><a href={links.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white"><Instagram size={17}/> {t('instagram')} <ArrowUpRight size={14}/></a><p className="mt-5 text-xs leading-6 text-white/65">{t('footerNote')}</p></div>
    </div>
    <div className="border-t border-white/15"><div className="container-wide flex flex-col justify-between gap-2 py-5 text-xs text-white/60 sm:flex-row"><span>© {new Date().getFullYear()} Afghanistan Online Academy.</span><span>{t('footerTag')}</span></div></div>
  </footer>
}
