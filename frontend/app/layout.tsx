import type { Metadata } from 'next';
import './globals.css';
import { Footer } from '@/components/Footer';
import { MatrixBackground } from '@/components/MatrixBackground';
import { Navbar } from '@/components/Navbar';

export const metadata: Metadata = {
  metadataBase: new URL('https://rastthack.me'),
  title: {
    default: 'RASTTHACK Portfolio',
    template: '%s | RASTTHACK Portfolio',
  },
  description:
    'Cybersecurity-focused portfolio showcasing penetration testing projects, CTF writeups, and secure full-stack engineering.',
  keywords: ['cybersecurity', 'pentesting', 'CTF', 'RASTTHACK', 'portfolio', 'writeups'],
  openGraph: {
    title: 'RASTTHACK Portfolio',
    description: 'Cybersecurity projects, writeups, and offensive security engineering.',
    url: 'https://rastthack.me',
    siteName: 'RASTTHACK Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RASTTHACK Portfolio',
    description: 'Cybersecurity projects, writeups, and offensive security engineering.',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="antialiased">
      <body className="flex min-h-screen flex-col bg-[#0d1117] text-zinc-100">
        <MatrixBackground />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
