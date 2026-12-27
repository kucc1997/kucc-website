import type { Metadata, Viewport } from 'next'
// @ts-ignore Next.js provides CSS side-effect import declarations through its generated types
import './globals.css'
import Footer from '../components/Footer/Footer'
import NavBar from '../components/Navbar/Navbar'
import SiteLoader from '../components/SiteLoader'
import { PreviewHost } from '@/components/HoverPreview'
import { ALL_PREVIEW_LINKS } from '@/data/preview-links'

export const metadata: Metadata = {
  title: 'Kathmandu University Computer Club (KUCC)',
  description:
    'Kathmandu University Computer Club (KUCC) is a non-profit, independent club formed by students of the Department of Computer Science and Engineering in 1997, registered as the first club of Kathmandu University (001/1997).',
  icons: { icon: '/kucc-logo.svg' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

// runs before paint so there is no light/dark flash; default = dark
const themeScript = `try{var t=localStorage.getItem('theme')||'dark';document.documentElement.classList.toggle('dark',t==='dark')}catch(e){document.documentElement.classList.add('dark')}`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preload" href="/kucc-logo.svg" as="image" type="image/svg+xml" />
        <link rel="preload" href="/fonts/Aileron-Regular.otf" as="font" type="font/otf" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/Aileron-SemiBold.otf" as="font" type="font/otf" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-page antialiased overflow-x-hidden">
        <SiteLoader />
        <NavBar />
        <main style={{ paddingTop: 'var(--nav-h)' }}>{children}</main>
        <PreviewHost links={ALL_PREVIEW_LINKS} />
        <Footer />
      </body>
    </html>
  )
}