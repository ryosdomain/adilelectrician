import Link from 'next/link'
import { company } from '@/data/site'
import { useState } from 'react'
import Brand from './Brand'
import { MapPin, Menu, Pin, X } from 'lucide-react'
const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
const servicesWrap = 'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12'
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-amber px-5 py-2.5 text-sm font-bold text-[#171109] transition hover:bg-[#ffd489]'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-white/25 bg-[#181818]/70 px-5 py-2.5 text-sm font-semibold transition hover:border-amber hover:text-amber'
const iconButton = 'grid size-11 shrink-0 place-items-center rounded-lg border border-white/18 bg-[#171717] text-white transition hover:border-amber hover:text-amber'
const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`
const nav = [{ to: '/', name: 'Home' }, { to: '/services', name: 'Services' }, { to: '/products', name: 'Products' }, { to: '/about', name: 'About' }, { to: '/contact', name: 'Contact' }]

export default function Header({ pathname }: { pathname: string }) {
  const [menu, setMenu] = useState(false)
  function links(mobile: boolean) {
    return nav.map(({ to, name }) => {
      const active = pathname === to || (to !== '/' && pathname.startsWith(`${to}/`))
      return <Link key={to} href={to} aria-current={active ? 'page' : undefined} className={mobile
        ? `flex min-h-11 items-center rounded px-2 text-sm font-semibold hover:text-amber ${active ? 'text-amber' : ''}`
        : `relative flex min-h-11 items-center px-1 text-sm font-semibold transition hover:text-amber ${active ? 'text-amber after:absolute after:inset-x-1 after:bottom-0 after:h-0.5 after:rounded after:bg-amber' : 'text-muted'}`}
        onClick={() => setMenu(false)}>{name}</Link>
    })
  }

  return <header className="sticky top-0 z-30 border-b border-white/12 bg-[#111111]">
    <div className={`${wrap} flex min-h-18 items-center justify-between gap-4`}>
      <Brand />
      <nav aria-label="Primary navigation" className="hidden items-center gap-5 md:flex lg:gap-7">{links(false)}</nav>
      <Link href="/contact#map" onClick={() => setMenu(false)} className={`${primary} hidden sm:inline-flex`}>
      
      <MapPin />
       Find Us</Link>
      <button type="button" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="mobile-navigation" onClick={() => setMenu(!menu)} className={`${iconButton} md:hidden`}>
     
        {menu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
    </div>
    <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!menu} className={`${wrap} border-t border-white/10 py-2 md:hidden`}>{links(true)}</nav>
  </header>
}
