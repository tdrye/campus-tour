import type { Metadata, Viewport } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import 'leaflet/dist/leaflet.css';
import BottomNav from '@/components/BottomNav';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });

export const metadata: Metadata = {
  title: 'Campus Tour — Find Your College',
  description: 'Explore top colleges along the East Coast. Check admissions stats, programs, athletics, and log your campus visits.',
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'Campus Tour' },
  icons: { apple: '/icon-192.png' },
};

export const viewport: Viewport = {
  themeColor: '#4F46E5',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="h-full bg-gray-50 font-sans antialiased">
        <div className="flex flex-col h-full max-w-2xl mx-auto bg-white shadow-lg">
          {children}
        </div>
        <BottomNav />
      </body>
    </html>
  );
}
