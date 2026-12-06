# Portfolio cá nhân (Next.js 16 + React 19)

Portfolio song ngữ Việt–Anh (`/vi`, `/en`) xây dựng bằng **Next.js 16.5 (App Router + Turbopack)**, **React 19.3**, **TypeScript** và **Tailwind CSS v4**.

## Lệnh thường dùng

```bash
npm run dev           # Chạy môi trường phát triển
npm run build         # Build production (Next.js Cache Components + PPR)
npm run lint          # Kiểm tra ESLint
npm run i18n:check    # Kiểm tra khớp khóa giữa vi.json và en.json
npm run content:check # Liệt kê các trường còn null hoặc còn TODO(...)
npm run cv:pdf        # Xuất PDF 1 trang A4 vào public/cv/ (khi next start đang chạy & đã cài playwright)
```

## Cấu trúc nội dung & cơ chế "thiếu thì ẩn"

Toàn bộ dữ liệu cá nhân, học vấn, kỹ năng, dự án và CV được quản lý tập trung tại `content/`:

- `null`: Chưa có dữ liệu thật → giao diện tự động ẩn mục tương ứng và `npm run content:check` sẽ báo để bạn bổ sung sau.
- `undefined` (bỏ trống trường): Không áp dụng cho mục đó → ẩn và không báo thiếu.
- Chuỗi chứa `TODO(...)`: Hiển thị trong môi trường phát triển (`npm run dev`), nhưng **tự động ẩn ở bản production (`NODE_ENV === 'production'`)** đối với các dự án chưa duyệt xong nội dung. Khi kiểm tra nghiêm ngặt trong CI, có thể chạy `STRICT_CONTENT=1 npm run content:check`.


## Biến môi trường & gửi liên hệ

Sao chép `.env.example` thành `.env.local` (không commit `.env.local` lên Git):

```bash
cp .env.example .env.local
```

- `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` (hoặc `CONTACT_WEBHOOK_URL`): Dùng để gửi email thực tế từ Server Action (`app/actions/contact.ts`) mà không làm lộ địa chỉ nhận ra client.
- **Cơ chế dự phòng (`mailto:`)**: Nếu chưa cấu hình khóa gửi thư trên server và `profile.email` có giá trị, form liên hệ tự động chuyển sang nút mở ứng dụng email với tiêu đề và nội dung điền sẵn.
- **Giới hạn chống spam**: Form kiểm tra honeypot, thời gian điền tối thiểu (2 giây) và rate limit theo IP trong bộ nhớ (`3 yêu cầu / 10 phút`). Lưu ý rằng bộ nhớ theo process không được chia sẻ giữa các instance serverless; nếu deploy quy mô lớn hãy thay bằng Redis/Upstash.

## Cờ tính năng (`content/site.ts`)

Các tính năng phụ trợ được bật/tắt tập trung qua `site.features`:

- `contact`, `lab`, `github`: Đang bật (`true`); khi đặt `false`, route trả `404` và mọi liên kết ở Header, Footer, Command Palette và `sitemap.xml` đều tự ẩn.
- `pointCloud`, `notes`, `testimonials`, `analytics`: Giữ `false` cho đến khi bổ sung dữ liệu thật.
