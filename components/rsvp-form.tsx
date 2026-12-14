'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useLocale } from './i18n'

type RSVPValues = { name: string; guests: number; attending: 'yes' | 'no' }

export function RSVPForm({ event }: { event: 'yangon' | 'mawlamyinekyun' }) {
  const { t } = useLocale()
  const [complete, setComplete] = useState(false)
  const [serverError, setServerError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RSVPValues>({ defaultValues: { guests: 1, attending: 'yes' } })
  const submit = async (values: RSVPValues) => {
    setServerError('')
    try {
      const response = await fetch('/api/rsvp', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event, name: values.name, guests: Number(values.guests), attending: values.attending === 'yes' }) })
      if (!response.ok) throw new Error('RSVP failed')
      setComplete(true)
    } catch { setServerError(t.rsvpError) }
  }
  if (complete) return <p className="rsvp-success" role="status">{t.sent}</p>
  return <form className="rsvp-form" onSubmit={handleSubmit(submit)}>
    <label>{t.nameLabel}<input {...register('name', { required: true, minLength: 2, maxLength: 100 })} autoComplete="name" />{errors.name && <small>{t.nameLabel}</small>}</label>
    <label>{t.guestsLabel}<select {...register('guests', { valueAsNumber: true, min: 1, max: 12 })}>{Array.from({ length: 12 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}</select></label>
    <fieldset><legend>{t.attendanceLabel}</legend><label className="radio-label"><input type="radio" value="yes" {...register('attending')} />{t.yes}</label><label className="radio-label"><input type="radio" value="no" {...register('attending')} />{t.no}</label></fieldset>
    {serverError && <p className="form-error" role="alert">{serverError}</p>}
    <button className="button button-dark" type="submit" disabled={isSubmitting}>{isSubmitting ? t.sending : t.submit}</button>
  </form>
}
