"use client";

import Link from "next/link";
import ProjectDirectory from "./components/ProjectDirectory";
import styles from "./home.module.css";

export default function HomePage() {
  return (
    <main className={`${styles.home} ls-admin-theme`}>
      <section id="partner-lockers" className={styles.collections} aria-label="Project collections">
        <header className={styles.intro}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}><span className={styles.eyebrowLine} /> DIGITAL ART, MADE PERSONAL</span>
            <h1>Your NFTs.<br /><span>Your screen.</span></h1>
            <p>Turn the art you own into custom wallpapers for your phone, tablet, and desktop.</p>
          </div>
          <div className={styles.founderPanel}>
            <span className={styles.founderLabel}>FOR COLLECTION CREATORS</span>
            <strong>Bring your collection to life.</strong>
            <Link href="/studio" className={styles.studioLink}>Explore Creator Studio <span aria-hidden="true">↗</span></Link>
          </div>
        </header>
        <ProjectDirectory hideRetrograve showSearch={false} />
      </section>
    </main>
  );
}
