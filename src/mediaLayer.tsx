import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

export type HoverState = {
  id: string | null;
  x: number;
  y: number;
};

type MediaLayerValue = {
  active: boolean;
  ready: boolean;
  hoverRef: RefObject<HoverState>;
  register: (id: string, el: HTMLElement | null) => void;
  setHover: (next: HoverState) => void;
  setReady: (next: boolean) => void;
  slots: Map<string, HTMLElement>;
};

const MediaLayerContext = createContext<MediaLayerValue | null>(null);

export function MediaLayerProvider({
  active,
  children,
}: {
  active: boolean;
  children: ReactNode;
}) {
  const slots = useRef(new Map<string, HTMLElement>());
  const hoverRef = useRef<HoverState>({ id: null, x: 0.5, y: 0.5 });
  const [ready, setReady] = useState(false);
  const [, bump] = useState(0);

  const register = useCallback((id: string, el: HTMLElement | null) => {
    if (el) {
      slots.current.set(id, el);
    } else {
      slots.current.delete(id);
    }
    bump((value) => value + 1);
  }, []);

  const setHover = useCallback((next: HoverState) => {
    hoverRef.current = next;
  }, []);

  const value = useMemo(
    () => ({
      active,
      ready,
      hoverRef,
      register,
      setHover,
      setReady,
      slots: slots.current,
    }),
    [active, ready, register, setHover],
  );

  return <MediaLayerContext.Provider value={value}>{children}</MediaLayerContext.Provider>;
}

export function useMediaLayer(): MediaLayerValue {
  const context = useContext(MediaLayerContext);
  if (!context) {
    throw new Error("useMediaLayer must be used inside MediaLayerProvider");
  }
  return context;
}
