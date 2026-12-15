import { useEffect, useState, type PointerEvent } from "react";
import { agents } from "./agents";
import { Visual } from "./Visual";

type View = "market" | "about";

export function App() {
  const [view, setView] = useState<View>("market");
  const [intro, setIntro] = useState(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    return sessionStorage.getItem("hall-intro") !== "done";
  });

  useEffect(() => {
    if (!intro) {
      return;
    }
    const timer = window.setTimeout(() => {
      sessionStorage.setItem("hall-intro", "done");
      setIntro(false);
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [intro]);

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    const node = event.currentTarget;
    const box = node.getBoundingClientRect();
    node.style.setProperty("--px", `${event.clientX - box.left}px`);
    node.style.setProperty("--py", `${event.clientY - box.top}px`);
  }

  return (
    <>
      {intro ? (
        <button className="intro" type="button" onClick={() => setIntro(false)}>
          <span className="intro-mark">Hall</span>
          <span className="intro-line">AI marketplace</span>
        </button>
      ) : null}
      <a className="skip" href="#main">
        Skip to market
      </a>
      <header className="chrome">
        <p className="mark">Hall</p>
        <p className="place">Hong Kong</p>
      </header>
      <main id="main">
        {view === "market" ? (
          <section className="stage" aria-label="Featured agents">
            {agents.map((agent) => (
              <button
                key={agent.id}
                type="button"
                className="tile"
                onPointerMove={onPointerMove}
              >
                <Visual id={agent.id} />
                <span className="tile-meta">
                  <span className="tile-tags">
                    {agent.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </span>
                  <span className="tile-name">{agent.name}</span>
                  <span className="tile-line">{agent.line}</span>
                </span>
              </button>
            ))}
          </section>
        ) : (
          <section className="about" aria-labelledby="about-title">
            <p className="about-kicker">About</p>
            <h1 id="about-title">Hall</h1>
            <div className="about-copy">
              <p>A marketplace of AI agents.</p>
              <p>
                Each listing is a tool that retrieves, reviews, or refuses. The
                work on this page is a frontend design piece, not a live
                product and not a client case study.
              </p>
            </div>
          </section>
        )}
      </main>
      <nav className="dock" aria-label="Site">
        <button
          type="button"
          aria-current={view === "market" ? "page" : undefined}
          onClick={() => setView("market")}
        >
          Market
        </button>
        <button
          type="button"
          aria-current={view === "about" ? "page" : undefined}
          onClick={() => setView("about")}
        >
          About
        </button>
      </nav>
    </>
  );
}
