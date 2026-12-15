import styles from "./Chrome.module.css";

type View = "market" | "about";

type ChromeProps = {
  view: View;
  onView: (view: View) => void;
};

export function Chrome({ view, onView }: ChromeProps) {
  return (
    <>
      <a className={styles.skip} href="#main">
        Skip to market
      </a>
      <header className={styles.header}>
        <p className={styles.mark}>Hall</p>
        <p className={styles.place}>Hong Kong</p>
      </header>
      <nav className={styles.dock} aria-label="Site">
        <button
          type="button"
          aria-current={view === "market" ? "page" : undefined}
          onClick={() => onView("market")}
        >
          Market
        </button>
        <button
          type="button"
          aria-current={view === "about" ? "page" : undefined}
          onClick={() => onView("about")}
        >
          About
        </button>
      </nav>
    </>
  );
}
