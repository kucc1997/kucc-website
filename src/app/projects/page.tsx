import Link from 'next/link'
import { ArrowLeft, FolderGit2 } from 'lucide-react'

export const metadata = { title: 'Projects | KUCC' }

export default function ProjectsPage() {
  return (
    <section className="bg-page border-line border-t">
      <div className="wrap py-16 lg:py-24">
        <div className="border-frame bg-page mx-auto max-w-2xl border p-8 sm:p-12 text-center">
          <div className="text-brand mb-4 flex justify-center">
            <FolderGit2 size={40} aria-hidden />
          </div>
          <h1 className="text-brand text-3xl font-semibold sm:text-4xl">Projects — Coming Soon</h1>
          <p className="fs-text text-muted-c mt-4 leading-relaxed">
            We are building a showcase for projects created by CS and CE students at Kathmandu University.
            Soon, you will be able to explore semester projects, open-source tools, research prototypes, and
            hackathon builds from across DoCSE right here.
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