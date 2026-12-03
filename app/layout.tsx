import type { Metadata } from 'next';
import Link from 'next/link';
import { Geist } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/theme-provider';
import { ThemeToggle } from '@/components/theme-toggle';
import { siteUrl } from '@/lib/site';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Portfolio cá nhân',
    template: '%s | Portfolio cá nhân',
  },
  description: 'Trang web giới thiệu bản thân và các dự án đã thực hiện.',
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: 'Portfolio cá nhân',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={cn('font-sans', geist.variable)} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <header className="border-b">
            <nav className="flex items-center gap-4 p-4">
              <Link href="/">Trang chủ</Link>
              <Link href="/about">Giới thiệu</Link>
              <Link href="/projects">Dự án</Link>
              <div className="ml-auto">
                <ThemeToggle />
              </div>
            </nav>
          </header>
          <div className="flex-1">{children}</div>
          <footer className="border-t p-4 text-center text-sm text-muted-foreground">
            © 2026 Portfolio cá nhân.
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
