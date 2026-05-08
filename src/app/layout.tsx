import type { Metadata } from 'next';
import './globals.css';
import NavBar from '@/components/NavBar';
import Providers from '@/components/Providers';

export const metadata: Metadata = {
  title: 'TailwindDuel — Match the Design, Win the Class',
  description:
    'A daily CSS challenge game where you match target designs using only Tailwind CSS classes. Compete, score, and climb the leaderboard.',
  keywords: ['tailwind', 'css', 'challenge', 'game', 'duel', 'coding'],
  openGraph: {
    title: 'TailwindDuel',
    description: 'Daily Tailwind CSS challenges. Match the design. Win the class.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary">
        <Providers>
          <NavBar />
          <main className="flex-1 pt-14">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
