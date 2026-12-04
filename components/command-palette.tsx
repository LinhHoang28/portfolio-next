'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Route } from 'next';
import { useTheme } from 'next-themes';
import {
  ArrowRight,
  FileText,
  FolderKanban,
  Home,
  Moon,
  Search,
  Sun,
  User,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type PaletteProject = {
  slug: string;
  title: string;
  description: string;
};

type PaletteItem = {
  id: string;
  group: 'Điều hướng' | 'Dự án' | 'Giao diện';
  label: string;
  subtitle?: string;
  keywords: string;
  icon: 'home' | 'user' | 'projects' | 'resume' | 'project' | 'theme';
  onSelect: () => void;
};

export function CommandPalette({
  projects,
  githubUrl,
}: {
  projects: PaletteProject[];
  githubUrl?: string;
}) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const items = useMemo<PaletteItem[]>(() => {
    const navigate = (path: Route) => {
      setOpen(false);
      setQuery('');
      router.push(path);
    };

    const navItems: PaletteItem[] = [
      {
        id: 'nav-home',
        group: 'Điều hướng',
        label: 'Trang chủ',
        subtitle: 'Tổng quan & GitHub',
        keywords: 'home trang chu github contact',
        icon: 'home',
        onSelect: () => navigate('/'),
      },
      {
        id: 'nav-about',
        group: 'Điều hướng',
        label: 'Giới thiệu & Signal Lab',
        subtitle: 'Kỹ năng & Mô phỏng tín hiệu',
        keywords: 'about gioi thieu signal lab vat ly',
        icon: 'user',
        onSelect: () => navigate('/about'),
      },
      {
        id: 'nav-projects',
        group: 'Điều hướng',
        label: 'Tất cả dự án',
        subtitle: 'Danh sách Case Studies',
        keywords: 'projects du an case study',
        icon: 'projects',
        onSelect: () => navigate('/projects'),
      },
      {
        id: 'nav-resume',
        group: 'Điều hướng',
        label: 'Hồ sơ năng lực (CV)',
        subtitle: 'Xem & In PDF',
        keywords: 'cv resume pdf ho so',
        icon: 'resume',
        onSelect: () => navigate('/resume'),
      },
    ];

    const projectItems: PaletteItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      group: 'Dự án',
      label: project.title,
      subtitle: project.description,
      keywords: `${project.title} ${project.description} ${project.slug}`,
      icon: 'project',
      onSelect: () => navigate(`/projects/${project.slug}` as Route),
    }));

    const utilityItems: PaletteItem[] = [
      {
        id: 'toggle-theme',
        group: 'Giao diện',
        label:
          resolvedTheme === 'dark'
            ? 'Chuyển sang giao diện Sáng'
            : 'Chuyển sang giao diện Tối',
        subtitle: 'Light / Dark Mode',
        keywords: 'theme dark light giao dien sang toi',
        icon: 'theme',
        onSelect: () => {
          setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
          setOpen(false);
        },
      },
    ];

    if (githubUrl) {
      utilityItems.push({
        id: 'open-github',
        group: 'Giao diện',
        label: 'Mở trang GitHub cá nhân',
        subtitle: githubUrl,
        keywords: 'github source code repo',
        icon: 'project',
        onSelect: () => {
          setOpen(false);
          window.open(githubUrl, '_blank', 'noopener,noreferrer');
        },
      });
    }

    return [...navItems, ...projectItems, ...utilityItems];
  }, [projects, githubUrl, resolvedTheme, router, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        (item.subtitle?.toLowerCase().includes(q) ?? false),
    );
  }, [items, query]);

  const safeIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const renderIcon = (icon: PaletteItem['icon']) => {
    switch (icon) {
      case 'home':
        return <Home className="size-4" />;
      case 'user':
        return <User className="size-4" />;
      case 'projects':
      case 'project':
        return <FolderKanban className="size-4" />;
      case 'resume':
        return <FileText className="size-4" />;
      case 'theme':
        return resolvedTheme === 'dark' ? (
          <Sun className="size-4" />
        ) : (
          <Moon className="size-4" />
        );
    }
  };

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        aria-label="Mở bảng điều hướng nhanh (Ctrl+K)"
        onClick={() => setOpen(true)}
        className="hidden h-8 cursor-pointer items-center gap-2 px-2.5 text-xs text-muted-foreground md:inline-flex"
      >
        <Search className="size-3.5" />
        <span>Tìm nhanh...</span>
        <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-foreground">
          Ctrl K
        </kbd>
      </Button>

      <Dialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) {
            setQuery('');
            setActiveIndex(0);
          }
        }}
      >
        <DialogContent
          showCloseButton={false}
          className="gap-0 overflow-hidden p-0 sm:max-w-lg"
        >
          <DialogTitle className="sr-only">Bảng điều hướng nhanh</DialogTitle>
          <div className="flex items-center border-b px-3.5">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={(e) => {
                if (filtered.length === 0) return;
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setActiveIndex((prev) => (prev + 1) % filtered.length);
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setActiveIndex(
                    (prev) => (prev - 1 + filtered.length) % filtered.length,
                  );
                } else if (e.key === 'Enter') {
                  e.preventDefault();
                  filtered[safeIndex]?.onSelect();
                }
              }}
              placeholder="Tìm trang, dự án hoặc thao tác..."
              aria-label="Tìm trang, dự án hoặc thao tác"
              className="h-12 w-full bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground"
            />
            <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              ESC
            </kbd>
          </div>

          <div className="max-h-80 overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                Không tìm thấy kết quả phù hợp.
              </p>
            ) : (
              <ul role="listbox" className="space-y-1">
                {filtered.map((item, idx) => {
                  const selected = idx === safeIndex;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.onSelect}
                        className={cn(
                          'flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors',
                          selected
                            ? 'bg-muted text-foreground'
                            : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
                        )}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span className="shrink-0 text-muted-foreground">
                            {renderIcon(item.icon)}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate font-medium text-foreground">
                              {item.label}
                            </span>
                            {item.subtitle && (
                              <span className="block truncate text-xs text-muted-foreground">
                                {item.subtitle}
                              </span>
                            )}
                          </span>
                        </span>
                        <span className="ml-3 flex shrink-0 items-center gap-2">
                          <span className="font-mono text-[10px] text-muted-foreground">
                            {item.group}
                          </span>
                          {selected && <ArrowRight className="size-3.5" />}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
