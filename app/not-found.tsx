import Link from 'next/link';
import { ArrowLeft, FolderGit2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-sm font-semibold text-muted-foreground">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Không tìm thấy trang
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        Đường dẫn bạn truy cập không tồn tại hoặc nội dung đã được di chuyển.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild className="cursor-pointer">
          <Link href="/">
            <ArrowLeft className="size-4" />
            Về trang chủ
          </Link>
        </Button>
        <Button asChild variant="outline" className="cursor-pointer">
          <Link href="/projects">
            <FolderGit2 className="size-4" />
            Xem dự án
          </Link>
        </Button>
      </div>
    </main>
  );
}
