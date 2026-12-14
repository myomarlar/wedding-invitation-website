import { boolean, integer, pgTable, bigserial, text, timestamp } from 'drizzle-orm/pg-core'

export const weddingRsvps = pgTable('wedding_rsvps', {
  id: bigserial('id', { mode: 'number' }).primaryKey(),
  eventSlug: text('event_slug').notNull(),
  guestName: text('guest_name').notNull(),
  guestCount: integer('guest_count').notNull(),
  attending: boolean('attending').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})
