import type { Locale } from '@/i18n/config';
import { pick } from '@/i18n/localized';
import { PUBLIC_SITE_URL } from '@/lib/site-config';
import { profile } from './profile';
import { education } from './education';
import { skills } from './skills';
import { experiences } from './experience';
import { awards } from './awards';
import { getVisibleProjects, localizeProject } from './projects';

export function buildCv(lang: Locale) {
  const cvProjects = getVisibleProjects()
    .filter((p) => p.inCv)
    .slice(0, 4)
    .map((p) => {
      const localized = localizeProject(p, lang);
      return {
        ...localized,
        bullets: localized.bullets.slice(0, 3),
      };
    });

  return {
    header: {
      name: profile.legalName
        ? pick(profile.legalName, lang)
        : profile.displayName,
      headline: pick(profile.headline, lang),
      location: pick(profile.location, lang),
      email: profile.email,
      phone: profile.phone,
      github: profile.github,
      githubHandle: `github.com/${profile.brandName}`,
      linkedin: profile.linkedin,
      linkedinHandle: 'linkedin.com/in/hoang-linh-dang',
      website: `${PUBLIC_SITE_URL}/${lang}`.replace(/^https?:\/\//, ''),
      websiteHref: `${PUBLIC_SITE_URL}/${lang}`,
    },
    summary: pick(profile.summary, lang),
    education,
    projects: cvProjects,
    skills,
    experience: experiences.length > 0 ? experiences : null,
    awards: awards.length > 0 ? awards : null,
  };
}
