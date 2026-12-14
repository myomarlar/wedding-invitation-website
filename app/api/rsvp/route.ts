import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { weddingRsvps } from '@/lib/db-schema'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (contentLength > 5_000) return NextResponse.json({ error: 'Request too large' }, { status: 413 })

  let input: unknown
  try { input = await request.json() } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }
  if (!input || typeof input !== 'object') return NextResponse.json({ error: 'Invalid input' }, { status: 400 })

  const body = input as Record<string, unknown>
  const event = body.event
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const guests = body.guests
  const attending = body.attending
  if ((event !== 'yangon' && event !== 'mawlamyinekyun') || name.length < 2 || name.length > 100 || typeof guests !== 'number' || !Number.isInteger(guests) || guests < 1 || guests > 12 || typeof attending !== 'boolean') {
    return NextResponse.json({ error: 'Please check your RSVP details' }, { status: 400 })
  }

  try {
    await db.insert(weddingRsvps).values({ eventSlug: event, guestName: name, guestCount: guests, attending })
    return NextResponse.json({ ok: true }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Unable to save RSVP' }, { status: 503 })
  }
}
