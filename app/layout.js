import './globals.css'
import { Inter } from 'next/font/google'
import Header from './_components/Header'
import Beforefoot from './_components/Beforefoot'
import Foot from './_components/Foot'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Ahmed GYM',
  description: '',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className='containe'>
          <Header />
        </div>
        {children}
        <div className='containe'>
          <Beforefoot />
          <Foot />
        </div>
      </body>
    </html>
  )
}
