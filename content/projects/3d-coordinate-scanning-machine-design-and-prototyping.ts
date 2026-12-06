import type { Project } from '../types';

export const coordinateScanner3d: Project = {
  slug: '3d-coordinate-scanning-machine-design-and-prototyping',
  year: 2025,
  status: 'done',
  featured: true,
  category: ['embedded', 'image-processing'],
  title: {
    vi: 'Máy quét tọa độ 3D: Thiết kế & Chế tạo nguyên mẫu',
    en: '3D Coordinate Scanning Machine: Design and Prototyping',
  },
  tagline: {
    vi: 'Thiết kế cơ khí CAD và chế tạo nguyên mẫu máy quét tọa độ 3D kết hợp xử lý ảnh.',
    en: 'Mechanical CAD design and prototyping of a 3D coordinate scanning machine with image processing.',
  },
  role: {
    vi: 'Thiết kế CAD & Xử lý ảnh',
    en: 'CAD Design & Image Processing',
  },
  stack: ['Image Processing', 'CAD', 'Hardware Design'],
  problem: null,
  approach: null,
  bullets: {
    vi: [
      'Thiết kế khung cơ khí 3 trục và lắp ráp nguyên mẫu phần cứng.',
      'Xử lý ảnh thu nhận để tái dựng tọa độ bề mặt vật thể 3D.',
    ],
    en: [
      'Designed a 3-axis mechanical frame and assembled the hardware prototype.',
      'Processed captured images to reconstruct 3D object surface coordinates.',
    ],
  },
  results: null,
  lessons: null,
  cover: {
    src: '/images/projects/3d-coordinate-scanning-machine-design-and-prototyping.jpg',
    alt: {
      vi: 'Hình minh họa máy quét tọa độ 3D thiết kế và chế tạo nguyên mẫu',
      en: '3D coordinate scanning machine design and prototype preview',
    },
    width: 576,
    height: 267,
  },
  gallery: null,
  links: { repo: null, demo: null, report: null },
  inCv: true,
  updatedAt: '2026-12-06',
};
