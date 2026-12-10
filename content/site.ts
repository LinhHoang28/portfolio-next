import type { Localized } from '@/i18n/localized';
import { SITE_URL } from '@/lib/site-config';
import { profile } from './profile';
import type { Maybe } from './types';

export const siteUrl = SITE_URL;

export const site = {
  url: SITE_URL,
  features: {
    contact: true,
    lab: true,
    pointCloud: false,
    github: true,
    notes: false,
    testimonials: false,
    analytics: false,
  },
  availability: {
    open: true,
    since: null as Maybe<string>,
    text: null as Maybe<Localized>,
  },
  social: {
    github: profile.github,
    linkedin: profile.linkedin as Maybe<string>,
    facebook: profile.facebook as Maybe<string>,
  },
} as const;
