import type { Metadata } from 'next';
import { ClientLayout } from '@/app/components/ClientLayout';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: 'Nandin Tea - Цайны дэлгүүр',
  description:
    'Nandin Tea — Нандин бүхнийг бэлэглэе! Сонгодог болон онцгой цай, бэлгийн багц. Парк Од молл, 3 давхар.',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="mn">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
