import type { Metadata } from 'next';
import { Noto_Sans_KR } from 'next/font/google';
import './globals.css';

const notoSansKR = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-noto',
});

export const metadata: Metadata = {
  title: '서율이의 오답노트',
  description: '문제 사진을 올리면 AI가 유사 문제를 만들어줘요!',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={notoSansKR.variable}>
      <body className="min-h-screen" style={{ background: '#e0f2fe' }}>
        {children}
      </body>
    </html>
  );
}
