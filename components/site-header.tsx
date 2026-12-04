import { Suspense } from 'react';
import Link from 'next/link';
import { getAllProjects } from '@/lib/project';
import { siteConfig } from '@/lib/site';
import { ThemeToggle } from '@/components/theme-toggle';
import { HeaderNav, MobileNav } from '@/components/site-header-nav';
import { CommandPalette } from '@/components/command-palette';

function HeaderNavFallback() {
  return (
    <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 sm:flex">
      {siteConfig.navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
        >
          {item.label}
        </Link>
      ))}
      <div className="ml-2 border-l pl-2">
        <ThemeToggle />
      </div>
    </nav>
  );
}

export async function SiteHeader() {
  const projects = await getAllProjects();
  const paletteProjects = projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
  }));

  return (
    <header
      style={{ viewTransitionName: 'site-header' }}
      className="sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur-md print:hidden"
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight transition-colors hover:text-foreground/80"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-muted/60 font-mono text-xs font-bold text-foreground transition-colors group-hover:border-foreground/40">
            {siteConfig.brandMark}
          </span>
          <span>{siteConfig.name}</span>
        </Link>

        <div className="flex items-center gap-2">
          <CommandPalette
            projects={paletteProjects}
            githubUrl={siteConfig.links.github}
          />
          <Suspense fallback={<HeaderNavFallback />}>
            <HeaderNav />
          </Suspense>
          <Suspense
            fallback={
              <div className="flex items-center gap-1 sm:hidden">
                <ThemeToggle />
              </div>
            }
          >
            <MobileNav />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
