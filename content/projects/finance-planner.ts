import type { Project } from '../types';

export const financePlanner: Project = {
  slug: 'finance-planner',
  year: 2026,
  status: 'done',
  featured: false,
  category: ['web', 'software'],
  title: {
    vi: 'Finance Planner — Quản lý tài chính cá nhân Full-stack',
    en: 'Finance Planner — Full-Stack Personal Finance App',
  },
  tagline: {
    vi: 'Ứng dụng quản lý thu chi, biểu đồ chi tiêu và mục tiêu tiết kiệm (Wishlist) với Next.js 16, Prisma 7, PostgreSQL và Better Auth.',
    en: 'Full-stack personal finance tracker with spending analytics and wishlist savings milestones built with Next.js 16, Prisma 7, PostgreSQL, and Better Auth.',
  },
  role: {
    vi: 'Thiết kế & Phát triển Full-stack',
    en: 'Full-Stack Design & Engineering',
  },
  stack: [
    'Next.js 16',
    'TypeScript',
    'Prisma 7',
    'PostgreSQL',
    'Better Auth',
    'Tailwind CSS v4',
  ],
  problem: {
    vi: 'Xây dựng ứng dụng theo dõi thu chi cá nhân và lập kế hoạch tiết kiệm với phân quyền dữ liệu chặt chẽ theo từng người dùng, tránh sai số dấu phẩy động khi tính tiền VND và giữ phản hồi giao diện tức thì.',
    en: 'Build a personal income/expense tracker and savings planner with strict per-user data isolation, exact VND integer arithmetic, and responsive optimistic UI feedback.',
  },
  approach: {
    vi: [
      'Lưu toàn bộ giá trị tiền VND bằng số nguyên (`Int`) trên PostgreSQL (Neon) qua Prisma ORM 7 (`@prisma/adapter-pg`), tách riêng kết nối pooled và direct URL.',
      'Tích hợp Better Auth 1.7 (Email/Mật khẩu + GitHub OAuth) kết hợp Data Access Layer `requireUser()` lọc `userId` trong mọi truy vấn để chống IDOR.',
      'Validate đầu vào phía server bằng Zod 4, theo dõi mốc tiết kiệm Wishlist (`50%`, `75%`, `100%`) bằng hàm thuần và lịch ghi chú tài chính dùng `useOptimistic`.',
    ],
    en: [
      'Stored all VND currency amounts as integers (`Int`) in Neon PostgreSQL via Prisma ORM 7 (`@prisma/adapter-pg`) with separated pooled and unpooled connections.',
      'Implemented Better Auth 1.7 (Email/Password + GitHub OAuth) paired with a `requireUser()` Data Access Layer scoping every Prisma query by `userId` to prevent IDOR.',
      'Validated inputs on the server with Zod 4, computed pure Wishlist savings milestones (`50%`, `75%`, `100%`), and built a calendar note view with `useOptimistic` updates.',
    ],
  },
  bullets: {
    vi: [
      'Hỗ trợ CRUD giao dịch và mục tiêu Wishlist qua Server Actions, lọc theo thời gian/danh mục đồng bộ URL (`searchParams`).',
      'Biểu đồ chi tiêu Recharts (`shadcn Chart`) kèm bảng số liệu trợ năng, hỗ trợ song ngữ VI/EN qua cookie và giao diện Sáng/Tối.',
      'Kiểm chứng bằng 22 bài test tự động (20 unit test Vitest + 2 component test React Testing Library) và GitHub Actions CI.',
    ],
    en: [
      'Implemented transaction and Wishlist CRUD via Server Actions with URL-synced date/category filtering (`searchParams`).',
      'Built Recharts (`shadcn Chart`) spending visualizations with accessible breakdown tables, cookie-based VI/EN switching, and Light/Dark mode.',
      'Verified with 22 automated tests (20 Vitest unit tests + 2 React Testing Library component tests) and GitHub Actions CI.',
    ],
  },
  result: {
    vi: 'Hoàn thiện và triển khai production trên Vercel với 22/22 bài test tự động xanh và quy trình CI đầy đủ.',
    en: 'Deployed to production on Vercel with all 22 automated tests passing and full CI automation.',
  },
  results: [
    {
      label: { vi: 'Kiểm thử tự động', en: 'Automated Tests' },
      value: '22',
    },
    {
      label: { vi: 'Mốc tiết kiệm Wishlist', en: 'Wishlist Milestones' },
      value: '50 / 75 / 100%',
    },
    {
      label: { vi: 'Xác thực & CSDL', en: 'Auth & Database' },
      value: 'Better Auth · Neon',
    },
  ],
  lessons: {
    vi: 'Tách các hàm tính toán thuần khỏi Prisma Client giúp viết unit test ca biên gọn gàng, đồng thời tách kiểm tra session ở `proxy.ts` và `requireUser()` ở DAL giúp ngăn lỗ hổng IDOR triệt để.',
    en: 'Decoupling pure financial logic from Prisma Client keeps edge-case unit testing clean, while pairing `proxy.ts` checks with DAL `requireUser()` enforcement prevents IDOR vulnerabilities.',
  },
  coverAlt: {
    vi: 'Sơ đồ giao diện dashboard, biểu đồ chi tiêu và mốc tiết kiệm của Finance Planner',
    en: 'Finance Planner dashboard, spending chart, and savings milestone schematic',
  },
  cover: null,
  gallery: null,
  links: {
    repo: 'https://github.com/LinhHoang28/finance_planner',
    demo: 'https://finance-planner-puce-five.vercel.app',
    report: null,
  },
  inCv: false,
  updatedAt: '2026-11-29',
};
