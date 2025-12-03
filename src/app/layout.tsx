import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Capirow - Trading Dashboard',
  description: 'Professional trading and investment platform with multi-language support',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
