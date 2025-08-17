'use client';

import { usePathname } from 'next/navigation';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import MainSidebar from '@/components/layout/main-sidebar';
import Header from '@/components/layout/header';
import { useAuth } from '@/hooks/use-auth';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { requireAuth } = useAuth();
  const pathname = usePathname();

  if (pathname !== '/auth') {
    requireAuth();
  }

  if (pathname === '/auth') {
    return (
      <html lang="en" suppressHydrationWarning>
        <body>
          {children}
          <Toaster />
        </body>
      </html>
    )
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased'
        )}
      >
        <div className="flex min-h-screen w-full">
          <MainSidebar />
          <div className="flex flex-1 flex-col">
            <Header />
            <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
          </div>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
