import Image from 'next/image';
import { Sparkles, Camera, Wine } from 'lucide-react';
import { EVENT } from '@/lib/event';
import Splash from '@/components/Splash';
import Reveal from '@/components/Reveal';
import VisitorTracker from '@/components/VisitorTracker';
import TableBadge from '@/components/TableBadge';
import HeroBackdrop from '@/components/HeroBackdrop';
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
          <Image className={styles.logo} src="/images/logo-kiki-noir.png" alt={`${EVENT.caterer} – ${EVENT.catererTagline}`} width={642} height={757} priority />
          <TableBadge />
          <p className={styles.boxed}><em>Dîner</em> D&apos;ANNIVERSAIRE</p>
          <p className={styles.mme}>Mme</p>
          <h1 className={styles.name}>Kadja Mireille</h1>
          <p className={styles.ribbon}>
            <span className={styles.sixty}>{EVENT.age}<i>Ans</i></span>
            <span className={styles.gold}>{EVENT.tagline}</span>
          </p>
          <a href="#menu" className={styles.cta}>Découvrir le menu ↓</a>
        </Reveal>
      </section>

      <MenuSection />

      <section id="avis" className={`${styles.section} ${styles.light}`}>
        <Reveal className={styles.wrap}>
          <h2 className={styles.h2}>Votre avis</h2>
          <div data-tilt><Feedback /></div>
        </Reveal>
      </section>

      <section id="galerie" className={`${styles.section} ${styles.light}`}>
        <Reveal className={styles.wrap}>
          <span className={styles.galleryIcon} aria-hidden="true"><Camera size={36} strokeWidth={1.6} /></span>
          <h2 className={styles.h2}>Livre d&apos;or photo</h2>
          <p className={styles.gallerySub}>Revivez les meilleurs moments. Touchez une photo pour l&apos;agrandir.</p>
          <Gallery />
        </Reveal>
      </section>

      <section id="partner" className={`${styles.section} ${styles.partner}`}>
        <Reveal className={styles.partnerInner}>
          <Image className={styles.logoPartner} src="/images/logo-kiki-blanc.png" alt={`${EVENT.caterer} – ${EVENT.catererTagline}`} width={642} height={757} />
          <div className={styles.menuPic} data-tilt>
            <Image src="/images/table-design.jpg" alt="Cartes de table et menu du dîner" width={1080} height={1080} sizes="(max-width: 700px) 90vw, 420px" />
          </div>
          <a className={styles.btn} href={EVENT.catererLink} target="_blank" rel="noopener noreferrer">Découvrir notre carte</a>
        </Reveal>
      </section>

      <footer className={styles.footer}><Wine size={16} strokeWidth={1.8} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 6 }} aria-hidden="true" /> 60 ans · Une Vie en OR · {EVENT.caterer}</footer>
    </main>
  );
}
