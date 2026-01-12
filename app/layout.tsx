import './globals.css'

export const metadata = {
  title: 'Romantic Photobooth',
  description: 'Capture your love moments',
}

import { PhotoProvider } from '@/context/PhotoContext'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <PhotoProvider>
          {children}
        </PhotoProvider>
      </body>
    </html>
  )
}
