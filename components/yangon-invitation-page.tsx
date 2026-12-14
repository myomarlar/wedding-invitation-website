'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3, MapPin } from 'lucide-react'
import { RSVPForm } from '@/components/rsvp-form'
import { SiteHeader } from '@/components/site-header'
import { useLocale } from '@/components/i18n'
import type { YangonEventContent } from '@/lib/cms'

function localize(english: string, burmese: string, language: 'my' | 'en') {
  return language === 'my' ? burmese : english
}

export function YangonInvitationPage({ content }: { content: YangonEventContent }) {
  const { lang, t } = useLocale()
  const title = localize(content.titleEn, content.titleMy, lang)
  const mapIsReady = content.mapUrl.startsWith('https://www.google.com/maps/')

  return (
    <main className="yangon-invitation">
      <section className="yangon-hero" aria-labelledby="yangon-title">
        <Image
          src={content.heroImage}
          alt={lang === 'my' ? 'မြန်မာ့ရိုးရာဝတ်စုံဝတ်ဆင်ထားသော သတို့သားနှင့်သတို့သမီး' : 'A bride and groom wearing traditional Myanmar wedding attire'}
          fill
          priority
          sizes="100vw"
          className="yangon-hero-image"
        />
        <div className="yangon-hero-shade" />
        <div className="yangon-hero-pattern" aria-hidden="true" />
        <SiteHeader light />
        <div className="yangon-hero-copy">
          <Link className="yangon-back-link" href="/">
            <ArrowLeft aria-hidden="true" />
            {t.navHome}
          </Link>
          <p className="yangon-kicker">{localize(content.eyebrowEn, content.eyebrowMy, lang)}</p>
          <span className="yangon-rule" aria-hidden="true"><i /></span>
          <h1 id="yangon-title">{title}</h1>
          <p className="yangon-couple-names">{localize(content.namesEn, content.namesMy, lang)}</p>
          <p className="yangon-hero-description">{localize(content.descriptionEn, content.descriptionMy, lang)}</p>
          <a className="yangon-hero-cta" href="#ceremony-details">{lang === 'my' ? 'အခမ်းအနားအသေးစိတ်' : 'Discover the ceremony'}</a>
        </div>
        <span className="yangon-hero-location">YANGON · MYANMAR</span>
      </section>

      <section className="yangon-introduction" aria-labelledby="ceremony-details">
        <div className="yangon-intro-heading">
          <p className="yangon-section-kicker">{lang === 'my' ? 'မေတ္တာဖြင့် ဖိတ်ကြားအပ်ပါသည်' : 'A NOTE FROM THE COUPLE'}</p>
          <h2 id="ceremony-details">{title}</h2>
          <p>{localize(content.descriptionEn, content.descriptionMy, lang)}</p>
          <span className="yangon-flourish" aria-hidden="true">✦</span>
        </div>
        <div className="yangon-detail-list">
          <div className="yangon-detail-item">
            <CalendarDays aria-hidden="true" />
            <span><small>{t.dateLabel}</small><strong>{localize(content.dateEn, content.dateMy, lang)}</strong></span>
          </div>
          <div className="yangon-detail-item">
            <Clock3 aria-hidden="true" />
            <span><small>{lang === 'my' ? 'အချိန်' : 'CEREMONY TIME'}</small><strong>{localize(content.timeEn, content.timeMy, lang)}</strong></span>
          </div>
          <div className="yangon-detail-item">
            <MapPin aria-hidden="true" />
            <span><small>{t.venueLabel}</small><strong>{localize(content.monasteryEn, content.monasteryMy, lang)}</strong><em>{localize(content.addressEn, content.addressMy, lang)}</em></span>
          </div>
        </div>
      </section>

      <section className="yangon-map-section" aria-labelledby="yangon-map-title">
        <div className="yangon-map-copy">
          <p className="yangon-section-kicker">{lang === 'my' ? 'အခမ်းအနားကျင်းပမည့်နေရာ' : 'FIND THE CEREMONY'}</p>
          <h2 id="yangon-map-title">{lang === 'my' ? 'Google Maps' : 'Google Maps'}</h2>
          <p>{mapIsReady
            ? localize(content.addressEn, content.addressMy, lang)
            : lang === 'my'
              ? 'ကျောင်းတိုက်လိပ်စာ အတည်ပြုပြီးနောက် မြေပုံကို ထည့်သွင်းပါမည်။'
              : 'The map will be added once the monastery and address are confirmed.'}</p>
          {mapIsReady ? (
            <a className="yangon-map-link" href={content.mapUrl} target="_blank" rel="noreferrer">
              {t.mapLabel}<ArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <span className="yangon-map-status" role="status">
              {lang === 'my' ? 'ပြင်ဆင်နိုင်သော နေရာပြမြေပုံ' : 'Editable map location placeholder'}
            </span>
          )}
        </div>
        <div className="yangon-map-placeholder" role="img" aria-label={lang === 'my' ? 'အတည်ပြုမည့် လိပ်စာအတွက် မြေပုံနေရာ' : 'Map preview placeholder for the confirmed venue address'}>
          <span className="yangon-map-grid" aria-hidden="true" />
          <span className="yangon-map-pin"><MapPin aria-hidden="true" /></span>
          <span className="yangon-map-label">{localize(content.monasteryEn, content.monasteryMy, lang)}</span>
        </div>
      </section>

      <section className="yangon-gallery" aria-labelledby="yangon-gallery-title">
        <div className="yangon-gallery-heading">
          <div>
            <p className="yangon-section-kicker">{lang === 'my' ? 'အမှတ်တရများ' : 'THE COUPLE'}</p>
            <h2 id="yangon-gallery-title">{t.galleryNote}</h2>
          </div>
          <span>YANGON · {localize(content.namesEn, content.namesMy, lang)}</span>
        </div>
        <div className="yangon-gallery-grid">
          <figure className="yangon-gallery-large">
            <Image src={content.galleryImageOne} alt={lang === 'my' ? 'မြန်မာ့ရိုးရာ မင်္ဂလာဝတ်စုံဝတ်ဆင်ထားသော စုံတွဲ' : 'The couple in traditional Myanmar wedding attire'} fill sizes="(max-width: 700px) 100vw, 58vw" />
          </figure>
          <figure className="yangon-gallery-small">
            <Image src={content.galleryImageTwo} alt={lang === 'my' ? 'မြန်မာ့ရိုးရာ မင်္ဂလာအခမ်းအနားအတွင်း သတို့သားနှင့်သတို့သမီး' : 'A traditional Myanmar bride and groom at their ceremony'} fill sizes="(max-width: 700px) 100vw, 34vw" />
          </figure>
        </div>
      </section>

      <section className="yangon-rsvp" aria-labelledby="yangon-rsvp-title">
        <div className="yangon-rsvp-intro">
          <p className="yangon-section-kicker">{lang === 'my' ? 'မင်္ဂလာနေ့တွင် ဆုံတွေ့ကြပါစို့' : 'WE HOPE YOU CAN JOIN US'}</p>
          <h2 id="yangon-rsvp-title">{t.rsvpTitle}</h2>
          <p>{t.rsvpBody}</p>
        </div>
        <RSVPForm event="yangon" />
      </section>

      <footer className="yangon-footer">
        <Link className="yangon-footer-home" href="/"><ArrowLeft aria-hidden="true" />{t.navHome}</Link>
        <span className="yangon-footer-monogram">{localize(content.namesEn, content.namesMy, lang)}</span>
        <p>{t.thanks}</p>
        <small>YANGON · MYANMAR</small>
      </footer>
    </main>
  )
}
