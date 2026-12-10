import type { Project } from '../types';

export const infraredProductCounter: Project = {
  slug: 'infrared-product-counter-circuit',
  year: 2024,
  status: 'done',
  featured: false,
  category: ['embedded'],
  title: {
    vi: 'Mạch đếm sản phẩm sử dụng cảm biến hồng ngoại',
    en: 'Infrared Product Counter Circuit',
  },
  tagline: {
    vi: 'Thiết kế và mô phỏng mạch đếm sản phẩm sử dụng cảm biến hồng ngoại trên Proteus.',
    en: 'Design and Proteus simulation of an infrared-sensor product counter circuit.',
  },
  role: {
    vi: 'Thiết kế mạch số',
    en: 'Digital Circuit Design',
  },
  stack: ['Proteus', 'Circuit Design', 'Digital Electronics'],
  problem: null,
  approach: null,
  bullets: {
    vi: [
      'Thiết kế khối thu phát hồng ngoại và mạch đếm hiển thị LED 7 đoạn.',
      'Mô phỏng và kiểm tra nguyên lý hoạt động hoàn chỉnh trên Proteus.',
    ],
    en: [
      'Designed an IR transmitter-receiver stage and a 7-segment LED counter circuit.',
      'Simulated and verified full circuit operation in Proteus.',
    ],
  },
  // TODO(Linh): điền một câu kết quả cụ thể (VI+EN) cho result (phạm vi cảm biến, số đếm tối đa hoặc kết quả mô phỏng Proteus).
  result: null,
  results: null,
  lessons: null,
  // TODO(Linh): thay ảnh cover cho infrared-product-counter-circuit (public/projects/infrared-product-counter-circuit/cover.webp)
  cover: {
    src: '/images/projects/infrared-product-counter-circuit.webp',
    alt: {
      vi: 'Hình minh họa mạch đếm sản phẩm sử dụng cảm biến hồng ngoại trên Proteus',
      en: 'Infrared-sensor product counter circuit simulation preview',
    },
    width: 1000,
    height: 792,
  },
  gallery: null,
  links: { repo: null, demo: null, report: null },
  inCv: true,
  updatedAt: '2026-12-06',
};
