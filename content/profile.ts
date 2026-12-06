import type { Profile } from './types';

export const profile: Profile = {
  displayName: 'Đặng Hoàng Linh',
  legalName: {
    vi: 'Đặng Hoàng Linh',
    en: 'Hoang Linh Dang',
  },
  brandMark: 'HL.',
  brandName: 'LinhHoang28',
  title: {
    vi: 'Portfolio cá nhân',
    en: 'Personal Portfolio',
  },
  headline: {
    vi: 'Sinh viên Vật lý Kỹ thuật · Hệ thống nhúng · Mô phỏng & Xử lý tín hiệu · Next.js',
    en: 'Engineering Physics Student · Embedded Systems · Simulation & Signal Processing · Next.js',
  },
  tagline: '"Fate may draw the blueprint, but you build the life."',
  summary: {
    vi: 'Hiện mình phát triển các ứng dụng hệ thống nhúng, mô phỏng kỹ thuật, xử lý tín hiệu và giao diện web với React / Next.js. Trong đồ án tốt nghiệp, mình đang xây dựng hệ thống UAV tích hợp LiDAR để quét không gian 3D và số hóa công trình.',
    en: 'Currently developing embedded systems, engineering simulations, signal processing pipelines, and React / Next.js web interfaces. For my graduation thesis, I am building a LiDAR-integrated UAV system for 3D spatial scanning and structural digitization.',
  },
  about: {
    vi: [
      'Mình là sinh viên ngành Vật lý Kỹ thuật tại Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM (VNU-HCMUS).',
      'Mình hứng thú với điểm giao thoa giữa thế giới vật lý và phần mềm: thiết kế mạch số/hệ thống nhúng, mô phỏng động lực học, xử lý tín hiệu và xây dựng giao diện web hiệu năng cao bằng React / Next.js.',
      'Trong đồ án tốt nghiệp, mình đang tập trung xây dựng hệ thống UAV tích hợp cảm biến LiDAR phục vụ quét không gian 3D và số hóa công trình.',
    ],
    en: [
      'I am an Engineering Physics student at the University of Science, VNU-HCM (VNU-HCMUS).',
      'I focus on the intersection between physical engineering and software: digital electronics and embedded prototypes, mathematical simulation, signal/image processing, and high-performance web applications with React / Next.js.',
      'For my graduation thesis, I am building a LiDAR-integrated UAV system for 3D spatial scanning and structural digitization.',
    ],
  },
  location: {
    vi: 'TP. Hồ Chí Minh, Việt Nam',
    en: 'Ho Chi Minh City, Vietnam',
  },
  email: 'danghoanglinh280205@gmail.com',
  phone: '+84 378 124 015',
  linkedin: 'https://www.linkedin.com/in/hoàng-linh-đặng-2776a1411',
  github: 'https://github.com/LinhHoang28',
  photo: {
    src: '/me.png',
    alt: {
      vi: 'Ảnh chân dung của Đặng Hoàng Linh',
      en: 'Portrait photo of Đặng Hoàng Linh',
    },
    width: 1536,
    height: 1024,
  },
};
