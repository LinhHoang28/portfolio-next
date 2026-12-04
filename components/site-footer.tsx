import Link from 'next/link';
import { cacheLife } from 'next/cache';
import { siteConfig } from '@/lib/site';

async function CurrentYear() {
  'use cache';
  cacheLife('days');
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/20 print:hidden">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <p className="font-medium text-foreground">
            © <CurrentYear /> {siteConfig.name}
          </p>
          <p className="text-xs">
            Xây dựng bằng{' '}
            <span className="font-mono text-foreground/80">Next.js 16</span> &amp;{' '}
            <span className="font-mono text-foreground/80">Tailwind CSS</span>.
          </p>
        </div>

        <nav aria-label="Liên kết chân trang" className="flex flex-wrap items-center gap-4">
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          {siteConfig.links.github && (
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
