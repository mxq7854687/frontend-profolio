import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  LinearFilter,
  Mesh,
  PlaneGeometry,
  SRGBColorSpace,
  ShaderMaterial,
  Texture,
  TextureLoader,
  Vector2,
} from "three";
import { listings } from "../listings";
import { useMediaLayer, type HoverState } from "../mediaLayer";
import type { RefObject } from "react";
import styles from "./Stage.module.css";

const vertexShader = `
uniform float uTime;
uniform float uHover;
uniform vec2 uPointer;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec3 pos = position;
  float idle = sin((uv.x * 7.0 + uv.y * 5.0) + uTime * 1.4) * 18.0;
  float dist = distance(uv, uPointer);
  float bulge = smoothstep(0.55, 0.0, dist) * uHover * 64.0;
  pos.z += idle * (0.45 + uHover * 1.1) + bulge;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const fragmentShader = `
uniform sampler2D uMap;
uniform float uHover;
uniform vec2 uPointer;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  vec2 dir = uv - uPointer;
  float dist = distance(uv, uPointer);
  uv += dir * uHover * 0.08 * smoothstep(0.55, 0.0, dist);
  gl_FragColor = texture2D(uMap, uv);
}
`;

const geometry = new PlaneGeometry(1, 1, 16, 16);

function useListingTextures() {
  const [maps, setMaps] = useState<Record<string, Texture>>({});

  useEffect(() => {
    const loader = new TextureLoader();
    let cancelled = false;
    const loaded: Texture[] = [];

    listings.forEach((listing) => {
      loader.load(
        listing.image,
        (texture) => {
          if (cancelled) {
            texture.dispose();
            return;
          }
          texture.colorSpace = SRGBColorSpace;
          texture.minFilter = LinearFilter;
          texture.magFilter = LinearFilter;
          texture.generateMipmaps = false;
          texture.needsUpdate = true;
          loaded.push(texture);
          setMaps((prev) => ({ ...prev, [listing.id]: texture }));
        },
      );
    });

    return () => {
      cancelled = true;
      loaded.forEach((texture) => texture.dispose());
    };
  }, []);

  return maps;
}

function CardPlane({
  id,
  texture,
  hoverRef,
  slots,
}: {
  id: string;
  texture: Texture;
  hoverRef: RefObject<HoverState>;
  slots: Map<string, HTMLElement>;
}) {
  const mesh = useRef<Mesh>(null);
  const material = useRef<ShaderMaterial>(null);
  const hoverAmount = useRef(0);
  const { size } = useThree();
  const uniforms = useMemo(
    () => ({
      uMap: { value: texture },
      uTime: { value: 0 },
      uHover: { value: 0 },
      uPointer: { value: new Vector2(0.5, 0.5) },
    }),
    [texture],
  );

  useFrame((_, delta) => {
    const node = mesh.current;
    const mat = material.current;
    const el = slots.get(id);
    if (!node || !mat) {
      return;
    }
    if (!el) {
      node.visible = false;
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) {
      node.visible = false;
      return;
    }
    node.visible = true;
    node.position.set(
      rect.left + rect.width / 2 - size.width / 2,
      -(rect.top + rect.height / 2 - size.height / 2),
      0,
    );
    node.scale.set(rect.width, rect.height, 1);
    const hover = hoverRef.current;
    const target = hover.id === id ? 1 : 0;
    hoverAmount.current += (target - hoverAmount.current) * Math.min(1, delta * 8);
    mat.uniforms.uHover.value = hoverAmount.current;
    mat.uniforms.uTime.value += delta;
    if (hover.id === id) {
      mat.uniforms.uPointer.value.set(hover.x, hover.y);
    }
  });

  return (
    <mesh ref={mesh} geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        toneMapped={false}
      />
    </mesh>
  );
}

function CardPlanes({
  hoverRef,
  slots,
  setReady,
}: {
  hoverRef: RefObject<HoverState>;
  slots: Map<string, HTMLElement>;
  setReady: (next: boolean) => void;
}) {
  const maps = useListingTextures();
  const loaded = Object.keys(maps).length === listings.length;

  useEffect(() => {
    setReady(loaded);
    return () => setReady(false);
  }, [loaded, setReady]);

  return (
    <>
      {listings.map((listing) => {
        const texture = maps[listing.id];
        if (!texture) {
          return null;
        }
        return (
          <CardPlane
            key={listing.id}
            id={listing.id}
            texture={texture}
            hoverRef={hoverRef}
            slots={slots}
          />
        );
      })}
    </>
  );
}

type StageProps = {
  reduced: boolean;
};

export function Stage({ reduced }: StageProps) {
  const { hoverRef, setReady, slots } = useMediaLayer();

  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.fallback} />
      {reduced ? null : (
        <Canvas
          className={styles.canvas}
          style={{ position: "absolute", inset: 0, zIndex: 1 }}
          orthographic
          camera={{ position: [0, 0, 200], near: 0.1, far: 1000, zoom: 1 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
        >
          <CardPlanes hoverRef={hoverRef} slots={slots} setReady={setReady} />
        </Canvas>
      )}
    </div>
  );
}
