"use client";

import Link from "next/link";
import ProjectDirectory from "./components/ProjectDirectory";
import styles from "./home.module.css";

export default function HomePage() {
  return (
    <main className={`${styles.home} ls-admin-theme`}>
      <section id="partner-lockers" className={styles.collections} aria-label="Project collections">
        <header className={styles.intro}>
          <h1>Your NFTs. Your screen.</h1>
          <p>Turn your favorite NFTs into personalized wallpapers for your phone, tablet, and desktop.</p>
          <p className={styles.founderIntro}>Collection founder? Bring your project to LockScreened. <Link href="/studio">Explore Creator Studio →</Link></p>
        </header>
        <ProjectDirectory hideRetrograve showSearch={false} />
      </section>
    </main>
  );
}
