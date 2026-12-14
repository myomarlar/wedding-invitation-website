import { notFound } from 'next/navigation'
import { YangonInvitationPage } from '@/components/yangon-invitation-page'
import { getYangonEvent } from '@/lib/cms'

export const metadata = {
  title: 'Yangon Traditional Wedding Invitation | Htet & Hnin',
  description: 'A Myanmar traditional wedding invitation for the Yangon ceremony.',
}

export default async function YangonPage() {
  const content = await getYangonEvent()
  if (!content) notFound()
  return <YangonInvitationPage content={content} />
}
