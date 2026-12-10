import type { Project } from '../types';

export const uavFlightDynamicsSimulation: Project = {
  slug: 'uav-flight-dynamics-simulation',
  year: 2025,
  status: 'done',
  featured: true,
  category: ['simulation'],
  title: {
    vi: 'Mô phỏng Động lực học Bay UAV (6-DoF)',
    en: 'UAV Flight Dynamics Simulation',
  },
  tagline: {
    vi: 'Mô phỏng động lực học bay 6 bậc tự do của UAV và trực quan hóa quỹ đạo bằng Python.',
    en: '6-DoF UAV flight dynamics simulation and 3D trajectory visualization using Python.',
  },
  role: {
    vi: 'Mô phỏng toán học & Trực quan hóa',
    en: 'Mathematical Modeling & Visualization',
  },
  stack: ['Python', 'Matplotlib', 'Simulation'],
  problem: null,
  approach: null,
  bullets: {
    vi: [
      'Xây dựng mô hình động lực học 6 bậc tự do (6-DoF) cho thiết bị bay không người lái.',
      'Vẽ quỹ đạo 3D và đáp ứng góc bay theo thời gian bằng Matplotlib.',
    ],
    en: [
      'Built a 6-degree-of-freedom (6-DoF) flight dynamics model for an unmanned aerial vehicle.',
      'Plotted 3D trajectories and attitude responses over time with Matplotlib.',
    ],
  },
  // TODO(Linh): Mô hình 6-DoF, [bước thời gian, kịch bản mô phỏng, kết quả định lượng].
  result: null,
  results: null,
  lessons: null,
  // TODO(Linh): thay ảnh cover cho uav-flight-dynamics-simulation (public/projects/uav-flight-dynamics-simulation/cover.webp)
  cover: {
    src: '/images/projects/uav-flight-dynamics-simulation.avif',
    alt: {
      vi: 'Hình minh họa mô phỏng động lực học bay UAV (6-DoF)',
      en: '6-DoF UAV flight dynamics simulation preview',
    },
    width: 1000,
    height: 750,
  },
  gallery: null,
  links: { repo: null, demo: null, report: null },
  inCv: true,
  updatedAt: '2026-12-06',
};
