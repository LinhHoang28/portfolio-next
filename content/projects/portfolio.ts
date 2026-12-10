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
      'Áp dụng Cache Components & Partial Prerendering để giữ App Shell tĩnh phản hồi tức thì.',
      'Định tuyến song ngữ `[lang]` kèm `proxy.ts`, `@modal` Intercepting Routes và React 19.3 `<ViewTransition>`.',
      'Xác thực form phía server bằng Zod, xử lý tác vụ gửi ngầm với `after()`.',
    ],
    en: [
      'Enabled Cache Components & Partial Prerendering for an instant static App Shell.',
      'Built `[lang]` sub-path i18n with `proxy.ts`, `@modal` Intercepting Routes, and React 19.3 `<ViewTransition>`.',
      'Validated contact submissions on the server with Zod and scheduled background delivery via `after()`.',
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
  links: { repo: null, demo: null, report: null },
  inCv: true,
  updatedAt: '2026-12-06',
};
