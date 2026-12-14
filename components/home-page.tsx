'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import React from 'react'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { SiteHeader } from './site-header'
import { useLocale } from './i18n'

function EventCard({ image, href, title, subtitle, location, tone }: { image: string; href: string; title: string; subtitle: string; location: string; tone: 'wine' | 'ivory' }) {
  const { t } = useLocale()
  return <article className={`event-card event-${tone}`}>
    <Link href={href} className="event-image-link" aria-label={`${t.viewInvite}: ${title}`}>
      <Image src={image} alt={title} fill sizes="(max-width: 760px) 100vw, 50vw" className="event-image" />
      <span className="event-index">{tone === 'wine' ? 'I' : 'II'}</span>
      <span className="event-image-arrow"><ArrowUpRight aria-hidden="true" /></span>
    </Link>
    <div className="event-copy"><p className="eyebrow">{subtitle}</p><h3>{title}</h3><p className="event-location"><MapPin aria-hidden="true" />{location}</p><Link className="text-link" href={href}>{t.viewInvite}<span aria-hidden="true">↗</span></Link></div>
  </article>
}

function Countdown({ date, title }: { date: string; title: string }) {
  const { t } = useLocale()
  const [remaining, setRemaining] = React.useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  React.useEffect(() => {
    const update = () => {
      const difference = Math.max(0, new Date(`${date}T09:00:00`).getTime() - Date.now())
      setRemaining({ days: Math.floor(difference / 86_400_000), hours: Math.floor(difference / 3_600_000) % 24, minutes: Math.floor(difference / 60_000) % 60, seconds: Math.floor(difference / 1_000) % 60 })
    }
    update()
    const timer = window.setInterval(update, 1_000)
    return () => window.clearInterval(timer)
  }, [date])
  const [year, month, day] = date.split('-').map(Number)
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const dateLabel = `${monthNames[month - 1]} ${day}, ${year}`
  return <div className="countdown-card"><p className="eyebrow">{title}</p><time dateTime={date} className="countdown-date">{dateLabel}</time><div className="countdown-items"><div><b>{remaining.days}</b><span>{t.days}</span></div><i /><div><b>{String(remaining.hours).padStart(2, '0')}</b><span>{t.hours}</span></div><i /><div><b>{String(remaining.minutes).padStart(2, '0')}</b><span>{t.minutes}</span></div><i /><div><b>{String(remaining.seconds).padStart(2, '0')}</b><span>{t.seconds}</span></div></div></div>
}

export function HomePage() {
  const { t } = useLocale()
  return <main>
    <section className="hero">
      <Image src="/images/couple-hero.png" alt="Htet and Hnin together in a garden at golden hour" fill priority sizes="100vw" className="hero-image" />
      <div className="hero-shade" />
      <SiteHeader light />
      <motion.div className="hero-content" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }}>
        <p className="hero-kicker">{t.heroKicker}</p><h1>{t.heroTitle}<br /><span>{t.heroNames}</span></h1><p className="hero-date">{t.heroDate}</p><p className="hero-message">{t.heroMessage}</p><a className="button button-light" href="#celebrations">{t.explore}<ArrowDown size={16} aria-hidden="true" /></a>
      </motion.div>
      <a href="#celebrations" className="scroll-hint"><span>{t.scroll}</span><i /></a>
      <span className="hero-caption">{t.yangonPlace.toUpperCase()} &nbsp;—&nbsp; {t.mawPlace.toUpperCase()}</span>
    </section>

    <section id="celebrations" className="section celebrations-section">
      <div className="section-heading"><p className="eyebrow">{t.homeEyebrow}</p><h2>{t.celebrations}</h2><p>{t.celebrationsNote}</p></div>
      <div className="events-grid"><EventCard image="/images/myanmar-wedding.png" href="/yangon" title={t.yangonTitle} subtitle={t.traditional} location={t.yangonPlace} tone="wine" /><EventCard image="/images/reception-couple.png" href="/mawlamyinekyun" title={t.mawTitle} subtitle={t.reception} location={t.mawPlace} tone="ivory" /></div>
    </section>

    <section id="our-story" className="story-section">
      <div className="story-photo"><Image src="/images/reception-couple.png" alt="A quiet moment from Htet and Hnin's engagement portraits" fill sizes="(max-width: 760px) 100vw, 48vw" /></div>
      <div className="story-copy"><p className="eyebrow">{t.storyEyebrow}</p><h2>{t.storyTitle}</h2><p>{t.storyBody}</p><span className="signature">Htet <i>&</i> Hnin</span></div>
    </section>

    <section className="countdown-section"><div className="section-heading"><p className="eyebrow">{t.month}</p><h2>{t.countdown}</h2></div><div className="countdown-grid"><Countdown date="2027-02-14" title={t.ceremony} /><Countdown date="2027-02-20" title={t.reception} /></div></section>

    <footer className="site-footer"><span className="footer-monogram">H <i>&</i> H</span><p>{t.thanks}</p><span>{t.footer}</span><small>{t.footerLocations}</small></footer>
  </main>
}
