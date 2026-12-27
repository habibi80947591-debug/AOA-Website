import { Link } from 'react-router-dom'

export default function Logo({ light = false, compact = false }) {
  return (
    <Link
      to="/"
      className={`flex min-w-0 shrink items-center gap-2 sm:gap-3 ${compact ? 'max-w-[210px]' : ''}`}
      aria-label="Afghanistan Online Academy home"
    >
      <img
        src="/images/aoa-logo.jpg"
        alt="Afghanistan Online Academy official logo"
        className="h-10 w-10 shrink-0 rounded-full bg-white object-cover ring-2 ring-orange-500/70 sm:h-14 sm:w-14"
      />
      <span className="min-w-0 leading-tight">
        <span className={`block whitespace-nowrap text-[10px] font-extrabold tracking-wide sm:text-sm ${light ? 'text-white' : 'text-brand-navy dark:text-white'}`}>AFGHANISTAN</span>
        <span className={`block whitespace-nowrap text-[10px] font-extrabold tracking-wide sm:text-sm ${light ? 'text-white' : 'text-brand-navy dark:text-white'}`}>ONLINE ACADEMY</span>
        <span className={`mt-1 hidden whitespace-nowrap text-[8px] tracking-wide sm:block sm:text-[9px] ${light ? 'text-orange-300' : 'text-brand-orange'}`}>A CENTER FOR WOMEN’S TRANSFORMATION</span>
      </span>
    </Link>
  )
}
