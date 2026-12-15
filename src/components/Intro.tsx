import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { useEffect, useRef } from "react";
import styles from "./Intro.module.css";

gsap.registerPlugin(CustomEase);
CustomEase.create("hallOut", "M0,0 C0.16,1 0.3,1 1,1");

type IntroProps = {
  reduced: boolean;
  onDone: () => void;
};

export function Intro({ reduced, onDone }: IntroProps) {
  const root = useRef<HTMLButtonElement>(null);
  const left = useRef<HTMLSpanElement>(null);
  const right = useRef<HTMLSpanElement>(null);
  const leftWord = useRef<HTMLSpanElement>(null);
  const rightWord = useRef<HTMLSpanElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const skipTweens = useRef<gsap.core.Tween[]>([]);
  const finished = useRef(false);

  useEffect(() => {
    if (reduced) {
      onDone();
      return;
    }

    const rootNode = root.current;
    const leftNode = left.current;
    const rightNode = right.current;
    const leftWordNode = leftWord.current;
    const rightWordNode = rightWord.current;
    if (
      !rootNode ||
      !leftNode ||
      !rightNode ||
      !leftWordNode ||
      !rightWordNode
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set([leftWordNode, rightWordNode], { opacity: 0 });
      const tl = gsap.timeline({
        onComplete: () => {
          if (finished.current) {
            return;
          }
          finished.current = true;
          onDone();
        },
      });
      tl.to([leftWordNode, rightWordNode], {
        opacity: 1,
        duration: 0.55,
        ease: "hallOut",
      })
        .to({}, { duration: 0.75 })
        .to(
          leftNode,
          { xPercent: -100, duration: 0.95, ease: "hallOut" },
          "split",
        )
        .to(
          rightNode,
          { xPercent: 100, duration: 0.95, ease: "hallOut" },
          "split",
        )
        .to(
          leftWordNode,
          { x: "-55vw", duration: 0.95, ease: "hallOut" },
          "split",
        )
        .to(
          rightWordNode,
          { x: "55vw", duration: 0.95, ease: "hallOut" },
          "split",
        );
      timeline.current = tl;
    }, rootNode);

    return () => {
      timeline.current = null;
      skipTweens.current.forEach((tween) => tween.kill());
      skipTweens.current = [];
      ctx.revert();
    };
  }, [onDone, reduced]);

  function skip() {
    if (finished.current) {
      return;
    }
    const leftNode = left.current;
    const rightNode = right.current;
    const leftWordNode = leftWord.current;
    const rightWordNode = rightWord.current;
    timeline.current?.kill();
    timeline.current = null;
    if (!leftNode || !rightNode || !leftWordNode || !rightWordNode) {
      finished.current = true;
      onDone();
      return;
    }
    skipTweens.current = [
      gsap.to(leftNode, { xPercent: -100, duration: 0.45, ease: "hallOut" }),
      gsap.to(leftWordNode, { x: "-55vw", duration: 0.45, ease: "hallOut" }),
      gsap.to(rightWordNode, { x: "55vw", duration: 0.45, ease: "hallOut" }),
      gsap.to(rightNode, {
        xPercent: 100,
        duration: 0.45,
        ease: "hallOut",
        onComplete: () => {
          if (finished.current) {
            return;
          }
          finished.current = true;
          onDone();
        },
      }),
    ];
  }

  return (
    <button
      ref={root}
      className={styles.intro}
      type="button"
      aria-label="Skip intro"
      onClick={skip}
    >
      <span ref={left} className={styles.left} />
      <span ref={right} className={styles.right} />
      <span className={styles.line}>
        <span ref={leftWord} className={styles.word}>Your</span>
        <span ref={rightWord} className={styles.word}>AI Marketplace</span>
      </span>
    </button>
  );
}
