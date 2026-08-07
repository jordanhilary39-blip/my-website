import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ishaka Adventist School of Nursing & Allied Health Sciences',
  description: 'Quality education and professional training in nursing, midwifery, pharmacy and allied health sciences in Ishaka, Uganda.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0b2a4a',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-[#f5f8fa]"><body>{children}</body></html>
}
