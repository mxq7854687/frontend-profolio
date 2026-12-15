import { useCallback, useState } from "react";
import { About } from "./components/About";
import { Chrome } from "./components/Chrome";
import { Detail } from "./components/Detail";
import { Intro } from "./components/Intro";
import { Market } from "./components/Market";
import { Stage } from "./components/Stage";
import { useLenis, useReducedMotion } from "./hooks";
import type { Listing } from "./listings";
import { MediaLayerProvider } from "./mediaLayer";

type View = "market" | "about";

export function App() {
  const reduced = useReducedMotion();
  useLenis(reduced);
  const [view, setView] = useState<View>("market");
  const [selected, setSelected] = useState<Listing | null>(null);
  const [intro, setIntro] = useState(
    () =>
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      sessionStorage.getItem("hall-intro") !== "done",
  );

  const finishIntro = useCallback(() => {
    sessionStorage.setItem("hall-intro", "done");
    setIntro(false);
  }, []);

  function go(next: View) {
    setView(next);
    if (next === "about") {
      setSelected(null);
    }
  }

  return (
    <MediaLayerProvider active={!reduced}>
      {intro ? <Intro reduced={reduced} onDone={finishIntro} /> : null}
      <Stage reduced={reduced} />
      <Chrome view={view} onView={go} />
      <main id="main">
        {view === "market" && !selected ? <Market onOpen={setSelected} /> : null}
        {view === "market" && selected ? (
          <Detail listing={selected} onBack={() => setSelected(null)} />
        ) : null}
        {view === "about" ? <About /> : null}
      </main>
    </MediaLayerProvider>
  );
}
