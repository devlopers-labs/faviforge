import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Slider, Switch } from "./controls";
import { buildLayers, svgToDataUrl, wrapSvg, type BuilderConfig, type LayerId } from "./engine";

const rest = { x: -14, y: 26 };
const limit = (value: number) => Math.min(70, Math.max(-70, value));

/** The icon as a stack of its layers in CSS 3D. Drag, or use the arrow keys, to turn it. */
export function Stage({
  config,
  imageUrl,
  fontCss,
  name,
  onEditLayer,
}: {
  config: BuilderConfig;
  imageUrl: string | null;
  fontCss: string;
  name: string;
  onEditLayer: (layer: LayerId) => void;
}) {
  const [turn, setTurn] = useState(rest);
  const [gap, setGap] = useState(18);
  const [spin, setSpin] = useState(false);
  const [dragging, setDragging] = useState(false);
  const last = useRef({ x: 0, y: 0 });

  const layers = useMemo(() => {
    const { defs, layers: built } = buildLayers(config, imageUrl, fontCss);
    return built.map((layer) => ({ ...layer, url: svgToDataUrl(wrapSvg(config, defs + layer.markup)) }));
  }, [config, imageUrl, fontCss]);

  useEffect(() => {
    if (!spin || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let previous = performance.now();
    const tick = (now: number) => {
      const elapsed = now - previous;
      previous = now;
      setTurn((current) => ({ x: current.x, y: ((current.y + elapsed * 0.03 + 180) % 360) - 180 }));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [spin]);

  const start = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    last.current = { x: event.clientX, y: event.clientY };
    setDragging(true);
    setSpin(false);
  };

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const dx = event.clientX - last.current.x;
    const dy = event.clientY - last.current.y;
    last.current = { x: event.clientX, y: event.clientY };
    setTurn((current) => ({ x: limit(current.x - dy * 0.5), y: limit(current.y + dx * 0.5) }));
  };

  const key = (event: KeyboardEvent) => {
    const step = { ArrowLeft: [0, -10], ArrowRight: [0, 10], ArrowUp: [10, 0], ArrowDown: [-10, 0] }[event.key];
    if (step) {
      event.preventDefault();
      setSpin(false);
      setTurn((current) => ({ x: limit(current.x + step[0]), y: limit(current.y + step[1]) }));
    } else if (event.key === "Home") {
      event.preventDefault();
      setTurn(rest);
    }
  };

  return (
    <div className="space-y-3">
      <div
        role="application"
        tabIndex={0}
        aria-label={`3D view of ${name}. Drag or use the arrow keys to turn it. Press Home to reset.`}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onLostPointerCapture={() => setDragging(false)}
        onKeyDown={key}
        className="checker relative grid aspect-square w-full cursor-grab touch-pan-y select-none place-items-center overflow-hidden rounded-lg border border-line active:cursor-grabbing"
        style={{ perspective: "900px" }}
      >
        <div
          className="relative size-[68%] [transform-style:preserve-3d]"
          style={{ transform: `rotateX(${turn.x}deg) rotateY(${turn.y}deg)`, transition: dragging || spin ? "none" : "transform 200ms ease-out" }}
        >
          {layers.map((layer, index) => (
            <img
              key={layer.id}
              src={layer.url}
              alt=""
              width={512}
              height={512}
              draggable={false}
              className="pointer-events-none absolute inset-0 size-full [transition:transform_200ms_ease-out]"
              style={{ transform: `translateZ(${(index - (layers.length - 1) / 2) * (gap + 1)}px)` }}
            />
          ))}
        </div>
        <span className="pointer-events-none absolute bottom-2 left-2 rounded-sm bg-panel px-2 py-1 text-xs text-muted">Drag to turn</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => { setSpin(false); setTurn({ x: 0, y: 0 }); setGap(0); }} className="btn">
          Flat view
        </button>
        <button type="button" onClick={() => { setSpin(false); setTurn(rest); setGap(18); }} className="btn">
          Reset view
        </button>
        <div className="min-w-36 flex-1 pl-2">
          <Switch label="Auto-rotate" checked={spin} onChange={setSpin} />
        </div>
      </div>
      <Slider label="Pull layers apart" min={0} max={60} value={gap} onChange={setGap} />
      <div>
        <p className="mb-1.5 text-sm text-muted">Edit a layer</p>
        <div className="flex flex-wrap gap-1.5">
          {layers.map((layer) => (
            <button key={layer.id} type="button" onClick={() => onEditLayer(layer.id)} className="btn">
              {layer.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
