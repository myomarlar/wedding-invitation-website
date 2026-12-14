'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export type Language = 'my' | 'en'

const copy = {
  my: {
    navHome: 'ပင်မစာမျက်နှာ', navCelebrations: 'မင်္ဂလာပွဲများ', navStory: 'တို့ရဲ့အကြောင်း', language: 'English',
    heroKicker: 'မင်္ဂလာသတင်းကောင်း', heroTitle: 'အတူတူလျှောက်လှမ်းမည့်', heroNames: 'ထက် & နှင်း', heroDate: 'ဖေဖော်ဝါရီ ၂၀၂၇', heroMessage: 'ကျွန်ုပ်တို့၏ မင်္ဂလာအခမ်းအနားသို့ ကြွရောက်ချီးမြှင့်ပါရန် ချစ်ခင်လေးစားစွာ ဖိတ်ကြားအပ်ပါသည်။', explore: 'မင်္ဂလာပွဲများကို ကြည့်ရှုရန်', scroll: 'အောက်သို့ ဆင်းကြည့်ပါ',
    celebrations: 'မင်္ဂလာနေ့ရက်များ', celebrationsNote: 'ချစ်ခြင်းမေတ္တာ၊ မိသားစုနှင့်အတူ အမှတ်တရဖြစ်စေမည့် နေ့ရက်နှစ်ရက်။', yangonTitle: 'ရန်ကုန် ရိုးရာမင်္ဂလာအခမ်းအနား', mawTitle: 'မော်လမြိုင်ကျွန်း မင်္ဂလာဧည့်ခံပွဲ', traditional: 'ဗုဒ္ဓဘာသာ ကုသိုလ်ပြုအခမ်းအနား', reception: 'မြန်မာ့မင်္ဂလာဧည့်ခံပွဲ', yangonPlace: 'ရန်ကုန်၊ မြန်မာ', mawPlace: 'မော်လမြိုင်ကျွန်း၊ မြန်မာ', viewInvite: 'ဖိတ်စာကို ကြည့်ရန်',
    storyKicker: 'တို့ရဲ့အကြောင်း', storyTitle: 'ချစ်ခြင်းမေတ္တာဖြင့် စတင်ခဲ့သော ခရီးလမ်း', storyBody: 'တွေ့ဆုံခဲ့သည့်နေ့မှစ၍ အတူတကွရယ်မောခြင်း၊ သင်ယူခြင်းနှင့် အိပ်မက်များကို တည်ဆောက်ခြင်းတို့ဖြင့် ကျွန်ုပ်တို့၏ ပုံပြင်လေးကို ရေးသားခဲ့ကြသည်။ ယခုအခါ မိသားစုနှင့် မိတ်ဆွေများရှေ့တွင် ထိုခရီးလမ်းသစ်ကို စတင်ရန် စိတ်လှုပ်ရှားနေပါသည်။',
    countdown: 'နေ့ရက်ကို စောင့်မျှော်ခြင်း', days: 'ရက်', hours: 'နာရီ', minutes: 'မိနစ်', seconds: 'စက္ကန့်', ceremony: 'ရိုးရာအခမ်းအနား',
    thanks: 'အတူတကွရှိပေးသည့်အတွက် ကျေးဇူးတင်ပါသည်။', footer: 'ချစ်ခြင်းမေတ္တာဖြင့်၊ ထက် & နှင်း',
    inviteKicker: 'မေတ္တာဖြင့် ဖိတ်ကြားအပ်ပါသည်', dateLabel: 'နေ့ရက်နှင့်အချိန်', venueLabel: 'နေရာ', addressLabel: 'လိပ်စာ', mapLabel: 'မြေပုံကြည့်ရန်', galleryLabel: 'အမှတ်တရများ', rsvpTitle: 'ကြွရောက်နိုင်မည်ကို အသိပေးပါ', rsvpBody: 'ကျွန်ုပ်တို့၏ အထူးနေ့တွင် သင်နှင့်အတူ ဆင်နွှဲလိုပါသည်။', nameLabel: 'အမည်', guestsLabel: 'ဧည့်သည်အရေအတွက်', attendanceLabel: 'ကြွရောက်နိုင်ပါသလား။', yes: 'ကြွရောက်ပါမည်', no: 'မကြွရောက်နိုင်ပါ', submit: 'အကြောင်းပြန်ရန်', sent: 'အကြောင်းပြန်ချက်ကို လက်ခံရရှိပါပြီ။ ကျေးဇူးတင်ပါသည်။', sending: 'ပေးပို့နေပါသည်…',
    yangonVenue: 'ရွှေမင်္ဂလာကျောင်းတိုက်', yangonAddress: 'အမှတ် ၁၂၊ ကမ္ဘာအေးလမ်း၊ ရန်ကုန်', yangonTime: 'နံနက် ၉ နာရီ', mawVenue: 'မြစ်ကမ်းသာ မင်္ဂလာခန်းမ', mawAddress: 'အမှတ် ၂၈၊ ဗိုလ်ချုပ်လမ်း၊ မော်လမြိုင်ကျွန်း', mawTime: 'ညနေ ၅ နာရီ ၃၀ မိနစ်',
    yangonWelcome: 'ကုသိုလ်ပြုမင်္ဂလာအခမ်းအနားသို့', mawWelcome: 'မြန်မာ့မင်္ဂလာဧည့်ခံပွဲသို့', galleryNote: 'တို့နှစ်ဦး၏ အမှတ်တရများ', rsvpError: 'ပေးပို့ရာတွင် အမှားတစ်ခုရှိပါသည်။ ထပ်မံကြိုးစားပေးပါ။', homeEyebrow: 'ချစ်ခြင်းတစ်ခု၊ မင်္ဂလာနေ့ရက်နှစ်ရက်', storyEyebrow: 'တို့အကြောင်း အနည်းငယ်', month: 'ဖေဖော်ဝါရီ ၂၀၂၇', venueCelebration: 'မိသားစုနှင့်အတူ အခမ်းအနား', dinnerCelebration: 'ညစာစားပွဲနှင့် ပျော်ရွှင်ပွဲ', closingEyebrow: 'အိမ်မက်နှင့် အမှတ်တရများ', ceremonyLine: 'ကုသိုလ်ပြုအခမ်းအနားနှင့် မင်္ဂလာပွဲ', receptionLine: 'ညစာစားပွဲနှင့် မင်္ဂလာဧည့်ခံပွဲ', footerLocations: 'ရန်ကုန် · မော်လမြိုင်ကျွန်း · ၂၀၂၇',
  },
  en: {
    navHome: 'Home', navCelebrations: 'Our Celebrations', navStory: 'Our Story', language: 'မြန်မာ',
    heroKicker: 'A JOYOUS ANNOUNCEMENT', heroTitle: 'A life together begins', heroNames: 'Htet & Hnin', heroDate: 'FEBRUARY 2027', heroMessage: 'With grateful hearts, we invite you to join us as we celebrate our marriage.', explore: 'Explore our celebrations', scroll: 'SCROLL TO DISCOVER',
    celebrations: 'Our celebrations', celebrationsNote: 'Two beautiful days, made unforgettable with the people we love.', yangonTitle: 'Yangon Traditional Ceremony', mawTitle: 'Mawlamyinekyun Reception', traditional: 'A traditional Buddhist merit-making ceremony', reception: 'A Myanmar wedding reception', yangonPlace: 'Yangon, Myanmar', mawPlace: 'Mawlamyinekyun, Myanmar', viewInvite: 'View invitation',
    storyKicker: 'A LITTLE ABOUT US', storyTitle: 'A story that began with a smile', storyBody: 'From the day we met, our story has been written in shared laughter, small adventures, and dreams built side by side. Now, surrounded by family and friends, we are overjoyed to begin our next chapter together.',
    countdown: 'Until we say “I do”', days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds', ceremony: 'Traditional ceremony',
    thanks: 'Thank you for being part of our story.', footer: 'With love, Htet & Hnin',
    inviteKicker: 'YOU ARE WARMLY INVITED', dateLabel: 'DATE & TIME', venueLabel: 'VENUE', addressLabel: 'ADDRESS', mapLabel: 'View map', galleryLabel: 'A few lovely moments', rsvpTitle: 'Kindly reply', rsvpBody: 'We would be delighted to celebrate this special day with you.', nameLabel: 'Your name', guestsLabel: 'Number of guests', attendanceLabel: 'Will you be joining us?', yes: 'Joyfully accepts', no: 'Regretfully declines', submit: 'Send RSVP', sent: 'Your reply has been received. Thank you.', sending: 'Sending…',
    yangonVenue: 'Shwe Mingalar Monastery', yangonAddress: '12 Kabar Aye Pagoda Road, Yangon', yangonTime: '9:00 in the morning', mawVenue: 'Yit Kan Thar Wedding Hall', mawAddress: '28 Bogyoke Road, Mawlamyinekyun', mawTime: '5:30 in the evening',
    yangonWelcome: 'A TRADITIONAL CEREMONY', mawWelcome: 'A MYANMAR WEDDING RECEPTION', galleryNote: 'Little moments, forever treasured', rsvpError: 'Something went wrong. Please try again.', homeEyebrow: 'TWO DAYS, ONE LOVE', storyEyebrow: 'A LITTLE ABOUT US', month: 'FEBRUARY 2027', venueCelebration: 'Merit-making ceremony & wedding', dinnerCelebration: 'Dinner reception & celebration', closingEyebrow: 'A CELEBRATION OF HOME', ceremonyLine: 'Merit-making ceremony & wedding', receptionLine: 'Dinner reception & celebration', footerLocations: 'YANGON · MAWLAMYINEKYUN · 2027',
  },
} as const

type Copy = typeof copy.en
const LocaleContext = createContext<{ lang: Language; setLang: (lang: Language) => void } | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('my')
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  const value = useMemo(() => ({ lang, setLang }), [lang])
  return <LocaleContext.Provider value={value}><div data-locale={lang}>{children}</div></LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useLocale must be used inside LocaleProvider')
  return { ...context, t: copy[context.lang] as Copy }
}
