## Luật dự án

1. **Cấm tuyệt đối Pages Router cũ**:
   - Toàn bộ ứng dụng dùng **Next.js App Router (`app/`)**.
   - **Không tạo hoặc sử dụng** thư mục `pages/`, `pages/_app.*`, `pages/_document.*`, `getStaticProps`, `getServerSideProps`, `getInitialProps`, `next/router`, hay `next/head`.
   - Điều hướng và đọc trạng thái URL ở client chỉ dùng `next/link` và `next/navigation` (`useRouter`, `usePathname`, `useSearchParams`, `notFound`).
   - File điều phối request ở biên dùng quy ước `proxy.ts` của Next.js 16 (không dùng `middleware.ts`).

2. **Định tuyến song ngữ `app/[lang]/` & Async `params`**:
   - Mọi trang công khai nằm dưới `app/[lang]/` (`vi`, `en`).
   - Mọi `layout.tsx`, `page.tsx`, `generateMetadata`, và `opengraph-image.tsx` bắt buộc phải `await params` trước khi truy cập `lang` hoặc `slug`.
   - Route động `app/[lang]/projects/[slug]/page.tsx` dùng `export const dynamicParams = false` kết hợp kiểm tra slug trong `proxy.ts` để slug không hợp lệ trả đúng HTTP `404` (không trả `200`).

3. **Ranh giới Server / Client Component (`'use client'`)**:
   - **Tuyệt đối không** đặt `'use client'` ở `layout.tsx` hoặc bất kỳ file `page.tsx` nào.
   - Chỉ tách `'use client'` xuống component con/lá nhỏ nhất cần React state, lifecycle hooks, event trình duyệt (`clipboard`, `window.print`, scroll), `<canvas>`, hoặc Radix Dialog/popover.
   - Ưu tiên truyền JSX/ReactNode đã render ở Server qua `children` hoặc `items` (ví dụ `ProjectsBrowser` nhận card đã render từ Server Component `ProjectsPage`).

4. **Cấu hình Next.js, Tailwind v4 & Caching**:
   - Không bật `cacheComponents: true` hoặc `partialPrefetching: true` trong `next.config.ts`; không sử dụng `'use cache'`, `cacheLife`, `cacheTag`, hay `export const instant`.
   - Dùng Tailwind CSS v4 (`@theme` trong `app/globals.css`, không tạo `tailwind.config.js`) và lint bằng `eslint` (không dùng `next lint`).
   - Dùng `fetch(..., { next: { revalidate, tags } })` cho dữ liệu revalidate định kỳ (như GitHub repositories trong `lib/github.ts`).

5. **UI Primitives, Theme & Ảnh**:
   - UI primitives sử dụng `shadcn/ui` bản Radix (`style: "radix-nova"`, package `radix-ui`, cài qua `npx shadcn@latest` thay vì `npx shadcn-ui@latest`) tại `components/ui/`, không tự viết tay thay thế Dialog/Button/Card.
   - Dark Mode sử dụng `next-themes` (`ThemeProvider` & `useTheme`) với `suppressHydrationWarning` trên thẻ `<html>`.
   - Toàn bộ ảnh hiển thị dùng `next/image` và luôn khai báo `width`/`height` hoặc `fill` kèm `sizes`; không dùng thẻ `<img>` thuần.

6. **TypeScript, Cấu trúc :
   - Bật `strict: true`; không lạm dụng kiểu `any`.
   - Luôn ghi chép các thay đổi kiến trúc do AI hỗ trợ vào `AI_LOG.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
