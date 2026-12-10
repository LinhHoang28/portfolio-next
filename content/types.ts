import type { Localized } from '@/i18n/localized';

export type Maybe<T> = T | null;

export function has<T>(v: T | null | undefined): v is T {
  return (
    v !== null &&
    v !== undefined &&
    !(Array.isArray(v) && v.length === 0) &&
    !(typeof v === 'string' && v.trim().length === 0)
  );
}

export function hasTodo(value: unknown): boolean {
  if (typeof value === 'string') return /TODO\(/.test(value);
  if (Array.isArray(value)) return value.some(hasTodo);
  if (value && typeof value === 'object') {
    return Object.values(value).some(hasTodo);
  }
  return false;
}

export type Link = {
  label: Localized;
  href: string;
};

export type MediaAsset = {
  src: string;
  alt: Localized;
  width: number;
  height: number;
};

export type Profile = {
  displayName: string;
  legalName: Maybe<Localized>;
  brandMark: string;
  brandName: string;
  title: Localized;
  headline: Localized;
  tagline: Maybe<string>;
  summary: Localized;
  about: Localized<string[]>;
  location: Localized;
  email: Maybe<string>;
  phone: Maybe<string>;
  linkedin: Maybe<string>;
  facebook: Maybe<string>;
  github: string;
  photo: Maybe<MediaAsset>;
};

export type Education = {
  school: Localized;
  degree: Localized;
  field: Localized;
  location: Localized;
  start: Maybe<string>;
  end: Maybe<string>;
  expected?: boolean;
  gpa: Maybe<{ value: string; scale: string }>;
  courses: Maybe<Localized<string[]>>;
  url: Maybe<string>;
};

export type Experience = {
  role: Localized;
  organization: Localized;
  location: Maybe<Localized>;
  start: string;
  end: Maybe<string>;
  bullets: Localized<string[]>;
};

export type Award = {
  title: Localized;
  issuer: Localized;
  year: string;
  description: Maybe<Localized>;
};

export type SkillGroup = {
  id: 'embedded' | 'simulation' | 'web';
  category: Localized;
  items: string[];
};

export type ProjectCategory =
  | 'web'
  | 'embedded'
  | 'simulation'
  | 'image-processing'
  | 'signal-processing'
  | 'ai'
  | 'software';

export type ProjectStatus = 'done' | 'in-progress' | 'exploratory';

export type ProjectResult = {
  label: Localized;
  value: string;
};

export type Project = {
  slug: string;
  year: number;
  status: ProjectStatus;
  featured: boolean;
  category: ProjectCategory[];
  title: Localized;
  tagline: Localized;
  role: Maybe<Localized>;
  stack: string[];
  problem: Maybe<Localized>;
  approach: Maybe<Localized<string[]>>;
  bullets: Localized<string[]>;
  result?: Maybe<Localized>;
  results: Maybe<ProjectResult[]>;
  lessons: Maybe<Localized>;
  coverAlt?: Maybe<Localized>;
  coverImage?: Maybe<MediaAsset | string>;
  cover: Maybe<MediaAsset>;
  gallery: Maybe<MediaAsset[]>;
  links: {
    repo: Maybe<string>;
    demo: Maybe<string>;
    report: Maybe<string>;
  };
  inCv: boolean;
  updatedAt: string;
};

export type LocalizedProject = {
  slug: string;
  year: number;
  status: ProjectStatus;
  featured: boolean;
  category: ProjectCategory[];
  title: string;
  tagline: string;
  role: Maybe<string>;
  stack: string[];
  problem: Maybe<string>;
  approach: Maybe<string[]>;
  bullets: string[];
  result?: Maybe<string>;
  results: Maybe<{ label: string; value: string }[]>;
  lessons: Maybe<string>;
  coverAlt?: Maybe<string>;
  coverImage?: Maybe<{ src: string; alt: string; width: number; height: number }>;
  cover: Maybe<{ src: string; alt: string; width: number; height: number }>;
  gallery: Maybe<{ src: string; alt: string; width: number; height: number }[]>;
  links: {
    repo: Maybe<string>;
    demo: Maybe<string>;
    report: Maybe<string>;
  };
  inCv: boolean;
  updatedAt: string;
};
