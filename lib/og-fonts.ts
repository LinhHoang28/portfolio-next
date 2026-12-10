import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function getOgFonts() {
  const fontsDir = join(process.cwd(), 'app', 'fonts');
  const [headingBold, bodyRegular, bodySemiBold] = await Promise.all([
    readFile(join(fontsDir, 'bricolage-grotesque-700.ttf')),
    readFile(join(fontsDir, 'be-vietnam-pro-400.ttf')),
    readFile(join(fontsDir, 'be-vietnam-pro-600.ttf')),
  ]);

  return [
    {
      name: 'Bricolage Grotesque',
      data: headingBold,
      style: 'normal' as const,
      weight: 700 as const,
    },
    {
      name: 'Be Vietnam Pro',
      data: bodyRegular,
      style: 'normal' as const,
      weight: 400 as const,
    },
    {
      name: 'Be Vietnam Pro',
      data: bodySemiBold,
      style: 'normal' as const,
      weight: 600 as const,
    },
  ];
}
