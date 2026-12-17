import type { Metadata } from 'next'
import { siteUrl } from '@/lib/content'
import './globals.css'

export const metadata: Metadata = {
  metadataBase:siteUrl(),
  title:{default:'Vishwvantara Exports',template:'%s | Vishwvantara Exports'},
  description:'Vishvanta agricultural products from Andhra Pradesh for buyers around the world.',
}

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>
}
