'use client';

import { usePathname } from 'next/navigation';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import MainSidebar from '@/components/layout/main-sidebar';
import Header from '@/components/layout/header';
import { useAuth } from '@/hooks/use-auth';
import { useEffect } from 'react';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { requireAuth, user, loading } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== '/auth') {
      requireAuth();
    }
  }, [requireAuth, pathname, user, loading]);

  if (loading) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <div className="flex min-h-screen w-full items-center justify-center">
                    <p>Loading...</p>
                </div>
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
        {pathname === '/auth' ? (
          children
        ) : (
          <div className="flex min-h-screen w-full">
            <MainSidebar />
            <div className="flex flex-1 flex-col">
              <Header />
              <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
            </div>
          </div>
        )}
        <Toaster />
      </body>
    </html>
  );
}
