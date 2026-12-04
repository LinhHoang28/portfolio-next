export type ProjectCategory = 'web' | 'embedded' | 'simulation' | 'signal';

export type ProjectStatus = 'completed' | 'in-progress' | 'research';

export type ProjectCaseStudy = {
  problem?: string;
  solution?: string;
  architecture?: string[];
  outcomes?: string[];
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  category?: ProjectCategory;
  year?: string;
  role?: string;
  status?: ProjectStatus;
  featured?: boolean;
  highlights?: string[];
  caseStudy?: ProjectCaseStudy;
  links?: {
    demo?: string;
    repo?: string;
  };
  updatedAt?: string;
};

/**
 * Danh sách dự án mẫu.
 * Bạn có thể thêm trực tiếp các dự án mới vào mảng này hoặc thay thân hàm
 * `getAllProjects` / `getProjectBySlug` để đọc từ Database / CMS sau này.
 */
export const projects: Project[] = [
  {
    slug: 'portfolio',
    title: 'Portfolio cá nhân',
    description: 'HTML, CSS, JS, React, Next.js',
    tags: ['web', 'nextjs', 'typescript'],
    category: 'web',
    year: '2026',
    role: 'Thiết kế & Phát triển Full-stack',
    status: 'in-progress',
    featured: true,
    highlights: [
      'Kiến trúc App Router với Cache Components & Partial Prerendering',
      'Chuyển cảnh trang bằng React 19.3 View Transitions & Intercepting Routes',
    ],
    caseStudy: {
      problem:
        'Xây dựng trang portfolio vừa đạt tốc độ phản hồi tức thì, vừa thể hiện rõ năng lực kỹ thuật phần mềm hiện đại.',
      solution:
        'Áp dụng Static App Shell, Server Actions, self-hosted variable fonts hỗ trợ tiếng Việt và tối ưu từng phần giao diện theo chuẩn truy cập.',
      architecture: [
        'Next.js 16.5 App Router + Turbopack + React Compiler',
        'Tailwind CSS v4 + Radix UI Primitives',
        'Server Actions + Zod validation + next/server after()',
      ],
    },
    updatedAt: '2026-12-04',
  },
  // … thêm dự án của bạn tại đây
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/**
 * Adapter bất đồng bộ sẵn sàng để sau này kết nối Database / CMS
 * mà không cần sửa code ở các Page hay Component.
 */
export async function getAllProjects(): Promise<Project[]> {
  return projects;
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return projects.find((p) => p.slug === slug);
}
