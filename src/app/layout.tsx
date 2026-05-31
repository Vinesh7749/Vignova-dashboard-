import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Vignova Founder Dashboard',
  description: 'Startup operations dashboard for Vignova Technologies Pvt Ltd'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
