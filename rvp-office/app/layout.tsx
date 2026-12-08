import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { IBM_Plex_Sans_Thai } from 'next/font/google';
import './globals.css';

const plex = IBM_Plex_Sans_Thai({
  subsets: ['thai', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: 'RVP Office', template: '%s · RVP Office' },
  description: 'ระบบงานสำนักงานบัญชีและสอบบัญชี (ต้นแบบ ข้อมูลสมมติ)',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th">
      <body className={plex.className}>{children}</body>
    </html>
  );
}
