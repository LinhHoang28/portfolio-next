import * as content from '../content';

type Issue = { path: string; reason: 'thiếu (null)' | 'cần duyệt (TODO)' };
const issues: Issue[] = [];

function walk(v: unknown, path: string) {
  if (v === null) {
    issues.push({ path, reason: 'thiếu (null)' });
  } else if (typeof v === 'string' && /TODO\(/.test(v)) {
    issues.push({ path, reason: 'cần duyệt (TODO)' });
  } else if (Array.isArray(v)) {
    v.forEach((x, i) => walk(x, `${path}[${i}]`));
  } else if (v && typeof v === 'object') {
    for (const [k, x] of Object.entries(v)) {
      walk(x, path ? `${path}.${k}` : k);
    }
  }
}

walk(
  {
    site: content.site.site,
    profile: content.profile.profile,
    education: content.education.education,
    skills: content.skills.skills,
    experiences: content.experience.experiences,
    awards: content.awards.awards,
    projects: content.projects.projects,
  },
  '',
);

const missing = issues.filter((i) => i.reason.startsWith('thiếu'));
const review = issues.filter((i) => i.reason.startsWith('cần'));
console.log(`Còn thiếu: ${missing.length} | Cần duyệt: ${review.length}`);
for (const i of issues) {
  console.log(`- ${i.path}  →  ${i.reason}`);
}

if (process.env.STRICT_CONTENT === '1' && issues.length) {
  process.exit(1);
}
