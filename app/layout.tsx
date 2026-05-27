import type { Metadata } from 'next';
import { Newsreader, Instrument_Sans, JetBrains_Mono, Bricolage_Grotesque } from 'next/font/google';
import './globals.css';

const newsreader = Newsreader({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-newsreader',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-instrument',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const bricolage = Bricolage_Grotesque({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-bricolage',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'shrani-avtodom.si — Varna hramba avtodomov in prikolic v Domžalah',
  description:
    'Ograjeno, osvetljeno parkirišče z videonadzorom in 24/7 dostopom. Podrečje 60, Domžale — 1 km od avtocestnega priključka.',
  metadataBase: new URL('https://shrani-avtodom.si'),
  openGraph: {
    title: 'shrani-avtodom.si — Varna hramba avtodomov',
    description: 'Varna hramba avtodomov in počitniških prikolic v Podrečju pri Domžalah.',
    url: 'https://shrani-avtodom.si',
    siteName: 'shrani-avtodom.si',
    locale: 'sl_SI',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="sl"
      className={`${newsreader.variable} ${instrumentSans.variable} ${jetbrainsMono.variable} ${bricolage.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
