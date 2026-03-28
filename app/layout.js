import { Inter, Amiri } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const amiri = Amiri({ 
  weight: ['400', '700'],
  subsets: ['arabic'],
  variable: '--font-amiri'
})

export const metadata = {
  title: 'NikahLand - Your Marriage, Our Promise',
  description: 'Free Registration + 6-Month Marriage Guarantee. Sign up now for free. If you don\'t find your match within 6 months, we\'ll refund you.',
  keywords: 'muslim marriage, nikah, halal matrimonial, islamic marriage',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${amiri.variable} font-sans antialiased`}>
        <Providers>
          {children}
          <Toaster position="top-center" richColors />
        </Providers>
      </body>
    </html>
  )
}
