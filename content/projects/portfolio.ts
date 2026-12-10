import type { Project } from '../types';

export const portfolioNext: Project = {
  slug: 'portfolio',
  year: 2026,
  status: 'in-progress',
  featured: false,
  category: ['web'],
  title: {
    vi: 'Portfolio cá nhân (Next.js 16)',
    en: 'Personal Portfolio (Next.js 16)',
  },
  tagline: {
    vi: 'Portfolio song ngữ xây dựng bằng Next.js 16 App Router, React 19, TypeScript và Tailwind CSS v4.',
    en: 'Bilingual portfolio built with Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4.',
  },
  role: {
    vi: 'Thiết kế & Phát triển Full-stack',
    en: 'Full-stack Design & Engineering',
  },
  stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4'],
  problem: {
    vi: 'Xây dựng trang portfolio song ngữ vừa đạt tốc độ phản hồi tức thì, vừa thể hiện rõ năng lực kỹ thuật phần mềm hiện đại.',
    en: 'Build a bilingual engineering portfolio that delivers instant navigation while showcasing modern full-stack web architecture.',
  },
  approach: {
    vi: [
      'Định tuyến song ngữ `[lang]` kết hợp `proxy.ts` chuẩn hóa HTTP 404, `@modal` Intercepting Routes và React 19.3 `<ViewTransition>`.',
      "Giữ toàn bộ layout/page ở Server Component với `revalidate: 3600` cho GitHub API, tách `'use client'` về các component lá.",
      'Xác thực form phía server bằng Zod, xử lý tác vụ gửi ngầm với `after()` và tích hợp Signal Lab trên Canvas.',
    ],
    en: [
      'Built `[lang]` sub-path i18n with `proxy.ts` HTTP 404 enforcement, `@modal` Intercepting Routes, and React 19.3 `<ViewTransition>`.',
      'Kept all layouts and pages as Server Components with `revalidate: 3600` GitHub caching and isolated client leaves.',
      'Validated contact submissions on the server with Zod, scheduled delivery via `after()`, and built a Canvas Signal Lab.',
    ],
  },
  bullets: {
    vi: [
      'Xây dựng portfolio song ngữ Việt–Anh bằng Next.js 16 App Router, tách lớp dữ liệu `content/` khỏi giao diện để cập nhật tại một nơi.',
      'Thiết kế mô phỏng lấy mẫu Nyquist & lọc EMA thời gian thực trên Canvas cùng hệ thống kiểm tra i18n/nội dung tự động.',
    ],
    en: [
      'Built a bilingual VI–EN portfolio with Next.js 16 App Router, decoupling typed `content/` data from UI components.',
      'Implemented an interactive Canvas Nyquist sampling & EMA filter lab alongside automated i18n and content validation checks.',
    ],
  },
  // TODO(Linh): điền một câu kết quả cụ thể (VI+EN) cho result (Lighthouse, số trang tĩnh build hoặc điểm kiểm tra).
  result: null,
  results: null,
  lessons: null,
  // TODO(Linh): thay ảnh cover cho portfolio (public/projects/portfolio/cover.webp)
  cover: {
    src: '/images/projects/portfolio.avif',
    alt: {
      vi: 'Giao diện trang portfolio cá nhân xây dựng bằng Next.js 16',
      en: 'Personal portfolio built with Next.js 16 preview',
    },
    width: 1000,
    height: 738,
  },
  gallery: null,
  links: {
    repo: 'https://github.com/LinhHoang28/portfolio-next',
    demo: 'https://linhhoang28.vercel.app',
    report: null,
  },
  inCv: true,
  updatedAt: '2026-12-10',
};
