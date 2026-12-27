import Link from 'next/link'
import { ArrowLeft, CalendarClock } from 'lucide-react'

export const metadata = { title: 'Events | KUCC' }

export default function EventsPage() {
  return (
    <section className="bg-page border-line border-t">
      <div className="wrap py-16 lg:py-24">
        <div className="border-frame bg-page mx-auto max-w-2xl border p-8 sm:p-12 text-center">
          <div className="text-brand mb-4 flex justify-center">
            <CalendarClock size={40} aria-hidden />
          </div>
          <h1 className="text-brand text-3xl font-semibold sm:text-4xl">Events — Coming Soon</h1>
          <p className="fs-text text-muted-c mt-4 leading-relaxed">
            Our events archive and upcoming calendar are currently being put together. Soon, this page will
            showcase KUCC workshops, hackathons, tech talks, open-source sprints, and community gatherings
            happening at Kathmandu University.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/" className="btn-outline fs-small inline-flex items-center gap-2 !px-4 !py-2">
              <ArrowLeft size={16} aria-hidden />
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}