import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from '@/components/providers';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Fire Guard - 소방점검 관리 시스템',
    template: '%s | Fire Guard',
  },
  description: '효율적인 소방점검 관리를 위한 통합 솔루션',
  keywords: ['소방점검', '소방시설', '안전관리', '점검관리', '화재예방'],
  authors: [{ name: 'Fire Guard Team' }],
  creator: 'Fire Guard',
  publisher: 'Fire Guard',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    title: 'Fire Guard - 소방점검 관리 시스템',
    description: '효율적인 소방점검 관리를 위한 통합 솔루션',
    siteName: 'Fire Guard',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fire Guard - 소방점검 관리 시스템',
    description: '효율적인 소방점검 관리를 위한 통합 솔루션',
  },
  robots: {
    index: process.env.NODE_ENV === 'production',
    follow: process.env.NODE_ENV === 'production',
    googleBot: {
      index: process.env.NODE_ENV === 'production',
      follow: process.env.NODE_ENV === 'production',
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your verification tokens here
    // google: 'your-google-verification-token',
    // yandex: 'your-yandex-verification-token',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
