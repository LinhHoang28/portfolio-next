import type { Project } from '../types';

export const strokeRiskMl: Project = {
  slug: 'machine-learning-for-stroke-risk-prediction',
  year: 2025,
  status: 'done',
  featured: false,
  category: ['ai'],
  title: {
    vi: 'Mô hình Học máy dự đoán nguy cơ đột quỵ',
    en: 'Machine Learning for Stroke Risk Prediction',
  },
  tagline: {
    vi: 'Phân tích dữ liệu y tế và xây dựng mô hình học máy dự đoán nguy cơ đột quỵ.',
    en: 'Clinical data analysis and machine learning modeling for stroke risk prediction.',
  },
  role: {
    vi: 'Phân tích dữ liệu & Mô hình hóa',
    en: 'Data Analysis & Modeling',
  },
  stack: ['Python', 'Machine Learning', 'Data Analysis'],
  problem: null,
  approach: null,
  bullets: {
    vi: [
      'Làm sạch dữ liệu, xử lý mất cân bằng lớp và đánh giá các chỉ số phân loại.',
      'So sánh hiệu năng nhiều thuật toán học máy trên tập dữ liệu lâm sàng.',
    ],
    en: [
      'Cleaned tabular clinical data, handled class imbalance, and evaluated classification metrics.',
      'Benchmarked multiple machine learning algorithms on the clinical dataset.',
    ],
  },
  // TODO(Linh): điền một câu kết quả cụ thể (VI+EN) cho result (kích thước tập dữ liệu, chỉ số F1/ROC-AUC tốt nhất).
  result: null,
  results: null,
  lessons: null,
  // TODO(Linh): thay ảnh cover cho machine-learning-for-stroke-risk-prediction (public/projects/machine-learning-for-stroke-risk-prediction/cover.webp)
  cover: {
    src: '/images/projects/machine-learning-for-stroke-risk-prediction.avif',
    alt: {
      vi: 'Hình minh họa mô hình học máy dự đoán nguy cơ đột quỵ',
      en: 'Machine learning stroke risk prediction model preview',
    },
    width: 1000,
    height: 563,
  },
  gallery: null,
  links: { repo: null, demo: null, report: null },
  inCv: true,
  updatedAt: '2026-12-06',
};
