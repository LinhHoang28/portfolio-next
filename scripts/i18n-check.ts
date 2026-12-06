import vi from '../i18n/dictionaries/vi.json';
import en from '../i18n/dictionaries/en.json';

const flat = (o: unknown, p = ''): string[] =>
  o && typeof o === 'object'
    ? Object.entries(o).flatMap(([k, v]) => flat(v, p ? `${p}.${k}` : k))
    : [p];

const a = new Set(flat(vi));
const b = new Set(flat(en));
const onlyVi = [...a].filter((k) => !b.has(k));
const onlyEn = [...b].filter((k) => !a.has(k));

if (onlyVi.length || onlyEn.length) {
  console.error(
    'Thiếu trong en.json:',
    onlyVi,
    '\nThiếu trong vi.json:',
    onlyEn,
  );
  process.exit(1);
}

console.log('i18n OK:', a.size, 'khóa');
