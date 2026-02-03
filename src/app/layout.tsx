import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Toaster } from '@/components/ui/toaster';
import DashboardLayout from '@/components/layout/dashboard-layout';
import './globals.css';

export const metadata: Metadata = {
  title: 'SousseB Insights',
  description: 'Application de monitoring pour la centrale électrique Sousse B',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const heads = headers();
  const pathname = heads.get('next-url') || '';
  const isEmergency = pathname.startsWith('/emergency');

  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Code+Pro:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        {isEmergency ? (
          <>{children}</>
        ) : (
          <DashboardLayout>{children}</DashboardLayout>
        )}
        <Toaster />
      </body>
    </html>
  );
}
