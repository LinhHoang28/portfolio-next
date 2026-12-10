import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { getAllProjects } from '@/content/projects';
import { profile } from '@/content/profile';
import { site } from '@/content/site';
import { has } from '@/content/types';

export type SearchEntry = {
  id: string;
  group: string;
  label: string;
  subtitle?: string;
  keywords: string;
  icon: 'home' | 'user' | 'projects' | 'resume' | 'lab' | 'contact' | 'project';
  href: string;
  external?: boolean;
};

export async function buildSearchIndex(
  lang: Locale,
  dict: Dictionary,
): Promise<SearchEntry[]> {
  const projects = await getAllProjects(lang);

  const navGroup = dict.palette.groupNav;
  const projectsGroup = dict.palette.groupProjects;
  const utilGroup = dict.palette.groupTheme;

  const pages: SearchEntry[] = [
    {
      id: 'nav-home',
      group: navGroup,
      label: dict.palette.home,
      subtitle: dict.palette.homeSub,
      keywords: 'home trang chu github',
      icon: 'home',
      href: `/${lang}`,
    },
    {
      id: 'nav-about',
      group: navGroup,
      label: dict.palette.about,
      subtitle: dict.palette.aboutSub,
      keywords: 'about gioi thieu hoc van ky nang',
      icon: 'user',
      href: `/${lang}/about`,
    },
    {
      id: 'nav-projects',
      group: navGroup,
      label: dict.palette.projects,
      subtitle: dict.palette.projectsSub,
      keywords: 'projects du an case study',
      icon: 'projects',
      href: `/${lang}/projects`,
    },
    {
      id: 'nav-cv',
      group: navGroup,
      label: dict.palette.resume,
      subtitle: dict.palette.resumeSub,
      keywords: 'cv resume pdf ho so',
      icon: 'resume',
      href: `/${lang}/cv`,
    },
  ];

  if (site.features.lab) {
    pages.push({
      id: 'nav-lab',
      group: navGroup,
      label: dict.palette.lab,
      subtitle: dict.palette.labSub,
      keywords: 'lab nyquist ema signal physics mo phong tin hieu',
      icon: 'lab',
      href: `/${lang}/lab`,
    });
  }

  if (site.features.contact) {
    pages.push({
      id: 'nav-contact',
      group: navGroup,
      label: dict.palette.contact,
      subtitle: dict.palette.contactSub,
      keywords: 'contact lien he email form',
      icon: 'contact',
      href: `/${lang}/contact`,
    });
  }

  const projectEntries: SearchEntry[] = projects.map((project) => ({
    id: `project-${project.slug}`,
    group: projectsGroup,
    label: project.title,
    subtitle: project.tagline,
    keywords: `${project.title} ${project.tagline} ${project.stack.join(' ')} ${project.slug}`,
    icon: 'project',
    href: `/${lang}/projects/${project.slug}`,
  }));

  const externalEntries: SearchEntry[] = [];
  if (has(profile.github)) {
    externalEntries.push({
      id: 'open-github',
      group: utilGroup,
      label: dict.palette.openGithub,
      subtitle: profile.github,
      keywords: 'github source code repo',
      icon: 'project',
      href: profile.github,
      external: true,
    });
  }
  if (has(profile.linkedin)) {
    externalEntries.push({
      id: 'open-linkedin',
      group: utilGroup,
      label: dict.palette.openLinkedin,
      subtitle: dict.site.name,
      keywords: 'linkedin profile social',
      icon: 'user',
      href: profile.linkedin,
      external: true,
    });
  }
  if (has(profile.facebook)) {
    externalEntries.push({
      id: 'open-facebook',
      group: utilGroup,
      label: dict.palette.openFacebook,
      subtitle: dict.site.name,
      keywords: 'facebook profile social sky.hoang',
      icon: 'user',
      href: profile.facebook,
      external: true,
    });
  }

  return [...pages, ...projectEntries, ...externalEntries];
}
