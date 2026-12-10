import type { SkillGroup } from './types';

export const skills: SkillGroup[] = [
  {
    id: 'embedded',
    category: {
      vi: 'Hệ thống nhúng & Phần cứng',
      en: 'Embedded Systems & Hardware',
    },
    items: [
      'Proteus',
      'Circuit Design',
      'Digital Electronics',
      'CAD',
      'Sensors & Interfacing',
      'PLC',
    ],
  },
  {
    id: 'simulation',
    category: {
      vi: 'Mô phỏng & Xử lý tín hiệu',
      en: 'Simulation & Signal Processing',
    },
    items: [
      'Python',
      'Matplotlib',
      'Signal Processing',
      'Machine Learning',
      'Image Processing',
      // TODO(Linh): bổ sung thư viện tôi thực sự dùng (ví dụ OpenCV, PyTorch)
    ],
  },
  {
    id: 'web',
    category: {
      vi: 'Phần mềm & Phát triển Web',
      en: 'Software & Web Development',
    },
    items: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'C++ (OOP)',
      'Databases & SQL',
      'Computer Networks',
      'Git / GitHub',
    ],
  },
];
