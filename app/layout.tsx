import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Backlink Creator - JustPaste.it',
  description: 'Create backlinks on JustPaste.it for heliosedu.in',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
