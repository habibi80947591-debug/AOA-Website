import { useLanguage } from '../i18n'
export default function SectionHeading({ eyebrow, title, text, center = false }) {
  const { lang } = useLanguage()
  return <div dir={lang === 'fa' ? 'rtl' : 'ltr'} className={`${center ? 'mx-auto text-center' : ''} max-w-2xl`}>
    {eyebrow && <p className="section-kicker">{eyebrow}</p>}
    <h2 className="mt-3 text-3xl font-extrabold leading-tight text-brand-navy dark:text-white sm:text-4xl md:text-[2.7rem]">{title}</h2>
    {text && <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{text}</p>}
  </div>
}
