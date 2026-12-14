import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export async function getYangonEvent() {
  const entry = await cms.getEntry('events', 'yangon')
  return entry?.data ?? null
}

export type YangonEventContent = Exclude<Awaited<ReturnType<typeof getYangonEvent>>, null>
