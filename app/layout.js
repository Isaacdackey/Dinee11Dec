import { Great_Vibes, Barlow, Barlow_Condensed } from 'next/font/google';
import './globals.css';

const script = Great_Vibes({ weight: '400', subsets: ['latin'], variable: '--font-script' });
const body = Barlow({ weight: ['300', '400', '500', '600'], subsets: ['latin'], variable: '--font-body' });
const display = Barlow_Condensed({ weight: ['600', '700', '800'], subsets: ['latin'], variable: '--font-display' });

export const metadata = {
  title: "Dîner d'Anniversaire – Mme Kadja Mireille | 60 ans, Une Vie en OR",
  description: "Le menu, le livre d'or et les avis du dîner d'anniversaire des 60 ans de Mme Kadja Mireille – Kiki Traiteur.",
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0b5d3b' };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${script.variable} ${body.variable} ${display.variable}`}>{children}</body>
    </html>
  );
}
