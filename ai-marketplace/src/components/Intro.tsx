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

  useEffect(() => {
    if (reduced) {
      onDone();
      return;
    }
    const node = root.current;
    if (!node) {
      return;
    }
    const tween = gsap.to(node, {
      opacity: 0,
      duration: 0.7,
      delay: 1,
      ease: "hallOut",
      onComplete: onDone,
    });
    return () => {
      tween.kill();
    };
  }, [onDone, reduced]);

  return (
    <button ref={root} className={styles.intro} type="button" onClick={onDone}>
      <span className={styles.mark}>Hall</span>
      <span className={styles.line}>AI marketplace</span>
    </button>
  );
}
