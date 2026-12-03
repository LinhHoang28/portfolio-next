export type Project = {
    slug: string;
    title: string;
    description: string;
    tags: string[];
};
export const projects: Project[] = [
    {
        slug: 'portfolio',
        title: 'Portfolio cá nhân',
        description: 'HTML, CSS, JS, React, Next.js',
        tags: ['web'],
    },
    // … thêm dự án của bạn
];

export function getProject(slug: string) {
    return projects.find((p) => p.slug === slug);
}