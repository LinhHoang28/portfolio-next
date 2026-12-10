import type { Project } from '../types';

export const coordinateScanner3d: Project = {
  slug: '3d-coordinate-scanning-machine-design-and-prototyping',
  year: 2026,
  status: 'exploratory',
  featured: true,
  category: ['embedded', 'image-processing'],
  title: {
    vi: 'Máy quét tọa độ 3D: Thiết kế & Chế tạo nguyên mẫu',
    en: '3D Coordinate Scanning Machine: Design and Prototyping',
  },
  tagline: {
    vi: 'Đang tìm hiểu nguyên lý, thiết kế CAD khung 3 trục và thử nghiệm xử lý ảnh cho máy quét tọa độ 3D.',
    en: 'Exploring operating principles, 3-axis CAD frame design, and image-processing reconstruction for a 3D coordinate scanner.',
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
      'Tìm hiểu nguyên lý đo quét tọa độ 3 trục và thiết kế khung cơ khí CAD bước đầu.',
      'Nghiên cứu và thử nghiệm xử lý ảnh thu nhận để tái dựng tọa độ bề mặt vật thể 3D.',
    ],
    en: [
      'Studying 3-axis coordinate scanning principles and drafting initial mechanical CAD frame designs.',
      'Researching and prototyping image-processing pipelines to reconstruct 3D object surface coordinates.',
    ],
  },
  // TODO(Linh): điền một câu kết quả cụ thể (VI+EN) cho result (hành trình quét, độ phân giải hoặc kết quả đo thử).
  result: null,
  results: null,
  lessons: null,
  // TODO(Linh): thay ảnh cover cho 3d-coordinate-scanning-machine-design-and-prototyping (public/projects/3d-coordinate-scanning-machine-design-and-prototyping/cover.webp)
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
  updatedAt: '2026-12-08',
};
