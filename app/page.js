import Image from 'next/image';
import { Sparkles, Camera, Wine } from 'lucide-react';
import { EVENT } from '@/lib/event';
import Splash from '@/components/Splash';
import Reveal from '@/components/Reveal';
import VisitorTracker from '@/components/VisitorTracker';
import TableBadge from '@/components/TableBadge';
import HeroBackdrop from '@/components/HeroBackdrop';
import SectionBackdrop from '@/components/SectionBackdrop';
import MotionEngine from '@/components/MotionEngine';
import MenuSection from '@/components/MenuSection';
import Feedback from '@/components/Feedback';
import Gallery from '@/components/Gallery';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <Splash />
      <VisitorTracker />
      <MotionEngine />

      <section id="hero" className={`${styles.section} ${styles.hero}`}>
        <HeroBackdrop />
        <Sparkles className={styles.fw1} size={42} strokeWidth={1.5} aria-hidden="true" />
        <Sparkles className={styles.fw2} size={42} strokeWidth={1.5} aria-hidden="true" />
        <Reveal className={styles.heroInner}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.2rem', flexWrap: 'wrap', marginTop: '-6.5rem' }}>
            <Image className={styles.logo} src="/images/logo-kiki-noir.png" alt={`${EVENT.caterer} – ${EVENT.catererTagline}`} width={642} height={757} priority />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-mifa-noir.png" alt="MIFA - Ministère des Familles" style={{ width: 'clamp(115px, 32vw, 175px)', height: 'auto', mixBlendMode: 'multiply' }} />
          </div>
          <TableBadge />
          <p className={styles.boxed}><em>Dîner</em> DES COUPLES</p>
          <h1 className={styles.name}>11 Décembre 2026</h1>
          <a href={EVENT.catererLink} target="_blank" rel="noopener noreferrer" className={styles.gold} style={{ borderRadius: 999, textDecoration: 'none', marginTop: '.7rem', padding: '.65rem 1.6rem', fontSize: '1.15rem' }}>Découvrir Kiki</a>
          <a href="#menu" className={styles.cta}>Découvrir le menu ↓</a>
        </Reveal>
      </section>

      <MenuSection />

      <section id="avis" className={`${styles.section} ${styles.light}`}>
        <SectionBackdrop />
        <Sparkles className={styles.fw1} size={34} strokeWidth={1.5} aria-hidden="true" />
        <Sparkles className={styles.fw2} size={34} strokeWidth={1.5} aria-hidden="true" />
        <Reveal className={styles.wrap} style={{ position: 'relative', zIndex: 2 }}>
          <h2 className={styles.h2}>Votre avis</h2>
          <div data-tilt><Feedback /></div>
        </Reveal>
      </section>

      <section id="galerie" className={`${styles.section} ${styles.light}`}>
        <SectionBackdrop />
        <Sparkles className={styles.fw1} size={34} strokeWidth={1.5} aria-hidden="true" />
        <Sparkles className={styles.fw2} size={34} strokeWidth={1.5} aria-hidden="true" />
        <Reveal className={styles.wrap} style={{ position: 'relative', zIndex: 2, maxWidth: 'min(94vw, 1080px)' }}>
          <span className={styles.galleryIcon} aria-hidden="true"><Camera size={36} strokeWidth={1.6} /></span>
          <h2 className={styles.h2}>Livre d&apos;or photo</h2>
          <p className={styles.gallerySub}>Revivez les meilleurs moments. Touchez une photo pour l&apos;agrandir.</p>
          <Gallery />
        </Reveal>
      </section>

      <footer className={styles.footer}><Wine size={16} strokeWidth={1.8} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 6 }} aria-hidden="true" /> Dîner des Couples · MIFA 2026 · 11 Décembre 2026 · {EVENT.caterer}</footer>
    </main>
  );
}
