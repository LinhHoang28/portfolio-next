import type { Education } from './types';

export const education: Education[] = [
  {
    school: {
      vi: 'Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM (VNU-HCMUS)',
      en: 'University of Science, VNU-HCM (VNU-HCMUS)',
    },
    degree: {
      vi: 'Cử nhân Khoa học',
      en: 'Bachelor of Science',
    },
    field: {
      vi: 'Khoa Vật lý – Vật lý Kỹ thuật',
      en: 'Faculty of Physics & Engineering Physics',
    },
    location: {
      vi: 'TP. Hồ Chí Minh, Việt Nam',
      en: 'Ho Chi Minh City, Vietnam',
    },
    start: '2023',
    end: '2027',
    expected: true,
    gpa: null,
    thesis: {
      title: {
        vi: 'Hệ thống UAV tích hợp LiDAR để quét không gian 3D và số hóa công trình',
        en: 'LiDAR-integrated UAV system for 3D spatial scanning and structural digitization',
      },
      advisor: null,
    },
    courses: null,
    url: 'https://phys.hcmus.edu.vn/',
  },
];
