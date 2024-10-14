import './globals.css';

import {Figtree} from 'next/font/google';
import {Footer} from './_components/footer/footer';
import {Header} from './_components/header';
import QueryProvider from '@/providers/react-query-provider';

const figtree = Figtree({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-figtree',
  weight: ['300', '400', '500', '600', '700', '700', '800', '900'],
});

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html dir='rtl' className={` ${figtree.variable} dark`}>
      <body className='min-h-screen grid grid-rows-[80px_1fr_auto] dark:bg-base-100 dark:text-base-content'>
        <QueryProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}
