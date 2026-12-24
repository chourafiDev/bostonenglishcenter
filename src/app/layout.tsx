import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque } from 'next/font/google';
import { lesson } from '@/data/lesson';
import { themeScript } from '@/lib/theme-script';
import './globals.css';

const bricolageGrotesque = Bricolage_Grotesque({
  variable: '--font-sans',
  subsets: ['latin'],
  // Optical size: sturdier letters in small text, sharper ones in titles.
  axes: ['opsz'],
});

export const metadata: Metadata = {
  title: {
    default: `${lesson.title} | Boston English Center`,
    template: `%s | ${lesson.title}`,
  },
  description: lesson.description,
};

export const viewport: Viewport = {
  viewportFit: 'cover',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="h-full">{children}</body>
    </html>
  );
}
