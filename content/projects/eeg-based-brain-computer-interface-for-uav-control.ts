import type { Project } from '../types';

export const eegBciUavControl: Project = {
  slug: 'eeg-based-brain-computer-interface-for-uav-control',
  year: 2025,
  status: 'in-progress',
  featured: true,
  category: ['signal-processing', 'ai'],
  title: {
    vi: 'Giao diện Não – Máy tính (BCI) dựa trên tín hiệu EEG điều khiển UAV',
    en: 'EEG-Based Brain-Computer Interface for UAV Control',
  },
  tagline: {
    vi: 'Xử lý tín hiệu điện não đồ (EEG) và học máy để phân loại lệnh điều khiển UAV.',
    en: 'EEG signal processing and machine learning for classifying UAV control commands.',
  },
  role: {
    vi: 'Xử lý tín hiệu & Học máy',
    en: 'Signal Processing & Machine Learning',
  },
  stack: ['Signal Processing', 'Machine Learning', 'Python'],
  problem: null,
  approach: null,
  bullets: {
    vi: [
      'Tiền xử lý lọc nhiễu tín hiệu điện não đa kênh và trích xuất đặc trưng phổ tần.',
      'Huấn luyện mô hình phân loại trạng thái điều khiển hướng bay UAV.',
    ],
    en: [
      'Preprocessed multi-channel EEG signals and extracted spectral features.',
      'Trained classification models for UAV flight direction control states.',
    ],
  },
  // TODO(Linh): [số kênh EEG, số lớp lệnh, độ chính xác hiện tại].
  result: null,
  results: null,
  lessons: null,
  // TODO(Linh): thay ảnh cover cho eeg-based-brain-computer-interface-for-uav-control (public/projects/eeg-based-brain-computer-interface-for-uav-control/cover.webp)
  cover: {
    src: '/images/projects/eeg-based-brain-computer-interface-for-uav-control.avif',
    alt: {
      vi: 'Hình minh họa giao diện Não – Máy tính (BCI) điều khiển UAV bằng tín hiệu EEG',
      en: 'EEG-based Brain-Computer Interface for UAV control preview',
    },
    width: 1000,
    height: 1250,
  },
  gallery: null,
  links: { repo: null, demo: null, report: null },
  inCv: true,
  updatedAt: '2026-12-06',
};
