export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

/**
 * Thông tin cấu hình chung của trang portfolio.
 * Bạn có thể cập nhật tên, vai trò, email, GitHub và các liên kết mạng xã hội tại đây.
 */
export const siteConfig = {
  name: 'Linh Hoàng',
  brandMark: 'LH.',
  title: 'Portfolio cá nhân',
  description:
    'Trang web giới thiệu bản thân và các dự án hệ thống nhúng, mô phỏng kỹ thuật, xử lý tín hiệu và phát triển web với Next.js.',
  role: 'Sinh viên Vật lý · Web & Embedded Engineering',
  location: 'Việt Nam',
  availability: 'Sẵn sàng trao đổi cơ hội & hợp tác dự án',
  githubUsername: 'LinhHoang28',
  // Cập nhật các liên kết thực tế của bạn sau
  links: {
    github: 'https://github.com/LinhHoang28',
    linkedin: '',
    email: '',
  },
  navItems: [
    { href: '/', label: 'Trang chủ' },
    { href: '/about', label: 'Giới thiệu' },
    { href: '/projects', label: 'Dự án' },
    { href: '/resume', label: 'CV' },
  ],
} as const;
