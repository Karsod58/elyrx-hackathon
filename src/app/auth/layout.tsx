import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Authentication - Elyx Insights',
  description: 'Sign in to your account.',
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
          {children}
        </div>
      </body>
    </html>
  );
}
