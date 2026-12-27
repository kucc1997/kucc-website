import { redirect } from 'next/navigation'

export const metadata = { title: 'Join KUCC | KUCC' }

export default function JoinPage() {
  redirect('https://forms.gle/Y5vHobrCDVx2fPMaA')
}