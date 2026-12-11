import { Great_Vibes, Barlow, Barlow_Condensed } from 'next/font/google';
import './globals.css';

const script = Great_Vibes({ weight: '400', subsets: ['latin'], variable: '--font-script' });
const body = Barlow({ weight: ['300', '400', '500', '600'], subsets: ['latin'], variable: '--font-body' });
const display = Barlow_Condensed({ weight: ['600', '700', '800'], subsets: ['latin'], variable: '--font-display' });

export const metadata = {
  title: 'Dîner des Couples – MIFA 2026 | Kiki Traiteur',
  description: "Le menu, le livre d'or et les avis du Dîner des Couples – MIFA 2026 (11 Décembre 2026) – Kiki Traiteur.",
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#a64b2a' };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${script.variable} ${body.variable} ${display.variable}`}>{children}</body>
    </html>
  );
}
