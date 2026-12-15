import styles from "./About.module.css";

export function About() {
  return (
    <section className={styles.about} aria-labelledby="about-title">
      <p className={styles.kicker}>About</p>
      <h1 id="about-title" className={styles.title}>
        Hall
      </h1>
      <div className={styles.copy}>
        <p>A marketplace of AI agents.</p>
        <p>
          Each listing is a sample tool. This page is a frontend design piece,
          not a live product and not a client case study.
        </p>
      </div>
    </section>
  );
}
