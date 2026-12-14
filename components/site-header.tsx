'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useLocale } from './i18n'

export function SiteHeader({ light = false }: { light?: boolean }) {
  const { lang, setLang, t } = useLocale()
  const [open, setOpen] = useState(false)
  return (
    <header className={`site-header ${light ? 'site-header-light' : ''}`}>
      <div className="header-inner">
        <Link className="monogram" href="/" aria-label="Htet and Hnin home">H<span>&</span>H</Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/">{t.navHome}</Link><Link href="/#celebrations">{t.navCelebrations}</Link><Link href="/#our-story">{t.navStory}</Link>
          <button className="language-button" onClick={() => setLang(lang === 'my' ? 'en' : 'my')} aria-label={`Switch language to ${t.language}`}>{t.language}<span aria-hidden="true">⌄</span></button>
        </nav>
        <button className="mobile-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation"><Link onClick={() => setOpen(false)} href="/">{t.navHome}</Link><Link onClick={() => setOpen(false)} href="/#celebrations">{t.navCelebrations}</Link><Link onClick={() => setOpen(false)} href="/#our-story">{t.navStory}</Link><button className="language-button" onClick={() => setLang(lang === 'my' ? 'en' : 'my')}>{t.language}</button></nav>}
    </header>
  )
}
