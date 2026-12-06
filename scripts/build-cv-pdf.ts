import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

type BrowserPage = {
  goto: (url: string, opts: { waitUntil: string }) => Promise<void>;
  emulateMedia: (opts: { media: 'print' | 'screen' }) => Promise<void>;
  pdf: (opts: {
    path: string;
    format: string;
    printBackground: boolean;
    preferCSSPageSize: boolean;
  }) => Promise<void>;
};

type BrowserInstance = {
  newPage: () => Promise<BrowserPage>;
  close: () => Promise<void>;
};

async function main() {
  const pwModuleName = 'playwright';
  const pw = (await import(pwModuleName)) as {
    chromium: { launch: () => Promise<BrowserInstance> };
  };

  const base = process.env.BASE_URL ?? 'http://localhost:3000';
  const outDir = join(process.cwd(), 'public', 'cv');
  await mkdir(outDir, { recursive: true });

  const browser = await pw.chromium.launch();
  try {
    const targets = [
      ['en', 'LinhHoang_CV_EN.pdf'],
      ['vi', 'LinhHoang_CV_VI.pdf'],
    ] as const;

    for (const [lang, file] of targets) {
      const page = await browser.newPage();
      await page.goto(`${base}/${lang}/cv`, { waitUntil: 'networkidle' });
      await page.emulateMedia({ media: 'print' });
      await page.pdf({
        path: join(outDir, file),
        format: 'A4',
        printBackground: false,
        preferCSSPageSize: true,
      });
      console.log(`Generated public/cv/${file}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error('Lỗi xuất PDF CV (đảm bảo đã cài playwright và chạy next start):', err);
  process.exit(1);
});
