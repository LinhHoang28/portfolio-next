'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex max-w-5xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-xs uppercase tracking-wider text-destructive">
        Runtime Error
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
        Đã xảy ra lỗi khi tải trang
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted-foreground">
        Có sự cố tạm thời trong quá trình xử lý yêu cầu. Bạn có thể thử tải lại phần này.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button type="button" onClick={() => retry()} className="cursor-pointer">
          <RotateCcw className="size-4" />
          Thử lại
        </Button>
        <Button asChild variant="outline" className="cursor-pointer">
          <Link href="/">Về trang chủ</Link>
        </Button>
      </div>
    </main>
  );
}
