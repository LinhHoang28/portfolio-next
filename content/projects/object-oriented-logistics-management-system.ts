import type { Project } from '../types';

export const oopLogisticsSystem: Project = {
  slug: 'object-oriented-logistics-management-system',
  year: 2024,
  status: 'done',
  featured: false,
  category: ['software'],
  title: {
    vi: 'Hệ thống quản lý kho vận hướng đối tượng (C++)',
    en: 'Object-Oriented Logistics Management System',
  },
  tagline: {
    vi: 'Hệ thống quản lý kho vận và đơn hàng áp dụng lập trình hướng đối tượng bằng C++.',
    en: 'Warehouse and order management system applying object-oriented programming in C++.',
  },
  role: {
    vi: 'Phát triển phần mềm C++',
    en: 'C++ Software Development',
  },
  stack: ['C++', 'OOP', 'Software Engineering'],
  problem: null,
  approach: null,
  bullets: {
    vi: [
      'Áp dụng đóng gói, kế thừa và đa hình để quản lý kiện hàng, tuyến vận chuyển và đơn hàng.',
      'Tách module dữ liệu và luồng xử lý dễ mở rộng.',
    ],
    en: [
      'Applied encapsulation, inheritance, and polymorphism to manage parcels, routes, and orders.',
      'Separated data models and processing workflows for maintainability.',
    ],
  },
  results: null,
  lessons: null,
  cover: {
    src: '/images/projects/object-oriented-logistics-management-system.avif',
    alt: {
      vi: 'Hình minh họa hệ thống quản lý kho vận hướng đối tượng bằng C++',
      en: 'Object-oriented logistics management system preview',
    },
    width: 1000,
    height: 562,
  },
  gallery: null,
  links: { repo: null, demo: null, report: null },
  inCv: true,
  updatedAt: '2026-12-06',
};
