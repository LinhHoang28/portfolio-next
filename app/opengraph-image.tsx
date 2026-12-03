import { ImageResponse } from 'next/og';

export const alt = 'Portfolio cá nhân';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#0a0a0a',
          color: '#fafafa',
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 700, marginBottom: 20 }}>
          Portfolio cá nhân
        </div>
        <div style={{ fontSize: 32, color: '#a1a1aa' }}>
          Giới thiệu bản thân và các dự án Web / Next.js
        </div>
      </div>
    ),
    { ...size },
  );
}
