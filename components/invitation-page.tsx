'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin, Clock3, CalendarDays, ArrowLeft, ArrowUpRight } from 'lucide-react'
import { SiteHeader } from './site-header'
import { RSVPForm } from './rsvp-form'
import { useLocale } from './i18n'

type EventSlug = 'yangon' | 'mawlamyinekyun'

export function InvitationPage({ event }: { event: EventSlug }) {
  const { t, lang } = useLocale()
  const isYangon = event === 'yangon'
  const title = isYangon ? t.yangonTitle : t.mawTitle
  const image = isYangon ? '/images/myanmar-wedding.png' : '/images/reception-couple.png'
  const venue = isYangon ? t.yangonVenue : t.mawVenue
  const address = isYangon ? t.yangonAddress : t.mawAddress
  const time = isYangon ? t.yangonTime : t.mawTime
  const date = isYangon ? '2027-02-14' : '2027-02-20'
  const formattedDate = lang === 'my' ? (isYangon ? '၂၀၂၇ ခုနှစ်၊ ဖေဖော်ဝါရီလ ၁၄ ရက်၊ တနင်္ဂနွေနေ့' : '၂၀၂၇ ခုနှစ်၊ ဖေဖော်ဝါရီလ ၂၀ ရက်၊ စနေနေ့') : (isYangon ? 'Sunday, February 14, 2027' : 'Saturday, February 20, 2027')
  return <main className={`invitation-page ${isYangon ? 'yangon-page' : 'maw-page'}`}>
    <section className="invitation-hero">
      <Image src={image} alt={title} fill priority sizes="100vw" className="invitation-image" />
      <div className="invitation-shade" />
      <SiteHeader light />
      <motion.div className="invitation-title" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
        <Link className="back-home" href="/"><ArrowLeft size={15} />{t.navHome}</Link><p className="eyebrow">{isYangon ? t.yangonWelcome : t.mawWelcome}</p><h1>{title}</h1><span className="title-ornament">✦</span><p className="invitation-names">Htet <i>&</i> Hnin</p>
      </motion.div>
      <span className="hero-caption">{isYangon ? 'YANGON · MYANMAR' : 'MAWLAMYINEKYUN · MYANMAR'}</span>
    </section>

    <section className="invitation-details"><div className="details-intro"><p className="eyebrow">{t.inviteKicker}</p><h2>{isYangon ? t.yangonTitle : t.mawTitle}</h2><p>{isYangon ? t.traditional : t.reception}</p></div><div className="detail-list">
      <div><CalendarDays /><span><small>{t.dateLabel}</small><strong>{formattedDate}</strong><em>{time}</em></span></div><div><MapPin /><span><small>{t.venueLabel}</small><strong>{venue}</strong><em>{address}</em></span></div><div><Clock3 /><span><small>{isYangon ? t.yangonPlace : t.mawPlace}</small><strong>{time}</strong><em>{isYangon ? t.ceremonyLine : t.receptionLine}</em></span></div>
    </div><a className="map-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${venue}, ${address}`)}`} target="_blank" rel="noreferrer">{t.mapLabel}<ArrowUpRight size={15} /></a></section>

    <section className="gallery-section"><div className="gallery-heading"><div><p className="eyebrow">{t.galleryLabel}</p><h2>{t.galleryNote}</h2></div><span>H & H — 2027</span></div><div className="gallery-grid"><div className="gallery-main"><Image src={image} alt={title} fill sizes="(max-width: 760px) 100vw, 60vw" /></div><div className="gallery-side"><Image src="/images/couple-hero.png" alt="The couple sharing a quiet moment in the garden" fill sizes="(max-width: 760px) 100vw, 35vw" /></div></div></section>

    {!isYangon && <section className="reception-note"><p className="eyebrow">{t.closingEyebrow}</p><h2>{t.mawTitle}</h2><p>{t.mawPlace} · {t.reception}</p></section>}
    <section className="rsvp-section"><div className="rsvp-heading"><p className="eyebrow">{t.inviteKicker}</p><h2>{t.rsvpTitle}</h2><p>{t.rsvpBody}</p></div><RSVPForm event={event} /></section>
    <footer className="site-footer event-footer"><Link href="/" className="back-home"><ArrowLeft size={15} />{t.navHome}</Link><span className="footer-monogram">H <i>&</i> H</span><p>{t.thanks}</p><small>{isYangon ? t.yangonPlace.toUpperCase() : t.mawPlace.toUpperCase()} · {t.month}</small></footer>
  </main>
}
