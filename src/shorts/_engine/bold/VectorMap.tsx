import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { WORLD, ZREF, type Cam, type View } from "./maptiler";

/**
 * "Bold" map engine, part 3: a MapLibre vector map that follows our Mercator camera, as a
 * drop-in for <TileLayer>. Lines and labels are re-drawn every frame at the exact zoom
 * (MapTiler's way), so there are no tile-level jumps. Data: OpenFreeMap (OpenStreetMap,
 * no key, no quota) + AWS terrain; the look lives in public/mapstyle/atlas-topo.json.
 * Needs WebGL: render with --gl=angle --concurrency=1 (GPU-less CI runners are slow).
 * Credit required on screen: "© OpenMapTiles © OpenStreetMap contributors" (<MapCredit>).
 */

/** Vector looks: style id → style file in public/mapstyle. */
export const VECTOR_STYLES: Record<string, { file: string; credit: string }> = {
  "atlas-vector": { file: "mapstyle/atlas-topo.json", credit: "© OpenMapTiles © OpenStreetMap contributors" },
  "atlas-satellite": { file: "mapstyle/atlas-satellite.json", credit: "Imagery: NASA Blue Marble" },
};
export const isVectorStyle = (style: string) => style in VECTOR_STYLES;

/** Our Mercator camera (world px at ZREF, 512 px tiles) → MapLibre centre/zoom. */
export const camToMapLibre = (cam: Cam) => {
  const lng = (cam.x / WORLD) * 360 - 180;
  const lat = (Math.atan(Math.sinh(Math.PI * (1 - (2 * cam.y) / WORLD))) * 180) / Math.PI;
  return { center: [lng, lat] as [number, number], zoom: ZREF + Math.log2(cam.s) };
};

const loadStyle = async (url: string) => {
  const res = await fetch(url);
  const text = await res.text();
  return JSON.parse(text.replaceAll("{STATIC}", staticFile("/"))) as maplibregl.StyleSpecification;
};

export const VectorMap: React.FC<{ cam: Cam; view: View; style?: string; styleFile?: string }> = ({ cam, view, style = "atlas-vector", styleFile = VECTOR_STYLES[style]?.file ?? VECTOR_STYLES["atlas-vector"].file }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<maplibregl.Map | null>(null);
  const f = useCurrentFrame();
  const [loadHandle] = useState(() => delayRender("Loading vector map", { timeoutInMilliseconds: 120000 }));
  const first = useRef(cam);

  useEffect(() => {
    if (!ref.current) return;
    let m: maplibregl.Map | undefined;
    loadStyle(staticFile(styleFile)).then((style) => {
      if (!ref.current) return;
      const c = camToMapLibre(first.current);
      m = new maplibregl.Map({
        container: ref.current,
        style,
        center: c.center,
        zoom: c.zoom,
        interactive: false,
        attributionControl: false,
        fadeDuration: 0,
        canvasContextAttributes: { preserveDrawingBuffer: true },
      });
      m.on("error", (e) => console.error("[VectorMap] map error", e?.error?.message ?? e));
      const mm = m;
      m.on("load", () => mm.once("idle", () => { setMap(mm); continueRender(loadHandle); }));
    });
  }, [loadHandle, styleFile]);

  useEffect(() => {
    if (!map) return;
    const h = delayRender("Updating vector map frame", { timeoutInMilliseconds: 120000 });
    map.jumpTo(camToMapLibre(cam));
    map.once("idle", () => continueRender(h));
    map.triggerRepaint();
  }, [f, map, cam.x, cam.y, cam.s]); // eslint-disable-line react-hooks/exhaustive-deps

  // The map div is centred on the camera centre (view.cx, view.cy), like TileLayer's maths.
  return <div ref={ref} style={{ position: "absolute", left: view.cx - view.w / 2, top: 0, width: view.w, height: 2 * view.cy }} />;
};

/** Data credit for the vector map (text only; no logo needed). */
export const MapCredit: React.FC<{ bottom?: number; fontFamily?: string; style?: string }> = ({ bottom = 30, fontFamily, style = "atlas-vector" }) => (
  <div style={{ position: "absolute", left: 30, bottom, fontFamily, fontWeight: 700, fontSize: 20, color: "#FFF", background: "rgba(0,0,0,0.55)", borderRadius: 6, padding: "4px 10px" }}>
    {VECTOR_STYLES[style]?.credit ?? VECTOR_STYLES["atlas-vector"].credit}
  </div>
);

/** A still for checking the style anywhere (Studio: Test-Styles → VectorMapCheck). */
export const VectorMapCheck: React.FC<{ lng: number; lat: number; zoom: number; styleFile?: string }> = ({ lng, lat, zoom, styleFile }) => {
  const s = Math.sin((lat * Math.PI) / 180);
  const cam: Cam = { x: ((lng + 180) / 360) * WORLD, y: (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * WORLD, s: 2 ** (zoom - ZREF) };
  const view: View = { w: 1080, h: 1920, cx: 540, cy: 960 };
  return (
    <div style={{ position: "absolute", inset: 0, background: "#68A5C3", overflow: "hidden" }}>
      <VectorMap cam={cam} view={view} styleFile={styleFile} />
      <MapCredit />
    </div>
  );
};
