import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import JSZip from "jszip";
import { ColorField, FileDrop, Group, Slider, Switch, Tabs, Tiles } from "./controls";
import {
  animationLabels,
  badgePositionLabels,
  borderStyleLabels,
  buildBrowserConfig,
  buildHtmlSnippet,
  buildManifest,
  buildShapeMarkup,
  caseLabels,
  cropLabels,
  cx,
  defaultConfig,
  displayText,
  downloadBlob,
  emojiChoices,
  fileToDataUrl,
  fonts,
  generateIco,
  generatePalette,
  gradientLabels,
  iconLabels,
  loadFontCss,
  modeLabels,
  packagePngSizes,
  patternLabels,
  processUploadedImage,
  ranges,
  rasterizeSvg,
  renderIconMarkup,
  renderSvg,
  sanitizeConfig,
  shapeLabels,
  shiftHex,
  shiftHsl,
  sizeOptions,
  slugify,
  styleLabels,
  svgToDataUrl,
  usesGradient,
  type BuilderConfig,
  type IconKey,
  type LayerId,
} from "./engine";
import { Stage } from "./Stage";

type ThemeMode = "dark" | "light";
type Tab = "mark" | "shape" | "color" | "effects";

const entries = <T extends string>(labels: Record<T, string>) => Object.entries(labels) as Array<[T, string]>;

const fontOptions = Object.entries(fonts).map(([key, font]) => [key as keyof typeof fonts, font.label] as [keyof typeof fonts, string]);

/** Each preset states only what differs from the default. A colour builds the rest of its palette. */
const presets: Array<{ name: string; color: string; settings: Partial<BuilderConfig> }> = [
  { name: "Developer", color: "#0ea5e9", settings: { mode: "icon", primaryIcon: "terminal", style: "glass", font: "mono" } },
  { name: "Monogram", color: "#0f766e", settings: { text: "AK", shape: "circle", style: "gradient", pattern: "none", animation: "pulse" } },
  { name: "Startup", color: "#f97316", settings: { mode: "combo", primaryIcon: "rocket", shape: "shield", style: "neon", pattern: "dots", animation: "wave" } },
  { name: "Retro", color: "#22c55e", settings: { mode: "icon", primaryIcon: "cube", shape: "diamond", style: "pixel", pattern: "checker" } },
  { name: "Block 3D", color: "#e8590c", settings: { style: "solid", pattern: "none", depth: 12, font: "heavy" } },
  { name: "Clay", color: "#e64980", settings: { mode: "icon", primaryIcon: "heart", shape: "squircle", style: "clay", pattern: "none", depth: 6 } },
  { name: "Chrome", color: "#868e96", settings: { shape: "hexagon", style: "metal", pattern: "none", font: "tech", depth: 8 } },
  { name: "Sticker", color: "#fab005", settings: { mode: "emoji", emoji: "🚀", shape: "circle", style: "sticker", pattern: "none" } },
  { name: "Editorial", color: "#495057", settings: { text: "Ag", letterCase: "typed", shape: "square", style: "flat", pattern: "none", font: "editorial", borderStyle: "double" } },
  { name: "Poster", color: "#1971c2", settings: { shape: "rounded-square", style: "long", pattern: "none", font: "heavy" } },
  { name: "Arcade", color: "#c92a2a", settings: { text: "UP", shape: "octagon", style: "split", pattern: "pluses", font: "arcade", depth: 7 } },
  { name: "Leaf", color: "#2f9e44", settings: { mode: "icon", primaryIcon: "leaf", shape: "leaf", style: "duotone", pattern: "none" } },
];

const layerTabs: Record<LayerId, Tab> = { depth: "effects", shape: "shape", pattern: "color", border: "color", mark: "mark", badge: "mark" };

const packageFiles = [
  "favicon.ico",
  "favicon.svg",
  ...[16, 32, 48, 64, 128, 256].map((size) => `favicon-${size}x${size}.png`),
  "apple-touch-icon.png",
  "android-chrome-192x192.png",
  "android-chrome-512x512.png",
  "mstile-150x150.png",
  "safari-pinned-tab.svg",
  "site.webmanifest",
  "browserconfig.xml",
  "favicon-snippet.html",
  "README.txt",
];

interface Notice {
  text: string;
  error?: boolean;
}

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
  );
}

/** Settings with undo and redo. Quick successive edits, such as a slider drag, count as one step. */
function useHistory(initial: BuilderConfig) {
  const [state, setState] = useState({ past: [] as BuilderConfig[], present: initial, future: [] as BuilderConfig[], stamp: 0 });

  const set = (next: BuilderConfig | ((current: BuilderConfig) => BuilderConfig), mergeKey = false) =>
    setState((current) => {
      const present = typeof next === "function" ? next(current.present) : next;
      const now = Date.now();
      const merge = mergeKey && now - current.stamp < 500;
      return {
        past: merge ? current.past : [...current.past.slice(-60), current.present],
        present,
        future: [],
        stamp: mergeKey ? now : 0,
      };
    });

  const undo = () =>
    setState((current) =>
      current.past.length
        ? { past: current.past.slice(0, -1), present: current.past[current.past.length - 1], future: [current.present, ...current.future], stamp: 0 }
        : current,
    );

  const redo = () =>
    setState((current) =>
      current.future.length
        ? { past: [...current.past, current.present], present: current.future[0], future: current.future.slice(1), stamp: 0 }
        : current,
    );

  return { config: state.present, set, undo, redo, canUndo: state.past.length > 0, canRedo: state.future.length > 0 };
}

/** Draws the icon into a true 16×16 canvas and scales it up without smoothing. */
function Loupe({ url, small = false }: { url: string; small?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let active = true;
    const image = new Image();
    image.onload = () => {
      const context = canvasRef.current?.getContext("2d");
      if (!active || !context) return;
      context.clearRect(0, 0, 16, 16);
      context.drawImage(image, 0, 0, 16, 16);
    };
    image.src = url;
    return () => {
      active = false;
    };
  }, [url]);

  return (
    <div className={cx("checker relative aspect-square overflow-hidden border border-line", small ? "size-12 shrink-0 rounded-md" : "w-full rounded-lg")}>
      <canvas ref={canvasRef} width={16} height={16} role="img" aria-label="Your icon at 16 by 16 pixels, enlarged" className="size-full [image-rendering:pixelated]" />
      {!small && (
        <svg viewBox="0 0 16 16" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full text-muted opacity-30">
          <path d={Array.from({ length: 15 }, (_, i) => `M${i + 1} 0V16M0 ${i + 1}H16`).join("")} stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" fill="none" />
        </svg>
      )}
    </div>
  );
}

export function App() {
  const { config, set, undo, redo, canUndo, canRedo } = useHistory(defaultConfig);
  const [theme, setTheme] = useState<ThemeMode>(() => (window.localStorage.getItem("ffb-theme") === "light" ? "light" : "dark"));
  const [tab, setTab] = useState<Tab>("mark");
  const [iconQuery, setIconQuery] = useState("");
  const [downloadSize, setDownloadSize] = useState<number>(512);
  const [busy, setBusy] = useState<string | null>(null);
  const [variationSeed, setVariationSeed] = useState(0);
  const [sourceImageUrl, setSourceImageUrl] = useState<string | null>(null);
  const [processedImageUrl, setProcessedImageUrl] = useState<string | null>(null);
  const [imageBusy, setImageBusy] = useState(false);
  const [font, setFont] = useState({ key: "", css: "" });
  const [notice, setNotice] = useState<Notice | null>(null);
  const narrow = useMediaQuery("(max-width: 767px)");

  const notify = (text: string, error = false) => setNotice({ text, error });

  const update = <K extends keyof BuilderConfig>(key: K, value: BuilderConfig[K]) => set((current) => ({ ...current, [key]: value }), true);
  const choose = <K extends keyof BuilderConfig>(key: K, value: BuilderConfig[K]) => set((current) => ({ ...current, [key]: value }));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("ffb-theme", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#23272b" : "#e7eaec");
  }, [theme]);

  // Font tiles are drawn in their own faces, so the page needs them too.
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?${Object.values(fonts)
      .map((item) => `family=${item.family.replace(/ /g, "+")}`)
      .join("&")}&display=swap`;
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  const fontKey = config.mode === "monogram" ? `${config.font}:${config.fontWeight}` : "";
  useEffect(() => {
    if (!fontKey) return;
    let active = true;
    loadFontCss(config.font, config.fontWeight)
      .then((css) => active && setFont({ key: fontKey, css }))
      .catch(() => {
        if (!active) return;
        setFont({ key: fontKey, css: "" });
        setNotice({ text: "Could not load that font. Check your connection. A fallback is shown.", error: true });
      });
    return () => {
      active = false;
    };
  }, [fontKey]);
  const fontCss = config.mode === "monogram" ? font.css : "";
  const fontLoading = Boolean(fontKey) && font.key !== fontKey;

  useEffect(() => {
    if (!sourceImageUrl) {
      setProcessedImageUrl(null);
      return;
    }
    let active = true;
    setImageBusy(true);
    processUploadedImage(sourceImageUrl, config)
      .then((result) => active && setProcessedImageUrl(result))
      .catch(() => active && setNotice({ text: "Could not process that image. Try a PNG or JPG file.", error: true }))
      .finally(() => active && setImageBusy(false));
    return () => {
      active = false;
    };
  }, [sourceImageUrl, config.autoCrop, config.imageCrop, config.removeBackground, config.removeThreshold, config.pixelateImage, config.imageScale]);

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(null), notice.error ? 8000 : 2400);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (!(event.ctrlKey || event.metaKey) || target.matches("input:not([type=range]):not([type=checkbox]), textarea")) return;
      const key = event.key.toLowerCase();
      if (key === "z" && !event.shiftKey) undo();
      else if (key === "y" || (key === "z" && event.shiftKey)) redo();
      else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const svg = useMemo(() => renderSvg(config, processedImageUrl, fontCss), [config, processedImageUrl, fontCss]);
  const url = useMemo(() => svgToDataUrl(svg), [svg]);
  const palettePreview = useMemo(() => generatePalette(config.baseColor), [config.baseColor]);

  const shortName = useMemo(() => {
    switch (config.mode) {
      case "monogram":
        return displayText(config);
      case "icon":
        return iconLabels[config.primaryIcon];
      case "combo":
        return `${iconLabels[config.primaryIcon]} + ${iconLabels[config.overlayIcon]}`;
      case "emoji":
        return `${config.emoji} icon`;
      default:
        return sourceImageUrl ? "Uploaded image" : "Image";
    }
  }, [config, sourceImageUrl]);

  const baseFileName = useMemo(() => {
    const primary =
      config.mode === "monogram" ? config.text : config.mode === "image" ? "uploaded-image" : config.mode === "emoji" ? "emoji" : config.primaryIcon;
    return slugify(`${primary}-${config.shape}-${config.style}-${config.pattern}`) || "favi-forge";
  }, [config.mode, config.pattern, config.primaryIcon, config.shape, config.style, config.text]);

  const htmlSnippet = useMemo(() => buildHtmlSnippet(config.backgroundColor), [config.backgroundColor]);

  const variations = useMemo(() => {
    const shapes = Object.keys(shapeLabels) as Array<BuilderConfig["shape"]>;
    const styles = Object.keys(styleLabels) as Array<BuilderConfig["style"]>;
    const patterns = Object.keys(patternLabels) as Array<BuilderConfig["pattern"]>;
    const offsets = [-24, 12, 18, -8, 26, -14, 8, 22];

    return Array.from({ length: 16 }, (_, index): BuilderConfig => {
      const palette = generatePalette(shiftHsl(config.baseColor, index * 22 + variationSeed * 9, 6, index % 2 === 0 ? -4 : 6));
      const pick = index * 5 + variationSeed * 3 + 1;
      return {
        ...config,
        shape: shapes[pick % shapes.length],
        style: styles[(pick + 2) % styles.length],
        pattern: patterns[(pick + 4) % patterns.length],
        backgroundColor: shiftHex(palette.backgroundColor, offsets[index % offsets.length]),
        accentColor: shiftHex(palette.accentColor, offsets[(index + 2) % offsets.length] * -1),
        foregroundColor: palette.foregroundColor,
        borderColor: palette.borderColor,
      };
    });
  }, [config, variationSeed]);

  useEffect(() => {
    document.title = "FaviForge";
    let favicon = document.querySelector('link[rel="icon"]') as HTMLLinkElement | null;
    if (!favicon) {
      favicon = document.createElement("link");
      favicon.rel = "icon";
      document.head.appendChild(favicon);
    }
    favicon.href = url;
  }, [url]);

  const applyPalette = () => {
    const { backgroundColor, accentColor, foregroundColor, borderColor } = generatePalette(config.baseColor);
    set((current) => ({ ...current, backgroundColor, accentColor, foregroundColor, borderColor }));
    notify("Applied the palette to your icon.");
  };

  const applyPreset = (preset: (typeof presets)[number]) => {
    const { backgroundColor, accentColor, foregroundColor, borderColor } = generatePalette(preset.color);
    set({ ...defaultConfig, baseColor: preset.color, backgroundColor, accentColor, foregroundColor, borderColor, ...preset.settings });
    notify(`Applied the ${preset.name} preset.`);
  };

  const resetBuilder = () => {
    set(defaultConfig);
    setSourceImageUrl(null);
    setVariationSeed(0);
    notify("Reset to the starting icon. Undo brings your settings back.");
  };

  const handleImage = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      notify("That file is not an image. Choose a PNG, JPG or SVG.", true);
      return;
    }
    try {
      setSourceImageUrl(await fileToDataUrl(file));
      choose("mode", "image");
      notify(`Loaded ${file.name}.`);
    } catch {
      notify("Could not read that file. Choose a different image.", true);
    }
  };

  const saveSettings = () => {
    downloadBlob(new Blob([JSON.stringify(config, null, 2)], { type: "application/json" }), `${baseFileName}.faviforge.json`);
  };

  const loadSettings = async (file: File) => {
    try {
      set(sanitizeConfig(JSON.parse(await file.text())));
      notify(`Loaded settings from ${file.name}.`);
    } catch {
      notify("That is not a FaviForge settings file. Choose a .faviforge.json file.", true);
    }
  };

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(htmlSnippet);
      notify("Copied the embed snippet.");
    } catch {
      notify("Could not copy. Select the snippet and copy it by hand.", true);
    }
  };

  const run = async (key: string, failure: string, task: () => Promise<void>) => {
    setBusy(key);
    try {
      await task();
    } catch {
      notify(failure, true);
    } finally {
      setBusy(null);
    }
  };

  const downloadSvg = () => downloadBlob(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }), `${baseFileName}.svg`);

  const downloadPng = () =>
    run("png", "Could not create the PNG. Try a smaller size.", async () => {
      downloadBlob(await rasterizeSvg(svg, downloadSize), `${baseFileName}-${downloadSize}x${downloadSize}.png`);
    });

  const downloadIco = () =>
    run("ico", "Could not create favicon.ico. Try the SVG download instead.", async () => {
      downloadBlob(await generateIco(svg), "favicon.ico");
    });

  const downloadZip = () =>
    run("zip", "Could not build the ZIP. Try again, or download the files one at a time.", async () => {
      const zip = new JSZip();
      const pngs = new Map(await Promise.all(packagePngSizes.map(async (size) => [size, await (await rasterizeSvg(svg, size)).arrayBuffer()] as const)));
      const appName = shortName || "Favicon";

      zip.file("favicon.svg", svg);
      zip.file("favicon.ico", await (await generateIco(svg)).arrayBuffer());
      for (const size of [16, 32, 48, 64, 128, 256] as const) zip.file(`favicon-${size}x${size}.png`, pngs.get(size)!);
      zip.file("apple-touch-icon.png", pngs.get(180)!);
      zip.file("android-chrome-192x192.png", pngs.get(192)!);
      zip.file("android-chrome-512x512.png", pngs.get(512)!);
      zip.file("mstile-150x150.png", pngs.get(150)!);
      zip.file("safari-pinned-tab.svg", svg);
      zip.file("site.webmanifest", buildManifest(appName, config.backgroundColor));
      zip.file("browserconfig.xml", buildBrowserConfig(config.backgroundColor));
      zip.file("favicon-snippet.html", htmlSnippet);
      zip.file(
        "README.txt",
        `Generated with FaviForge\n\nName: ${appName}\nMode: ${modeLabels[config.mode]}\nShape: ${shapeLabels[config.shape]}\nStyle: ${styleLabels[config.style]}\nPattern: ${patternLabels[config.pattern]}\nAnimation: ${animationLabels[config.animation]}\n`,
      );
      downloadBlob(await zip.generateAsync({ type: "blob" }), `${baseFileName}-favicon-package.zip`);
    });

  const editLayer = (layer: LayerId) => {
    setTab(layerTabs[layer]);
    requestAnimationFrame(() => document.getElementById(`tab-${layerTabs[layer]}`)?.focus());
  };

  const thumb = (patch: Partial<BuilderConfig>) => (
    <img src={svgToDataUrl(renderSvg({ ...config, animation: "none", ...patch }, processedImageUrl, fontCss))} alt="" width={40} height={40} className="size-10" />
  );

  const glyph = (markup: string) => <svg viewBox="0 0 100 100" aria-hidden="true" className="size-6 shrink-0" dangerouslySetInnerHTML={{ __html: markup }} />;

  const range = (key: keyof typeof ranges, label: string, unit = "", step = 1) => (
    <Slider label={label} unit={unit} step={step} min={ranges[key]![0]} max={ranges[key]![1]} value={config[key] as number} onChange={(value) => update(key, value as never)} />
  );

  const color = (key: keyof BuilderConfig, label: string, disabled = false) => (
    <ColorField label={label} value={config[key] as string} disabled={disabled} onChange={(value) => update(key, value as never)} />
  );

  const iconMatches = entries<IconKey>(iconLabels).filter(([, label]) => label.toLowerCase().includes(iconQuery.trim().toLowerCase()));
  const iconPicker = (label: string, key: "primaryIcon" | "overlayIcon" | "badgeIcon") => (
    <>
      <Tiles label={label} columns={5} compact value={config[key]} options={iconMatches} onChange={(value) => choose(key, value)} render={(value) => glyph(renderIconMarkup(value, "currentColor"))} />
      {!iconMatches.length && <p className="text-sm text-muted">No icon matches that. Clear the search to see all {Object.keys(iconLabels).length}.</p>}
    </>
  );

  const stageSection = (
          <section aria-labelledby="stage-title" className="min-w-0">
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h2 id="stage-title" className="text-sm font-bold">
                3D view
              </h2>
              <p aria-live="polite" className="text-xs text-muted">
                {imageBusy ? "Processing image…" : fontLoading ? "Loading font…" : ""}
              </p>
            </div>
            <div className="mx-auto max-w-[max(14rem,min(28rem,58dvh))]">
              <Stage config={config} imageUrl={processedImageUrl} fontCss={fontCss} name={shortName} onEditLayer={editLayer} />
            </div>
          </section>
  );

  const sideSection = (
          <div className="min-w-0 space-y-6">
            <figure className="mx-auto max-w-56">
              <Loupe url={url} />
              <figcaption className="mt-2 font-mono text-xs text-muted">16×16 pixels, enlarged</figcaption>
            </figure>
            <section aria-labelledby="sizes-title">
              <h2 id="sizes-title" className="mb-3 text-sm font-bold">
                Actual size
              </h2>
              <ul className="flex flex-wrap items-end gap-4">
                {[16, 32, 48, 64, 128, 180].map((size) => (
                  <li key={size} className="flex flex-col items-center gap-2">
                    <img src={url} alt={`Preview at ${size} pixels`} width={size} height={size} style={{ width: size, height: size }} />
                    <span className="font-mono text-xs tabular-nums text-muted">{size}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
  );

  const restSections = (
    <>
        <section aria-labelledby="context-title">
          <h2 id="context-title" className="mb-3 text-sm font-bold">
            In context
          </h2>
          {/* Fixed colors: these imitate light and dark browser chrome regardless of the app theme. */}
          <div className="grid gap-2 @md:grid-cols-2">
            {[
              ["Light tab bar", "bg-[#dee1e6]", "bg-white text-[#1f2328]"],
              ["Dark tab bar", "bg-[#202124]", "bg-[#35363a] text-[#e8eaed]"],
            ].map(([label, bar, chip]) => (
              <figure key={label}>
                <div className={cx("rounded-md px-2 pt-2", bar)}>
                  <div className={cx("flex items-center gap-2 rounded-t-md px-3 py-2", chip)}>
                    <img src={url} alt="" width={16} height={16} className="size-4 shrink-0" />
                    <span className="truncate text-xs">{shortName}</span>
                  </div>
                </div>
                <figcaption className="mt-1 text-xs text-muted">{label}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-end gap-6">
            <figure className="w-20 text-center">
              <img src={url} alt="" width={64} height={64} className="mx-auto size-16" />
              <p className="mt-1 truncate text-xs">{shortName}</p>
              <figcaption className="text-xs text-muted">Home screen</figcaption>
            </figure>
            <figure className="w-20 text-center">
              <div className="grid h-16 place-items-center">
                <img src={url} alt="" width={48} height={48} className="size-12" />
              </div>
              <p className="mt-1 truncate text-xs">{shortName}.app</p>
              <figcaption className="text-xs text-muted">Desktop</figcaption>
            </figure>
            <figure className="min-w-0 flex-1 basis-40">
              <div className="flex items-center gap-2 rounded-md bg-panel px-3 py-2">
                <img src={url} alt="" width={20} height={20} className="size-5 shrink-0" />
                <span className="truncate text-sm">{shortName}</span>
              </div>
              <figcaption className="mt-1 text-xs text-muted">Bookmark</figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="variants-title">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 id="variants-title" className="text-sm font-bold">
              Variants
            </h2>
            <button type="button" onClick={() => setVariationSeed((seed) => seed + 1)} className="btn">
              Shuffle variants
            </button>
          </div>
          <ul className="grid grid-cols-4 gap-2 @2xl:grid-cols-8">
            {variations.map((variant, index) => (
              <li key={index}>
                <button
                  type="button"
                  onClick={() => set(variant)}
                  aria-label={`Use variant ${index + 1}: ${shapeLabels[variant.shape]}, ${styleLabels[variant.style]}, ${patternLabels[variant.pattern]} pattern`}
                  className="btn !flex aspect-square w-full !p-1.5"
                >
                  <img src={svgToDataUrl(renderSvg(variant, processedImageUrl, fontCss))} alt="" width={96} height={96} className="h-auto w-full max-w-24" />
                </button>
              </li>
            ))}
          </ul>
        </section>
    </>
  );

  // Phones show the 3D view, then the settings, then the other previews.
  const stagePane = (
    <div key="preview" id="preview" tabIndex={-1} role="region" aria-label="Preview" className="min-w-0 p-4">
      {stageSection}
    </div>
  );

  const detailPane = (
    <div key="details" role="region" aria-label="More previews" className="@container min-w-0 space-y-10 border-t border-line p-4">
      {sideSection}
      {restSections}
    </div>
  );

  const previewPane = (
    <div key="preview" id="preview" tabIndex={-1} role="region" aria-label="Preview" className="@container min-w-0 p-4 sm:p-6 xl:overflow-y-auto">
      <div className="mx-auto max-w-5xl space-y-10">
        <div className="grid items-start gap-6 @2xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          {stageSection}
          {sideSection}
        </div>
        {restSections}
      </div>
    </div>
  );

  const settingsPane = (
    <div key="settings" role="region" aria-label="Icon settings" className="min-w-0 border-line bg-panel md:min-h-0 md:overflow-y-auto md:border-r">
      <Tabs<Tab>
        value={tab}
        onChange={setTab}
        tabs={[
          ["mark", "Mark"],
          ["shape", "Shape"],
          ["color", "Color"],
          ["effects", "Effects"],
        ]}
      />
      <div id="settings-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
        {tab === "mark" && (
          <>
            <Group title="What goes on the icon">
              <Tiles label="Mark type" hideLabel columns={3} value={config.mode} options={entries(modeLabels)} onChange={(value) => choose("mode", value)} />

              {config.mode === "monogram" && (
                <>
                  <label className="block text-sm text-muted">
                    Letters (up to 4)
                    <input value={config.text} maxLength={4} autoComplete="off" spellCheck={false} placeholder="AB…" onChange={(event) => update("text", event.target.value.slice(0, 4))} className="field mt-1 font-bold" />
                  </label>
                  <Tiles label="Letter case" columns={3} value={config.letterCase} options={entries(caseLabels)} onChange={(value) => choose("letterCase", value)} />
                  <Tiles
                    label="Font"
                    columns={2}
                    value={config.font}
                    options={fontOptions}
                    onChange={(value) => choose("font", value)}
                    render={(value) => (
                      <span aria-hidden="true" className="text-xl leading-7" style={{ fontFamily: `'${fonts[value].family}', ${fonts[value].fallback}` }}>
                        Ag
                      </span>
                    )}
                  />
                  {fonts[config.font].weights[0] !== fonts[config.font].weights[1] && (
                    <Slider label="Weight" step={100} min={fonts[config.font].weights[0]} max={fonts[config.font].weights[1]} value={Math.min(fonts[config.font].weights[1], Math.max(fonts[config.font].weights[0], config.fontWeight))} onChange={(value) => update("fontWeight", value)} />
                  )}
                  {range("letterSpacing", "Letter spacing")}
                  {range("letterOutline", "Letter outline")}
                  {config.letterOutline > 0 && color("outlineColor", "Outline color")}
                </>
              )}

              {(config.mode === "icon" || config.mode === "combo") && (
                <>
                  <label className="block text-sm text-muted">
                    Search icons
                    <input type="search" value={iconQuery} autoComplete="off" onChange={(event) => setIconQuery(event.target.value)} placeholder="Cloud…" className="field mt-1" />
                  </label>
                  {iconPicker("Main icon", "primaryIcon")}
                </>
              )}

              {config.mode === "emoji" && (
                <>
                  <Tiles label="Emoji" hideLabel compact columns={6} value={config.emoji} options={emojiChoices.map((item) => [item, item] as [string, string])} onChange={(value) => choose("emoji", value)} render={(value) => <span className="text-xl">{value}</span>} />
                  <label className="block text-sm text-muted">
                    Or type any emoji
                    <input value={config.emoji} maxLength={8} autoComplete="off" onChange={(event) => update("emoji", event.target.value)} className="field mt-1" />
                  </label>
                </>
              )}

              {config.mode === "image" && (
                <>
                  <FileDrop label={sourceImageUrl ? "Replace the image" : "Drop an image here, or choose a file"} accept="image/*" onFile={handleImage} />
                  <Tiles label="Crop" columns={3} value={config.imageCrop} options={entries(cropLabels)} onChange={(value) => choose("imageCrop", value)} />
                  <div>
                    <Switch label="Crop to a square" checked={config.autoCrop} onChange={(value) => choose("autoCrop", value)} />
                    <Switch label="Remove the background" checked={config.removeBackground} onChange={(value) => choose("removeBackground", value)} />
                    <Switch label="Pixelate" checked={config.pixelateImage} onChange={(value) => choose("pixelateImage", value)} />
                  </div>
                  {config.removeBackground && range("removeThreshold", "Removal strength")}
                  {range("imageScale", "Image scale", "%")}
                </>
              )}
            </Group>

            <Group title="Place it">
              {range("markScale", "Size", "%")}
              {range("markX", "Move left or right")}
              {range("markY", "Move up or down")}
              {range("markRotate", "Rotate", "°")}
              <button type="button" onClick={() => set((current) => ({ ...current, markScale: 100, markX: 0, markY: 0, markRotate: 0 }))} className="btn w-full">
                Center the mark
              </button>
            </Group>

            {config.mode === "combo" && (
              <Group title="Badges">
                <Switch label="Show overlay" checked={config.overlayEnabled} onChange={(value) => choose("overlayEnabled", value)} />
                {config.overlayEnabled && iconPicker("Overlay icon", "overlayIcon")}
                <Switch label="Show badge" checked={config.badgeEnabled} onChange={(value) => choose("badgeEnabled", value)} />
                {config.badgeEnabled && iconPicker("Badge icon", "badgeIcon")}
                <Tiles label="Badge position" columns={2} value={config.badgePosition} options={entries(badgePositionLabels)} onChange={(value) => choose("badgePosition", value)} />
                {range("badgeSize", "Badge size", "%")}
                <Switch label="Use the accent color" checked={config.badgeAutoColor} onChange={(value) => choose("badgeAutoColor", value)} />
                {!config.badgeAutoColor && color("badgeColor", "Badge color")}
              </Group>
            )}
          </>
        )}

        {tab === "shape" && (
          <>
            <Group title="Shape">
              <Tiles label="Shape" hideLabel columns={3} value={config.shape} options={entries(shapeLabels)} onChange={(value) => choose("shape", value)} render={(value) => glyph(buildShapeMarkup(value, 'fill="currentColor"'))} />
              {config.shape === "rounded-square" && range("cornerRadius", "Corner roundness")}
              <Switch label="Transparent background" checked={config.transparent} onChange={(value) => choose("transparent", value)} />
              {config.transparent && <p className="text-xs leading-5 text-muted">Only the mark and badges are drawn. Check it on both tab bars.</p>}
            </Group>
            <Group title="Style">
              <Tiles label="Style" hideLabel columns={3} value={config.style} options={entries(styleLabels)} onChange={(value) => choose("style", value)} render={(value) => thumb({ style: value })} />
            </Group>
          </>
        )}

        {tab === "color" && (
          <>
            <Group title="Colors">
              {color("backgroundColor", "Background")}
              {color("accentColor", "Accent")}
              {color("foregroundColor", "Foreground")}
              {color("borderColor", "Border", config.optimizeContrast)}
              <Switch label="Keep the mark readable" checked={config.optimizeContrast} onChange={(value) => choose("optimizeContrast", value)} />
              <p className="text-xs leading-5 text-muted">
                While this is on, the border color is picked for you, the border stays at least 2px, and a low-contrast foreground is replaced.
              </p>
            </Group>
            <Group title="Palette from one color">
              {color("baseColor", "Base color")}
              <div aria-hidden="true" className="flex h-4 overflow-hidden rounded-sm">
                {[palettePreview.dark, palettePreview.backgroundColor, palettePreview.accentColor, palettePreview.borderColor, palettePreview.light].map((swatch, index) => (
                  <span key={index} className="flex-1" style={{ backgroundColor: swatch }} />
                ))}
              </div>
              <button type="button" onClick={applyPalette} className="btn w-full">
                Apply this palette
              </button>
            </Group>
            <Group title="Gradient">
              {!usesGradient(config.style) && <p className="text-xs leading-5 text-muted">The {styleLabels[config.style]} style ignores these. Try Gradient, Glass or Split.</p>}
              <Tiles label="Gradient type" columns={2} value={config.gradientType} options={entries(gradientLabels)} onChange={(value) => choose("gradientType", value)} />
              {config.gradientType !== "radial" && range("gradientAngle", "Angle", "°")}
              <Switch label="Add a third color" checked={config.useThirdColor} onChange={(value) => choose("useThirdColor", value)} />
              {config.useThirdColor && color("thirdColor", "Third color")}
            </Group>
            <Group title="Pattern">
              <Tiles label="Pattern" hideLabel columns={4} value={config.pattern} options={entries(patternLabels)} onChange={(value) => choose("pattern", value)} render={(value) => thumb({ pattern: value, patternOpacity: 70, mode: "monogram", text: " ", markScale: 0 as number })} />
              {config.pattern !== "none" && (
                <>
                  {range("patternScale", "Pattern size", "%")}
                  {range("patternOpacity", "Pattern opacity", "%")}
                  {range("patternRotate", "Pattern angle", "°")}
                  <Switch label="Match the foreground color" checked={config.patternAutoColor} onChange={(value) => choose("patternAutoColor", value)} />
                  {!config.patternAutoColor && color("patternColor", "Pattern color")}
                </>
              )}
            </Group>
            <Group title="Border">
              {range("borderWidth", "Border width", "px")}
              <Tiles label="Border style" columns={2} value={config.borderStyle} options={entries(borderStyleLabels)} onChange={(value) => choose("borderStyle", value)} />
            </Group>
          </>
        )}

        {tab === "effects" && (
          <>
            <Group title="3D depth in the icon">
              {range("depth", "Depth")}
              {config.depth > 0 && (
                <>
                  {range("depthAngle", "Direction", "°")}
                  <Switch label="Shade the sides from the background" checked={config.depthAutoColor} onChange={(value) => choose("depthAutoColor", value)} />
                  {!config.depthAutoColor && color("depthColor", "Side color")}
                </>
              )}
            </Group>
            <Group title="Shadow">
              {range("shadow", "Softness")}
              {range("shadowX", "Offset left or right")}
              {range("shadowY", "Offset up or down")}
              <Switch label="Tint from the background" checked={config.shadowAutoColor} onChange={(value) => choose("shadowAutoColor", value)} />
              {!config.shadowAutoColor && color("shadowColor", "Shadow color")}
            </Group>
            <Group title="Animation">
              <Tiles label="Animation" hideLabel columns={2} value={config.animation} options={entries(animationLabels)} onChange={(value) => choose("animation", value)} />
              <p className="text-xs leading-5 text-muted">Animation plays in the SVG file only. PNG and ICO files are still images.</p>
            </Group>
          </>
        )}
      </div>

      <Group title="Presets">
        <div className="grid grid-cols-3 gap-1.5">
          {presets.map((preset) => (
            <button key={preset.name} type="button" onClick={() => applyPreset(preset)} className="btn !px-1 text-center leading-4">
              {preset.name}
            </button>
          ))}
        </div>
      </Group>
    </div>
  );

  const exportPane = (
    <div key="export" id="export" role="region" aria-label="Export" className="min-w-0 border-t border-line bg-panel xl:overflow-y-auto xl:border-l xl:border-t-0">
      <Group title="Export">
        {config.mode === "image" && !sourceImageUrl && <p className="text-sm text-danger">No image yet. Choose a file, or the export will contain the placeholder.</p>}
        <button type="button" onClick={downloadZip} disabled={busy !== null || fontLoading} className="btn btn-primary w-full !min-h-12">
          {busy === "zip" ? "Packaging…" : "Download ZIP package"}
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={downloadSvg} disabled={busy !== null || fontLoading} className="btn">
            Download SVG
          </button>
          <button type="button" onClick={downloadIco} disabled={busy !== null || fontLoading} className="btn">
            {busy === "ico" ? "Creating…" : "Download ICO"}
          </button>
        </div>
        <Tiles label="PNG size" columns={5} value={downloadSize} options={sizeOptions.map((size) => [size as number, String(size)] as [number, string])} onChange={setDownloadSize} />
        <button type="button" onClick={downloadPng} disabled={busy !== null || fontLoading} className="btn w-full">
          {busy === "png" ? "Creating…" : `Download ${downloadSize}×${downloadSize} PNG`}
        </button>
        <details className="disclosure">
          <summary>See all {packageFiles.length} files in the ZIP</summary>
          <ul className="space-y-1 font-mono text-xs text-muted">
            {packageFiles.map((file) => (
              <li key={file} className="break-all">
                {file}
              </li>
            ))}
          </ul>
        </details>
      </Group>
      <Group title="Add it to your site">
        <p className="text-sm text-muted">Put the files in your site root, then paste this inside the page head.</p>
        <pre tabIndex={0} aria-label="Embed snippet" className="whitespace-pre-wrap break-words rounded-md bg-bg p-3 font-mono text-xs leading-5">
          {htmlSnippet}
        </pre>
        <button type="button" onClick={copySnippet} className="btn w-full">
          Copy snippet
        </button>
      </Group>
      <Group title="Keep your settings">
        <button type="button" onClick={saveSettings} className="btn w-full">
          Save settings file
        </button>
        <FileDrop label="Load a settings file" accept="application/json,.json" onFile={loadSettings} />
        <p className="text-xs leading-5 text-muted">An uploaded image is not stored in the settings file.</p>
      </Group>
    </div>
  );

  return (
    <div className="min-h-dvh md:flex md:h-dvh md:flex-col">
      <a href="#preview" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-on-accent">
        Skip to preview
      </a>

      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-panel px-4 py-3 [@media(max-height:500px)]:py-1.5">
        <div className="flex min-w-0 items-center gap-3">
          <svg viewBox="0 0 16 16" aria-hidden="true" className="size-8 shrink-0" shapeRendering="crispEdges">
            <rect width="16" height="16" rx="3" fill="#f2b134" />
            <path d="M4 3h8v2H6v2h5v2H6v4H4z" fill="#1b1e21" />
          </svg>
          <div className="min-w-0">
            <p className="text-lg font-extrabold leading-tight tracking-tight">FaviForge</p>
            <h1 className="text-xs text-muted">Favicon maker that runs in your browser</h1>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" onClick={undo} disabled={!canUndo} className="btn">
            Undo
          </button>
          <button type="button" onClick={redo} disabled={!canRedo} className="btn">
            Redo
          </button>
          <button type="button" onClick={resetBuilder} className="btn">
            Reset
          </button>
          <button type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="btn">
            {theme === "dark" ? "Light theme" : "Dark theme"}
          </button>
        </div>
      </header>

      {/* Small screens keep the icon and its 16px view in sight while the settings scroll. */}
      {narrow && (
        <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-line bg-panel px-4 py-2">
          <img src={url} alt="" width={48} height={48} className="size-12" />
          <Loupe url={url} small />
          <span className="min-w-0 flex-1 truncate text-sm text-muted">{shortName}</span>
          <a href="#export" className="btn btn-primary">
            Export
          </a>
        </div>
      )}

      <main className="md:grid md:min-h-0 md:flex-1 md:grid-cols-[300px_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)_320px]">
        {/* The order follows the screen, so keyboard focus moves the same way the eye does. */}
        {narrow ? [stagePane, settingsPane, detailPane] : settingsPane}
        <div key="work" className="min-w-0 md:overflow-y-auto xl:contents">
          {!narrow && previewPane}
          {exportPane}
        </div>
      </main>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
        {notice && <div className={cx("max-w-md rounded-lg border border-control bg-panel px-4 py-3 text-sm shadow-lg", notice.error && "text-danger")}>{notice.text}</div>}
      </div>
    </div>
  );
}

export default App;
