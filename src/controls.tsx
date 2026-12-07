import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { cx, hexToRgb, rgbToHex } from "./engine";

export function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3 border-t border-line px-4 py-5 first:border-t-0">
      <h2 className="text-sm font-bold">{title}</h2>
      {children}
    </section>
  );
}

/** Arrow keys move between options in radio groups and tab lists. */
function rove(event: KeyboardEvent<HTMLElement>) {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
  const items = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"], [role="tab"]'));
  const index = items.indexOf(document.activeElement as HTMLButtonElement);
  if (index < 0) return;
  let next = index;
  if (step) next = (index + step + items.length) % items.length;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = items.length - 1;
  else return;
  event.preventDefault();
  items[next].focus();
  items[next].click();
}

export function Tiles<T extends string | number>({
  label,
  value,
  options,
  columns,
  onChange,
  render,
  hideLabel = false,
  compact = false,
}: {
  label: string;
  value: T;
  options: Array<[T, string]>;
  columns: number;
  onChange: (value: T) => void;
  render?: (value: T) => ReactNode;
  hideLabel?: boolean;
  compact?: boolean;
}) {
  const labelId = useId();
  const hasSelection = options.some(([key]) => key === value);
  return (
    <div>
      <div id={labelId} className={hideLabel ? "sr-only" : "mb-1.5 text-sm text-muted"}>
        {label}
      </div>
      <div role="radiogroup" aria-labelledby={labelId} onKeyDown={rove} className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {options.map(([key, text], index) => {
          const selected = key === value;
          return (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={compact ? text : undefined}
              tabIndex={selected || (!hasSelection && index === 0) ? 0 : -1}
              onClick={() => onChange(key)}
              className={cx("btn min-w-0 flex-col !gap-1", render ? "!px-1 !py-1.5" : "!px-1.5")}
            >
              {render?.(key)}
              {!compact && <span className={cx("max-w-full truncate", render && "text-[11px] leading-4 text-muted")}>{text}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Tabs<T extends string>({ value, tabs, onChange }: { value: T; tabs: Array<[T, string]>; onChange: (value: T) => void }) {
  return (
    <div role="tablist" aria-label="Setting groups" onKeyDown={rove} className="sticky top-0 z-10 grid grid-cols-4 gap-1.5 border-b border-line bg-panel p-3">
      {tabs.map(([key, label]) => (
        <button
          key={key}
          type="button"
          role="tab"
          id={`tab-${key}`}
          aria-selected={key === value}
          aria-controls="settings-panel"
          tabIndex={key === value ? 0 : -1}
          onClick={() => onChange(key)}
          className="btn !px-1"
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 text-sm">
        <label htmlFor={id} className="text-muted">
          {label}
        </label>
        <output className="font-mono text-xs tabular-nums">
          {value}
          {unit}
        </output>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} className="range" />
    </div>
  );
}

export function Switch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="flex min-h-9 cursor-pointer items-center justify-between gap-3 text-sm pointer-coarse:min-h-11">
      <span>{label}</span>
      <input type="checkbox" role="switch" checked={checked} onChange={(event) => onChange(event.target.checked)} className="switch" />
    </label>
  );
}

function hexToHsv(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const max = Math.max(r, g, b);
  const delta = max - Math.min(r, g, b);
  let h = 0;
  if (delta) {
    if (max === r) h = ((g - b) / delta) % 6;
    else if (max === g) h = (b - r) / delta + 2;
    else h = (r - g) / delta + 4;
  }
  return { h: (h * 60 + 360) % 360, s: max ? delta / max : 0, v: max / 255 };
}

function hsvToHex(h: number, s: number, v: number) {
  const channel = (n: number) => {
    const k = (n + h / 60) % 6;
    return 255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1)));
  };
  return rgbToHex(channel(5), channel(3), channel(1));
}

const swatches = ["#ffffff", "#1b1e21", "#f2b134", "#e8862a", "#d9480f", "#c92a2a", "#c2255c", "#1971c2", "#0c8599", "#0f766e", "#2f9e44", "#868e96"];

function ColorPanel({ label, value, onChange }: { label: string; value: string; onChange: (hex: string) => void }) {
  const [hsv, setHsv] = useState(() => hexToHsv(value));
  const [draft, setDraft] = useState(value);
  const padRef = useRef<HTMLDivElement>(null);

  // Keep the hue when the colour is grey: only resync if the value changed from outside.
  useEffect(() => {
    setDraft(value);
    setHsv((current) => (hsvToHex(current.h, current.s, current.v) === value.toLowerCase() ? current : hexToHsv(value)));
  }, [value]);

  const apply = (next: { h: number; s: number; v: number }) => {
    setHsv(next);
    onChange(hsvToHex(next.h, next.s, next.v));
  };

  const pick = (event: PointerEvent<HTMLDivElement>) => {
    const box = padRef.current!.getBoundingClientRect();
    const unit = (n: number) => Math.min(1, Math.max(0, n));
    apply({ h: hsv.h, s: unit((event.clientX - box.left) / box.width), v: 1 - unit((event.clientY - box.top) / box.height) });
  };

  const nudge = (event: KeyboardEvent) => {
    const move = { ArrowLeft: [-0.02, 0], ArrowRight: [0.02, 0], ArrowUp: [0, 0.02], ArrowDown: [0, -0.02] }[event.key];
    if (!move) return;
    event.preventDefault();
    apply({ h: hsv.h, s: Math.min(1, Math.max(0, hsv.s + move[0])), v: Math.min(1, Math.max(0, hsv.v + move[1])) });
  };

  return (
    <div className="space-y-3 rounded-md border border-line bg-bg p-3">
      <div
        ref={padRef}
        role="slider"
        tabIndex={0}
        aria-label={`${label}: saturation and brightness. Use the arrow keys.`}
        aria-valuenow={Math.round(hsv.s * 100)}
        aria-valuetext={`Saturation ${Math.round(hsv.s * 100)}%, brightness ${Math.round(hsv.v * 100)}%`}
        onKeyDown={nudge}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          pick(event);
        }}
        onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && pick(event)}
        className="relative h-32 cursor-crosshair touch-none rounded-sm"
        style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${hsv.h} 100% 50%))` }}
      >
        <span
          className="pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_#000]"
          style={{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%`, background: value }}
        />
      </div>
      <input type="range" min={0} max={359} value={Math.round(hsv.h)} aria-label={`${label}: hue`} onChange={(event) => apply({ ...hsv, h: Number(event.target.value) })} className="range hue" />
      <div className="grid grid-cols-6 gap-1.5">
        {swatches.map((swatch) => (
          <button key={swatch} type="button" aria-label={`Use ${swatch}`} onClick={() => onChange(swatch)} className="h-7 rounded-sm border border-control pointer-coarse:h-11" style={{ background: swatch }} />
        ))}
      </div>
      <label className="flex items-center gap-2 text-sm text-muted">
        Hex
        <input
          value={draft}
          spellCheck={false}
          autoComplete="off"
          maxLength={7}
          onChange={(event) => {
            const next = event.target.value;
            setDraft(next);
            const hex = next.startsWith("#") ? next : `#${next}`;
            if (/^#[0-9a-f]{6}$/i.test(hex)) onChange(hex.toLowerCase());
          }}
          onBlur={() => setDraft(value)}
          className="field font-mono"
        />
      </label>
    </div>
  );
}

export function ColorField({
  label,
  value,
  onChange,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (hex: string) => void;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  return (
    <div
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
      className="space-y-2"
    >
      <button ref={buttonRef} type="button" disabled={disabled} aria-expanded={open && !disabled} onClick={() => setOpen(!open)} className="btn w-full !justify-start !px-2">
        <span aria-hidden="true" className="size-6 shrink-0 rounded-sm border border-control" style={{ background: value }} />
        <span className="min-w-0 flex-1 truncate text-left">{label}</span>
        <span className="font-mono text-xs text-muted">{value}</span>
      </button>
      {open && !disabled && <ColorPanel label={label} value={value} onChange={onChange} />}
    </div>
  );
}

export function FileDrop({ label, accept, onFile }: { label: string; accept: string; onFile: (file: File) => void }) {
  const [over, setOver] = useState(false);
  return (
    <label
      onDragOver={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setOver(false);
        const file = event.dataTransfer.files[0];
        if (file) onFile(file);
      }}
      className={cx("btn relative !flex min-h-16 w-full !border-dashed text-center focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent-ink", over && "!bg-selected")}
    >
      {label}
      <input
        type="file"
        accept={accept}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onFile(file);
          event.target.value = "";
        }}
        className="sr-only"
      />
    </label>
  );
}
