export const shapeLabels = {
  circle: "Circle",
  square: "Square",
  "rounded-square": "Rounded",
  squircle: "Squircle",
  hexagon: "Hexagon",
  pentagon: "Pentagon",
  octagon: "Octagon",
  diamond: "Diamond",
  triangle: "Triangle",
  shield: "Shield",
  star: "Star",
  burst: "Burst",
  heart: "Heart",
  drop: "Drop",
  leaf: "Leaf",
  arch: "Arch",
  cross: "Cross",
  blob: "Blob",
};

export const styleLabels = {
  minimal: "Minimal",
  flat: "Flat",
  solid: "Solid",
  gradient: "Gradient",
  duotone: "Duotone",
  split: "Split",
  glass: "Glass",
  clay: "Clay",
  metal: "Metal",
  emboss: "Emboss",
  "three-d": "Dome",
  shadowed: "Shadowed",
  long: "Long shadow",
  sticker: "Sticker",
  outlined: "Outlined",
  neon: "Neon",
  retro: "Retro",
  pixel: "Pixel",
};

export const patternLabels = {
  none: "None",
  grid: "Grid",
  dots: "Dots",
  diagonal: "Diagonal",
  crosshatch: "Hatch",
  horizontal: "Rows",
  vertical: "Columns",
  waves: "Waves",
  zigzag: "Zigzag",
  checker: "Checker",
  triangles: "Triangles",
  rings: "Rings",
  pluses: "Pluses",
  hexes: "Hexes",
  confetti: "Confetti",
  noise: "Noise",
};

export const animationLabels = {
  none: "Static",
  pulse: "Pulse",
  spin: "Spin",
  blink: "Blink",
  wave: "Wave",
  bounce: "Bounce",
  flip: "Flip",
  float: "Float",
  shake: "Shake",
  heartbeat: "Heartbeat",
};

export const fonts = {
  display: { label: "Space Grotesk", family: "Space Grotesk", weights: [300, 700], fallback: "system-ui, sans-serif" },
  sans: { label: "Inter", family: "Inter", weights: [100, 900], fallback: "system-ui, sans-serif" },
  rounded: { label: "Nunito", family: "Nunito", weights: [200, 900], fallback: "sans-serif" },
  heavy: { label: "Archivo Black", family: "Archivo Black", weights: [400, 400], fallback: "sans-serif" },
  tall: { label: "Bebas Neue", family: "Bebas Neue", weights: [400, 400], fallback: "sans-serif" },
  wide: { label: "Rubik Mono One", family: "Rubik Mono One", weights: [400, 400], fallback: "monospace" },
  tech: { label: "Orbitron", family: "Orbitron", weights: [400, 900], fallback: "sans-serif" },
  serif: { label: "DM Serif", family: "DM Serif Display", weights: [400, 400], fallback: "Georgia, serif" },
  editorial: { label: "Playfair", family: "Playfair Display", weights: [400, 900], fallback: "Georgia, serif" },
  slab: { label: "Roboto Slab", family: "Roboto Slab", weights: [100, 900], fallback: "Georgia, serif" },
  mono: { label: "JetBrains Mono", family: "JetBrains Mono", weights: [100, 800], fallback: "monospace" },
  script: { label: "Pacifico", family: "Pacifico", weights: [400, 400], fallback: "cursive" },
  hand: { label: "Caveat", family: "Caveat", weights: [400, 700], fallback: "cursive" },
  arcade: { label: "Press Start", family: "Press Start 2P", weights: [400, 400], fallback: "monospace" },
};

export const modeLabels = { monogram: "Letters", icon: "Icon", combo: "Combo", emoji: "Emoji", image: "Upload" };
export const cropLabels = { square: "Square", circle: "Circle", rounded: "Rounded" };
export const gradientLabels = { linear: "Linear", radial: "Radial", split: "Hard split", bands: "Bands" };
export const borderStyleLabels = { solid: "Solid", dashed: "Dashed", dotted: "Dotted", double: "Double" };
export const badgePositionLabels = { tl: "Top left", tr: "Top right", bl: "Bottom left", br: "Bottom right" };
export const caseLabels = { upper: "ABC", lower: "abc", typed: "As typed" };

export const iconLabels = {
  code: "Code", terminal: "Terminal", database: "Database", cloud: "Cloud", chip: "Chip", branch: "Branch",
  cube: "Cube", layers: "Layers", gear: "Gear", wifi: "Signal", globe: "Globe", lock: "Lock",
  key: "Key", shield: "Shield", search: "Search", chart: "Chart", lightning: "Lightning", rocket: "Rocket",
  flame: "Flame", sun: "Sun", moon: "Moon", leaf: "Leaf", heart: "Heart", star: "Star",
  home: "Home", user: "Person", mail: "Mail", chat: "Chat", bell: "Bell", bookmark: "Bookmark",
  book: "Book", pencil: "Pencil", camera: "Camera", music: "Music", play: "Play", cart: "Cart",
  coffee: "Coffee", pin: "Pin", compass: "Compass", flag: "Flag",
};

export const emojiChoices = ["🚀", "🔥", "⚡", "✨", "🌈", "🎯", "💡", "🎨", "🧩", "🛠️", "📦", "📚", "🎵", "🎮", "☕", "🍕", "🌱", "🌍", "🌙", "☀️", "🐙", "🦊", "🐝", "🐳", "❤️", "⭐", "✅", "🔒", "💬", "📷", "🏠", "🧠"];

export type Shape = keyof typeof shapeLabels;
export type StylePreset = keyof typeof styleLabels;
export type PatternPreset = keyof typeof patternLabels;
export type AnimationPreset = keyof typeof animationLabels;
export type FontKey = keyof typeof fonts;
export type Mode = keyof typeof modeLabels;
export type ImageCrop = keyof typeof cropLabels;
export type GradientType = keyof typeof gradientLabels;
export type BorderStyle = keyof typeof borderStyleLabels;
export type BadgePosition = keyof typeof badgePositionLabels;
export type LetterCase = keyof typeof caseLabels;
export type IconKey = keyof typeof iconLabels;

export const defaultConfig = {
  mode: "monogram" as Mode,
  text: "FF",
  emoji: "🚀",
  primaryIcon: "rocket" as IconKey,
  overlayIcon: "code" as IconKey,
  badgeIcon: "lightning" as IconKey,
  shape: "rounded-square" as Shape,
  style: "gradient" as StylePreset,
  pattern: "grid" as PatternPreset,
  font: "display" as FontKey,
  animation: "none" as AnimationPreset,
  baseColor: "#f2b134",
  backgroundColor: "#f2b134",
  accentColor: "#e8862a",
  foregroundColor: "#1b1e21",
  borderColor: "#7a5200",
  borderWidth: 2,
  shadow: 18,
  overlayEnabled: true,
  badgeEnabled: true,
  optimizeContrast: true,
  autoCrop: true,
  imageCrop: "rounded" as ImageCrop,
  removeBackground: false,
  removeThreshold: 44,
  pixelateImage: false,
  imageScale: 90,
  markScale: 100,
  markX: 0,
  markY: 0,
  markRotate: 0,
  fontWeight: 700,
  letterSpacing: 0,
  letterCase: "upper" as LetterCase,
  letterOutline: 0,
  outlineColor: "#ffffff",
  transparent: false,
  cornerRadius: 22,
  gradientType: "linear" as GradientType,
  gradientAngle: 45,
  useThirdColor: false,
  thirdColor: "#d9480f",
  patternScale: 100,
  patternOpacity: 24,
  patternRotate: 0,
  patternAutoColor: true,
  patternColor: "#ffffff",
  borderStyle: "solid" as BorderStyle,
  shadowAutoColor: true,
  shadowColor: "#000000",
  shadowX: 0,
  shadowY: 0,
  badgeSize: 100,
  badgePosition: "br" as BadgePosition,
  badgeColor: "#e8862a",
  badgeAutoColor: true,
  depth: 0,
  depthAngle: 60,
  depthAutoColor: true,
  depthColor: "#7a5200",
};

export type BuilderConfig = typeof defaultConfig;

/** Allowed range for every numeric setting. Used by the sliders and when loading a settings file. */
export const ranges: Partial<Record<keyof BuilderConfig, [number, number]>> = {
  borderWidth: [0, 10], shadow: [0, 28], removeThreshold: [10, 120], imageScale: [60, 100],
  markScale: [50, 150], markX: [-25, 25], markY: [-25, 25], markRotate: [-180, 180],
  fontWeight: [100, 900], letterSpacing: [-6, 10], letterOutline: [0, 6], cornerRadius: [0, 38],
  gradientAngle: [0, 360], patternScale: [50, 250], patternOpacity: [0, 100], patternRotate: [0, 180],
  shadowX: [-10, 10], shadowY: [-10, 10], badgeSize: [60, 150], depth: [0, 14], depthAngle: [0, 360],
};

const enums: Partial<Record<keyof BuilderConfig, object>> = {
  mode: modeLabels, primaryIcon: iconLabels, overlayIcon: iconLabels, badgeIcon: iconLabels, shape: shapeLabels,
  style: styleLabels, pattern: patternLabels, font: fonts, animation: animationLabels, imageCrop: cropLabels,
  letterCase: caseLabels, gradientType: gradientLabels, borderStyle: borderStyleLabels, badgePosition: badgePositionLabels,
};

/**
 * Settings files are untrusted and their values end up inside SVG markup,
 * so only known keys with valid values are accepted.
 */
export function sanitizeConfig(input: unknown): BuilderConfig {
  if (!input || typeof input !== "object") {
    throw new Error("Not a settings file.");
  }
  const source = input as Record<string, unknown>;
  const result: Record<string, unknown> = { ...defaultConfig };
  let accepted = 0;

  for (const key of Object.keys(defaultConfig) as Array<keyof BuilderConfig>) {
    const value = source[key];
    const fallback = defaultConfig[key];
    if (typeof value !== typeof fallback) {
      continue;
    }
    const allowed = enums[key];
    const range = ranges[key];
    if (allowed) {
      if (!Object.prototype.hasOwnProperty.call(allowed, value as string)) continue;
      result[key] = value;
    } else if (range) {
      if (!Number.isFinite(value)) continue;
      result[key] = Math.min(range[1], Math.max(range[0], value as number));
    } else if (typeof fallback === "string" && fallback.startsWith("#")) {
      if (!/^#[0-9a-f]{6}$/i.test(value as string)) continue;
      result[key] = value;
    } else if (typeof value === "string") {
      result[key] = value.slice(0, key === "text" ? 4 : 8);
    } else {
      result[key] = value;
    }
    accepted += 1;
  }

  if (accepted === 0) {
    throw new Error("Not a settings file.");
  }
  return result as BuilderConfig;
}

export interface GeneratedPalette {
  backgroundColor: string;
  accentColor: string;
  foregroundColor: string;
  borderColor: string;
  dark: string;
  light: string;
}

const svgCache = new Map<string, string>();
const pngCache = new Map<string, Promise<Blob>>();
const icoCache = new Map<string, Promise<Blob>>();

/** Dragging a slider creates many entries, so each cache is emptied when it gets large. */
function remember<T>(cache: Map<string, T>, key: string, value: T) {
  if (cache.size > 300) cache.clear();
  cache.set(key, value);
}

export const sizeOptions = [16, 32, 48, 64, 128, 150, 180, 192, 256, 512] as const;
export const packagePngSizes = [16, 32, 48, 64, 128, 150, 180, 192, 256, 512] as const;

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeHex(hex: string) {
  const cleaned = hex.replace("#", "").trim();
  if (cleaned.length === 3) {
    return `#${cleaned
      .split("")
      .map((part) => `${part}${part}`)
      .join("")}`;
  }
  return `#${cleaned.slice(0, 6).padEnd(6, "0")}`;
}

export function hexToRgb(hex: string) {
  const normalized = normalizeHex(hex).replace("#", "");
  const numeric = Number.parseInt(normalized, 16);
  return {
    r: (numeric >> 16) & 255,
    g: (numeric >> 8) & 255,
    b: numeric & 255,
  };
}

export function rgbToHex(r: number, g: number, b: number) {
  return `#${[r, g, b]
    .map((channel) => clamp(Math.round(channel), 0, 255).toString(16).padStart(2, "0"))
    .join("")}`;
}

function rgbToHsl(r: number, g: number, b: number) {
  const r1 = r / 255;
  const g1 = g / 255;
  const b1 = b / 255;
  const max = Math.max(r1, g1, b1);
  const min = Math.min(r1, g1, b1);
  const delta = max - min;

  let h = 0;
  const l = (max + min) / 2;
  const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));

  if (delta !== 0) {
    switch (max) {
      case r1:
        h = 60 * (((g1 - b1) / delta) % 6);
        break;
      case g1:
        h = 60 * ((b1 - r1) / delta + 2);
        break;
      default:
        h = 60 * ((r1 - g1) / delta + 4);
        break;
    }
  }

  return {
    h: (h + 360) % 360,
    s: s * 100,
    l: l * 100,
  };
}

function hslToRgb(h: number, s: number, l: number) {
  const s1 = clamp(s, 0, 100) / 100;
  const l1 = clamp(l, 0, 100) / 100;
  const c = (1 - Math.abs(2 * l1 - 1)) * s1;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l1 - c / 2;

  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (h < 60) {
    r1 = c;
    g1 = x;
  } else if (h < 120) {
    r1 = x;
    g1 = c;
  } else if (h < 180) {
    g1 = c;
    b1 = x;
  } else if (h < 240) {
    g1 = x;
    b1 = c;
  } else if (h < 300) {
    r1 = x;
    b1 = c;
  } else {
    r1 = c;
    b1 = x;
  }

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

function hslToHex(h: number, s: number, l: number) {
  const { r, g, b } = hslToRgb((h + 360) % 360, s, l);
  return rgbToHex(r, g, b);
}

export function shiftHex(hex: string, amount: number) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r + amount, g + amount, b + amount);
}

export function shiftHsl(hex: string, hShift: number, sShift: number, lShift: number) {
  const { r, g, b } = hexToRgb(hex);
  const { h, s, l } = rgbToHsl(r, g, b);
  return hslToHex(h + hShift, clamp(s + sShift, 0, 100), clamp(l + lShift, 0, 100));
}

export function rgba(hex: string, alpha: number) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${clamp(alpha, 0, 1)})`;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function svgToDataUrl(svg: string) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function luminance(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const linear = [r, g, b].map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(foreground: string, background: string) {
  const light = Math.max(luminance(foreground), luminance(background));
  const dark = Math.min(luminance(foreground), luminance(background));
  return (light + 0.05) / (dark + 0.05);
}

function readableContrastColor(background: string) {
  const whiteRatio = contrastRatio("#ffffff", background);
  const darkRatio = contrastRatio("#0f172a", background);
  return whiteRatio >= darkRatio ? "#ffffff" : "#0f172a";
}

function ensureReadableForeground(background: string, preferred: string) {
  return contrastRatio(preferred, background) >= 2.8 ? preferred : readableContrastColor(background);
}

export function generatePalette(baseColor: string): GeneratedPalette {
  const { r, g, b } = hexToRgb(baseColor);
  const { h, s, l } = rgbToHsl(r, g, b);

  const backgroundColor = hslToHex(h, clamp(s + 8, 42, 96), clamp(l - 10, 18, 58));
  const accentColor = hslToHex(h + 34, clamp(s + 16, 36, 100), clamp(l + 10, 34, 72));
  const light = hslToHex(h - 12, clamp(s - 24, 10, 84), clamp(l + 34, 56, 92));
  const dark = hslToHex(h + 6, clamp(s + 4, 28, 96), clamp(l - 26, 8, 32));
  const borderColor = hslToHex(h, clamp(s - 12, 14, 88), clamp(l + 24, 42, 82));
  const foregroundColor = readableContrastColor(backgroundColor);

  return {
    backgroundColor,
    accentColor,
    foregroundColor,
    borderColor,
    dark,
    light,
  };
}

function buildImageMaskMarkup(crop: ImageCrop) {
  switch (crop) {
    case "circle":
      return `<circle cx="50" cy="50" r="31" />`;
    case "rounded":
      return `<rect x="19" y="19" width="62" height="62" rx="16" />`;
    default:
      return `<rect x="18" y="18" width="64" height="64" rx="6" />`;
  }
}

function placeContent(content: string, scale: number, x = 0, y = 0, rotate = 0) {
  return `<g transform="translate(50 50)"><g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})"><g transform="translate(-50 -50)">${content}</g></g></g>`;
}

export function renderIconMarkup(icon: IconKey, color: string) {
  const commonStroke = `stroke="${color}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
  switch (icon) {
    case "chip":
      return `<g ${commonStroke}><rect x="30" y="30" width="40" height="40" rx="5"/><path d="M40 30V18M60 30V18M40 82V70M60 82V70M30 40H18M30 60H18M82 40H70M82 60H70"/></g>`;
    case "branch":
      return `<g ${commonStroke}><circle cx="32" cy="24" r="7"/><circle cx="32" cy="76" r="7"/><circle cx="70" cy="36" r="7"/><path d="M32 31V69M70 43C70 58 50 55 34 66"/></g>`;
    case "layers":
      return `<g ${commonStroke}><path d="M50 18L82 34L50 50L18 34Z"/><path d="M18 50L50 66L82 50M18 66L50 82L82 66"/></g>`;
    case "wifi":
      return `<g ${commonStroke}><path d="M18 40C37 22 63 22 82 40M30 54C42 43 58 43 70 54M42 67C47 63 53 63 58 67"/><path d="M50 78h.1"/></g>`;
    case "globe":
      return `<g ${commonStroke}><circle cx="50" cy="50" r="32"/><ellipse cx="50" cy="50" rx="14" ry="32"/><path d="M18 50H82"/></g>`;
    case "lock":
      return `<g ${commonStroke}><rect x="26" y="45" width="48" height="36" rx="7"/><path d="M36 45V34C36 16 64 16 64 34V45M50 59V67"/></g>`;
    case "key":
      return `<g ${commonStroke}><circle cx="34" cy="62" r="15"/><path d="M45 51L78 18M66 30L76 40M57 39L65 47"/></g>`;
    case "search":
      return `<g ${commonStroke}><circle cx="43" cy="43" r="23"/><path d="M60 60L81 81"/></g>`;
    case "chart":
      return `<g ${commonStroke}><path d="M20 18V80H82M35 66V50M51 66V32M67 66V43"/></g>`;
    case "sun":
      return `<g ${commonStroke}><circle cx="50" cy="50" r="15"/><path d="M50 15V24M50 76V85M15 50H24M76 50H85M25 25L32 32M68 68L75 75M75 25L68 32M32 68L25 75"/></g>`;
    case "moon":
      return `<g ${commonStroke}><path d="M76 62C54 70 31 52 36 22C19 29 13 50 24 66C37 86 66 84 76 62Z"/></g>`;
    case "leaf":
      return `<g ${commonStroke}><path d="M24 76C16 40 40 20 80 20C82 60 60 84 24 76ZM20 82L56 46"/></g>`;
    case "heart":
      return `<g ${commonStroke}><path d="M50 80C30 66 18 54 18 39C18 27 27 21 35 21C42 21 48 25 50 31C52 25 58 21 65 21C73 21 82 27 82 39C82 54 70 66 50 80Z"/></g>`;
    case "star":
      return `<g ${commonStroke}><path d="M50 18L60 39L83 42L66 58L70 81L50 70L30 81L34 58L17 42L40 39Z"/></g>`;
    case "home":
      return `<g ${commonStroke}><path d="M18 48L50 20L82 48M27 42V80H73V42M43 80V60H57V80"/></g>`;
    case "user":
      return `<g ${commonStroke}><circle cx="50" cy="34" r="15"/><path d="M21 82C23 52 77 52 79 82"/></g>`;
    case "mail":
      return `<g ${commonStroke}><rect x="18" y="27" width="64" height="46" rx="6"/><path d="M20 31L50 55L80 31"/></g>`;
    case "chat":
      return `<g ${commonStroke}><path d="M20 25H80V66H48L30 81V66H20Z"/></g>`;
    case "bell":
      return `<g ${commonStroke}><path d="M28 68V44C28 15 72 15 72 44V68L80 74H20L28 68ZM43 82C46 87 54 87 57 82"/></g>`;
    case "bookmark":
      return `<g ${commonStroke}><path d="M30 18H70V82L50 66L30 82Z"/></g>`;
    case "book":
      return `<g ${commonStroke}><path d="M50 28C40 19 28 19 18 22V74C28 71 40 71 50 80C60 71 72 71 82 74V22C72 19 60 19 50 28ZM50 28V80"/></g>`;
    case "pencil":
      return `<g ${commonStroke}><path d="M21 79L26 61L66 21L79 34L39 74ZM58 29L71 42"/></g>`;
    case "camera":
      return `<g ${commonStroke}><path d="M18 34H33L40 24H60L67 34H82V77H18Z"/><circle cx="50" cy="55" r="13"/></g>`;
    case "music":
      return `<g ${commonStroke}><circle cx="31" cy="72" r="10"/><circle cx="69" cy="64" r="10"/><path d="M41 72V28L79 20V64"/></g>`;
    case "play":
      return `<g ${commonStroke}><path d="M32 20L78 50L32 80Z"/></g>`;
    case "cart":
      return `<g ${commonStroke}><path d="M16 22H27L36 62H73L82 34H30"/><path d="M40 76h.1M68 76h.1"/></g>`;
    case "coffee":
      return `<g ${commonStroke}><path d="M24 40H66V62C66 86 24 86 24 62ZM66 46H72C84 46 84 64 66 64M36 18V28M52 18V28"/></g>`;
    case "pin":
      return `<g ${commonStroke}><path d="M50 84C32 64 24 52 24 41C24 8 76 8 76 41C76 52 68 64 50 84Z"/><circle cx="50" cy="40" r="9"/></g>`;
    case "compass":
      return `<g ${commonStroke}><circle cx="50" cy="50" r="32"/><path d="M64 36L56 56L36 64L44 44Z"/></g>`;
    case "flag":
      return `<g ${commonStroke}><path d="M26 84V18M26 22C42 12 58 34 76 22V54C58 66 42 44 26 54"/></g>`;
    case "code":
      return `<g ${commonStroke}><path d="M37 31 L20 50 L37 69" /><path d="M63 31 L80 50 L63 69" /><path d="M56 24 L44 76" /></g>`;
    case "rocket":
      return `<g stroke="${color}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"><path d="M49 18 C63 22 76 35 80 49 C67 51 58 59 51 69 C46 76 39 82 29 85 C32 74 30 68 22 59 C29 50 36 45 43 39 C51 31 56 24 49 18 Z" fill="${color}" opacity="0.96" /><circle cx="56" cy="41" r="6" fill="white" opacity="0.9" /><path d="M36 68 L25 79" fill="none" /><path d="M48 78 L44 89" fill="none" /></g>`;
    case "lightning":
      return `<path d="M56 14 L28 53 H47 L42 86 L72 42 H53 Z" fill="${color}" />`;
    case "gear":
      return `<g ${commonStroke}><circle cx="50" cy="50" r="12" /><circle cx="50" cy="50" r="23" /><path d="M50 20 V30" /><path d="M50 70 V80" /><path d="M20 50 H30" /><path d="M70 50 H80" /><path d="M29 29 L36 36" /><path d="M64 64 L71 71" /><path d="M71 29 L64 36" /><path d="M36 64 L29 71" /></g>`;
    case "terminal":
      return `<g ${commonStroke}><rect x="20" y="27" width="60" height="46" rx="8" /><path d="M31 42 L42 50 L31 58" /><path d="M48 58 H67" /></g>`;
    case "database":
      return `<g ${commonStroke}><ellipse cx="50" cy="27" rx="24" ry="10" /><path d="M26 27 V61 C26 67 37 72 50 72 C63 72 74 67 74 61 V27" /><path d="M26 44 C26 50 37 55 50 55 C63 55 74 50 74 44" /><path d="M26 57 C26 63 37 68 50 68 C63 68 74 63 74 57" /></g>`;
    case "cloud":
      return `<path d="M31 69 H69 C77 69 83 63 83 55 C83 47 77 41 69 41 H67 C63 30 53 24 43 24 C31 24 21 34 21 46 C14 48 9 54 9 62 C9 70 15 76 23 76 H31 Z" fill="${color}" opacity="0.95" />`;
    case "shield":
      return `<g ${commonStroke}><path d="M50 16 L76 26 V47 C76 62 66 75 50 83 C34 75 24 62 24 47 V26 Z" fill="${rgba(color, 0.12)}" /><path d="M38 49 L46 57 L63 39" /></g>`;
    case "flame":
      return `<path d="M57 17 C61 29 51 34 58 45 C63 52 67 56 67 65 C67 77 59 86 48 86 C36 86 27 77 27 65 C27 50 36 43 42 35 C47 28 47 19 44 13 C51 15 55 20 57 17 Z" fill="${color}" />`;
    case "cube":
      return `<g ${commonStroke}><path d="M50 17 L74 30 V58 L50 72 L26 58 V30 Z" /><path d="M50 17 V44" /><path d="M74 30 L50 44 L26 30" /><path d="M50 44 V72" /></g>`;
    default:
      return `<g ${commonStroke}><path d="M37 31 L20 50 L37 69" /><path d="M63 31 L80 50 L63 69" /><path d="M56 24 L44 76" /></g>`;
  }
}

function polygon(points: number, outer: number, inner = outer, cy = 50) {
  const total = inner === outer ? points : points * 2;
  return (
    Array.from({ length: total }, (_, index) => {
      const radius = inner !== outer && index % 2 === 1 ? inner : outer;
      const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
      return `${index ? "L" : "M"}${(50 + Math.cos(angle) * radius).toFixed(2)} ${(cy + Math.sin(angle) * radius).toFixed(2)}`;
    }).join(" ") + " Z"
  );
}

const shapePaths: Partial<Record<Shape, string>> = {
  squircle: "M50 11 C80 11 89 20 89 50 C89 80 80 89 50 89 C20 89 11 80 11 50 C11 20 20 11 50 11 Z",
  hexagon: "M50 10 L81 28 L81 72 L50 90 L19 72 L19 28 Z",
  pentagon: polygon(5, 41, 41, 53),
  octagon: "M34 11 H66 L89 34 V66 L66 89 H34 L11 66 V34 Z",
  diamond: "M50 10 L88 50 L50 90 L12 50 Z",
  triangle: "M50 12 L88 84 L12 84 Z",
  shield: "M50 10 L82 22 V48 C82 67 69 82 50 90 C31 82 18 67 18 48 V22 Z",
  star: "M50 10 L59 36 L87 36 L64 53 L72 81 L50 64 L28 81 L36 53 L13 36 L41 36 Z",
  burst: polygon(14, 42, 35),
  heart: "M50 88 C24 70 9 55 9 36 C9 22 19 13 31 13 C40 13 47 18 50 26 C53 18 60 13 69 13 C81 13 91 22 91 36 C91 55 76 70 50 88 Z",
  drop: "M50 9 C63 28 83 43 83 59 C83 77 68 91 50 91 C32 91 17 77 17 59 C17 43 37 28 50 9 Z",
  leaf: "M12 12 H52 C73 12 88 27 88 48 V88 H48 C27 88 12 73 12 52 Z",
  arch: "M14 88 V48 C14 27 30 12 50 12 C70 12 86 27 86 48 V88 Z",
  cross: "M34 11 H66 V34 H89 V66 H66 V89 H34 V66 H11 V34 H34 Z",
  blob: "M22 31 C24 17 37 8 51 11 C68 7 84 15 88 30 C92 43 83 54 86 68 C89 84 78 94 62 90 C48 96 30 93 19 81 C8 70 11 52 14 40 C16 35 20 36 22 31 Z",
};

export function buildShapeMarkup(shape: Shape, attrs: string, radius = 22) {
  if (shape === "circle") return `<circle cx="50" cy="50" r="40" ${attrs} />`;
  if (shape === "square") return `<rect x="14" y="14" width="72" height="72" ${attrs} />`;
  if (shape === "rounded-square") return `<rect x="12" y="12" width="76" height="76" rx="${radius}" ${attrs} />`;
  return `<path d="${shapePaths[shape]}" ${attrs} />`;
}

function patternDefinition(config: BuilderConfig, color: string) {
  const ink = (alpha: number) => rgba(color, alpha);
  const line = (d: string, width: number) => `<path d="${d}" fill="none" stroke="${ink(0.85)}" stroke-width="${width}" />`;
  const dot = (x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ink(0.9)}" />`;
  const tiles: Record<Exclude<PatternPreset, "none">, [number, string]> = {
    grid: [10, line("M0 0 H10 M0 0 V10", 0.7)],
    dots: [10, dot(2, 2, 1.2) + dot(8, 7, 1.2)],
    diagonal: [10, line("M-2 2 L2 -2 M0 10 L10 0 M8 12 L12 8", 2)],
    crosshatch: [10, line("M0 0 L10 10 M10 0 L0 10", 1)],
    horizontal: [8, line("M0 4 H8", 2)],
    vertical: [8, line("M4 0 V8", 2)],
    waves: [18, line("M0 9 C3 3 6 3 9 9 C12 15 15 15 18 9", 1.2)],
    zigzag: [14, line("M0 10 L3.5 4 L7 10 L10.5 4 L14 10", 1.4)],
    checker: [12, `<path d="M0 0h6v6H0z M6 6h6v6H6z" fill="${ink(0.92)}" />`],
    triangles: [14, `<path d="M7 3 L11 10 H3 Z" fill="${ink(0.9)}" />`],
    rings: [16, `<circle cx="8" cy="8" r="5" fill="none" stroke="${ink(0.85)}" stroke-width="1.2" />`],
    pluses: [12, line("M6 3 V9 M3 6 H9", 1.4)],
    hexes: [18, line("M9 1 L16 5 V13 L9 17 L2 13 V5 Z", 1)],
    confetti: [24, dot(3, 4, 1.4) + line("M12 3 l4 3", 1.8) + `<path d="M18 14h3v3h-3z M5 15l3 4h-5z" fill="${ink(0.9)}" />` + line("M11 21 l5 -2", 1.8)],
    noise: [18, dot(2, 3, 0.9) + dot(7, 11, 0.8) + dot(12, 5, 1) + dot(15, 13, 0.9) + dot(4, 15, 0.7)],
  };
  if (config.pattern === "none") return "";
  const [tile, body] = tiles[config.pattern];
  return `<pattern id="fill-pattern" width="${tile}" height="${tile}" patternUnits="userSpaceOnUse" patternTransform="rotate(${config.patternRotate} 50 50) scale(${config.patternScale / 100})">${body}</pattern>`;
}

function backgroundGradient(config: BuilderConfig) {
  const { backgroundColor: a, accentColor: b, thirdColor: c } = config;
  const colors = config.useThirdColor ? [a, b, c] : [a, b];
  const stop = (offset: number, color: string) => `<stop offset="${offset}%" stop-color="${color}" />`;

  let stops = colors.map((color, index) => stop((index / (colors.length - 1)) * 100, color)).join("");
  if (config.gradientType === "split" || config.gradientType === "bands") {
    const list = config.gradientType === "bands" ? [...colors, ...colors] : colors;
    stops = list.map((color, index) => stop((index / list.length) * 100, color) + stop(((index + 1) / list.length) * 100, color)).join("");
  }

  if (config.gradientType === "radial") {
    return `<radialGradient id="bgGradient" cx="35%" cy="30%" r="80%">${stops}</radialGradient>`;
  }
  return `<linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%" gradientTransform="rotate(${config.gradientAngle - 45} 0.5 0.5)">${stops}</linearGradient>`;
}

const flatStyles: StylePreset[] = ["solid", "minimal", "flat", "duotone", "emboss", "sticker", "long"];

export function usesGradient(style: StylePreset) {
  return !flatStyles.includes(style) && !["outlined", "retro", "three-d", "metal", "clay"].includes(style);
}

function resolveBackgroundFill(config: BuilderConfig) {
  if (flatStyles.includes(config.style)) return config.backgroundColor;
  switch (config.style) {
    case "outlined":
      return rgba(config.backgroundColor, 0.14);
    case "retro":
      return "url(#retroGradient)";
    case "three-d":
      return "url(#threeDGradient)";
    case "metal":
      return "url(#metalGradient)";
    case "clay":
      return "url(#clayGradient)";
    default:
      return "url(#bgGradient)";
  }
}

function renderStyleOverlay(config: BuilderConfig, foregroundColor: string) {
  const shape = (attrs: string) => buildShapeMarkup(config.shape, attrs, config.cornerRadius);
  switch (config.style) {
    case "gradient":
      return shape(`fill="url(#shineGradient)" opacity="0.26"`);
    case "duotone":
      return `<path d="M0 100 L100 0 V100 Z" fill="${config.accentColor}" />`;
    case "split":
      return `<rect x="50" y="0" width="50" height="100" fill="${rgba("#000000", 0.18)}" />`;
    case "glass":
      return `<ellipse cx="38" cy="26" rx="34" ry="20" fill="url(#glassGloss)" opacity="0.82" /><rect x="12" y="56" width="76" height="30" fill="${rgba("#ffffff", 0.06)}" />${shape(`fill="none" stroke="${rgba("#ffffff", 0.28)}" stroke-width="1.5"`)}`;
    case "clay":
      return `<g transform="translate(0 -3)">${shape(`fill="none" stroke="${rgba("#ffffff", 0.5)}" stroke-width="4"`)}</g><g transform="translate(0 5)">${shape(`fill="none" stroke="${rgba("#000000", 0.2)}" stroke-width="7"`)}</g>`;
    case "metal":
      return shape(`fill="url(#shineGradient)" opacity="0.4"`);
    case "emboss":
      return `<g transform="translate(2.5 2.5)">${shape(`fill="none" stroke="${rgba("#ffffff", 0.55)}" stroke-width="5"`)}</g><g transform="translate(-2.5 -2.5)">${shape(`fill="none" stroke="${rgba("#000000", 0.3)}" stroke-width="5"`)}</g>`;
    case "sticker":
      return shape(`fill="none" stroke="#ffffff" stroke-width="11"`);
    case "neon":
      return `${shape(`fill="${rgba(config.accentColor, 0.08)}"`)}${shape(`fill="none" stroke="${rgba(foregroundColor, 0.24)}" stroke-width="1.6"`)}`;
    case "retro":
      return `${shape(`fill="url(#shineGradient)" opacity="0.12"`)}${shape(`fill="none" stroke="${rgba(shiftHex(config.backgroundColor, 18), 0.55)}" stroke-width="2"`)}`;
    case "pixel":
      return shape(`fill="url(#pixelOverlayPattern)" opacity="0.95"`);
    case "shadowed":
      return shape(`fill="url(#shineGradient)" opacity="0.16"`);
    case "three-d":
      return `${shape(`fill="url(#threeDShadow)" opacity="0.55"`)}<path d="M16 72 C34 58 61 58 84 72 V90 H16 Z" fill="${rgba("#000000", 0.18)}" />${shape(`fill="none" stroke="${rgba("#ffffff", 0.14)}" stroke-width="1.4"`)}`;
    case "outlined":
      return shape(`fill="none" stroke="${rgba(foregroundColor, 0.12)}" stroke-width="1.4"`);
    default:
      return "";
  }
}

function wrapAnimated(content: string, animation: AnimationPreset) {
  const centered = (inner: string) => `<g transform="translate(50 50)"><g>${inner}<g transform="translate(-50 -50)">${content}</g></g></g>`;
  const move = (type: string, values: string, dur: string) =>
    `<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${dur}" repeatCount="indefinite" />`;
  switch (animation) {
    case "pulse":
      return centered(move("scale", "1;0.94;1", "1.8s"));
    case "spin":
      return centered(move("rotate", "0;360", "6s"));
    case "wave":
      return centered(move("rotate", "-6;6;-6", "2.2s"));
    case "bounce":
      return centered(move("translate", "0 0;0 -7;0 0;0 -3;0 0", "1.6s"));
    case "float":
      return centered(move("translate", "0 -3;0 3;0 -3", "3s"));
    case "shake":
      return centered(move("translate", "0 0;-3 0;3 0;-3 0;3 0;0 0;0 0;0 0", "1.8s"));
    case "flip":
      return centered(move("scale", "1 1;0 1;-1 1;0 1;1 1", "3s"));
    case "heartbeat":
      return centered(move("scale", "1;1.1;1;1.1;1;1;1", "1.8s"));
    case "blink":
      return `<g><animate attributeName="opacity" values="1;1;0.35;1" dur="1.6s" repeatCount="indefinite" />${content}</g>`;
    default:
      return content;
  }
}

export function displayText(config: BuilderConfig) {
  const text = (config.text.trim() || "FF").slice(0, 4);
  return config.letterCase === "upper" ? text.toUpperCase() : config.letterCase === "lower" ? text.toLowerCase() : text;
}

export function fontWeightFor(font: FontKey, weight: number) {
  const [min, max] = fonts[font].weights;
  return clamp(weight, min, max);
}

function renderMonogram(config: BuilderConfig, foregroundColor: string, embedded: boolean) {
  const raw = displayText(config);
  const length = Array.from(raw).length;
  const wide = config.font === "wide" || config.font === "arcade";
  const fontSize = (length === 1 ? 48 : length === 2 ? 36 : length === 3 ? 28 : 22) * (wide ? 0.72 : 1);
  const tracking = (length === 1 ? 0 : length === 2 ? -1.2 : length === 3 ? -0.8 : -0.5) + config.letterSpacing;
  const family = `${embedded ? "ffembed, " : ""}'${fonts[config.font].family}', ${fonts[config.font].fallback}`;
  const outlined = config.letterOutline > 0;
  const stroke = outlined ? config.outlineColor : config.style === "outlined" ? rgba(foregroundColor, 0.14) : rgba("#020617", 0.18);
  const strokeWidth = outlined ? config.letterOutline : length > 2 ? 0.5 : 0.8;
  return `<text x="50" y="54" text-anchor="middle" dominant-baseline="middle" font-family="${escapeXml(family)}" font-size="${fontSize}" font-weight="${fontWeightFor(config.font, config.fontWeight)}" letter-spacing="${tracking}" fill="${foregroundColor}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round" paint-order="stroke">${escapeXml(raw)}</text>`;
}

function renderBadges(config: BuilderConfig) {
  if (config.mode !== "combo") return "";
  const corners: Record<BadgePosition, [number, number]> = { tl: [-23, -23], tr: [23, -23], bl: [-23, 23], br: [23, 23] };
  const [bx, by] = corners[config.badgePosition];
  const scale = config.badgeSize / 100;
  // The overlay takes the corner above or below the badge so the two never collide.
  const ox = bx;
  const oy = -by;
  const color = config.badgeAutoColor ? config.accentColor : config.badgeColor;
  const overlay = config.overlayEnabled
    ? `<circle cx="${50 + ox}" cy="${50 + oy}" r="${14 * scale}" fill="${rgba(config.backgroundColor, 0.58)}" stroke="${rgba(config.borderColor, 0.84)}" stroke-width="1.8" />${placeContent(renderIconMarkup(config.overlayIcon, color), 0.28 * scale, ox, oy)}`
    : "";
  const badge = config.badgeEnabled
    ? `<circle cx="${50 + bx}" cy="${50 + by}" r="${13 * scale}" fill="${color}" stroke="${rgba(config.borderColor, 0.94)}" stroke-width="2.2" />${placeContent(renderIconMarkup(config.badgeIcon, readableContrastColor(color)), 0.22 * scale, bx, by)}`
    : "";
  return overlay + badge;
}

function renderImageForeground(config: BuilderConfig, uploadedImageUrl: string | null, foregroundColor: string) {
  if (!uploadedImageUrl) {
    return `${placeContent(renderIconMarkup("cube", foregroundColor), 0.7)}<text x="50" y="82" text-anchor="middle" font-size="8" font-family="monospace" fill="${rgba(foregroundColor, 0.72)}">UPLOAD</text>`;
  }

  const scale = clamp(config.imageScale, 60, 100) / 100;
  const size = 64 * scale;
  const inset = (100 - size) / 2;
  const href = escapeXml(uploadedImageUrl);
  const outline = buildImageMaskMarkup(config.imageCrop).replace(" />", ` fill="none" stroke="${rgba(foregroundColor, 0.22)}" stroke-width="1.6" />`);

  return `<g clip-path="url(#imageClip)" image-rendering="${config.pixelateImage ? "pixelated" : "auto"}"><image href="${href}" x="${inset}" y="${inset}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice" /></g>${outline}`;
}

function renderForeground(config: BuilderConfig, uploadedImageUrl: string | null, color: string, embedded: boolean) {
  switch (config.mode) {
    case "icon":
      return placeContent(renderIconMarkup(config.primaryIcon, color), 0.82, 0, 1);
    case "combo":
      return placeContent(renderIconMarkup(config.primaryIcon, color), 0.78, -4, 2);
    case "emoji":
      return `<text x="50" y="53" text-anchor="middle" dominant-baseline="middle" font-size="48" font-family="'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif">${escapeXml(config.emoji || "🚀")}</text>`;
    case "image":
      return renderImageForeground(config, uploadedImageUrl, color);
    default:
      return renderMonogram(config, color, embedded);
  }
}

export type LayerId = "depth" | "shape" | "pattern" | "border" | "mark" | "badge";

export interface Layer {
  id: LayerId;
  label: string;
  markup: string;
}

/** Builds the icon as separate layers so the 3D stage can pull them apart. */
export function buildLayers(config: BuilderConfig, uploadedImageUrl: string | null, fontCss = "") {
  const radius = config.cornerRadius;
  const shape = (attrs: string) => buildShapeMarkup(config.shape, attrs, radius);
  const foregroundColor =
    config.optimizeContrast && !config.transparent
      ? ensureReadableForeground(config.backgroundColor, config.foregroundColor)
      : config.foregroundColor;
  const borderColor = config.optimizeContrast ? shiftHex(foregroundColor, foregroundColor === "#ffffff" ? -62 : 62) : config.borderColor;
  const borderWidth = config.optimizeContrast ? Math.max(config.borderWidth, 2) : config.borderWidth;
  const strokeWidth = config.style === "outlined" ? Math.max(borderWidth, 4) : borderWidth;
  const patternColor = config.patternAutoColor ? foregroundColor : config.patternColor;
  const shadowBase = config.shadowAutoColor ? config.backgroundColor : config.shadowColor;
  const strength = config.shadowAutoColor ? 1 : 1.8;

  const filter = (id: string, dy: number, blur: number, alpha: number) =>
    `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="${config.shadowX}" dy="${dy + config.shadowY}" stdDeviation="${blur}" flood-color="${rgba(shadowBase, alpha * strength)}" /></filter>`;

  const stops = (list: string[]) => list.map((color, index) => `<stop offset="${(index / (list.length - 1)) * 100}%" stop-color="${color}" />`).join("");
  const diagonal = (id: string, list: string[]) => `<linearGradient id="${id}" x1="0%" y1="0%" x2="100%" y2="100%">${stops(list)}</linearGradient>`;

  const defs = `<defs>
    ${fontCss ? `<style>${fontCss}</style>` : ""}
    ${backgroundGradient(config)}
    ${diagonal("retroGradient", [shiftHsl(config.backgroundColor, -10, 4, 4), shiftHsl(config.accentColor, 6, 0, 10)])}
    ${diagonal("threeDGradient", [shiftHex(config.backgroundColor, 24), config.backgroundColor, shiftHex(config.accentColor, -18)])}
    ${diagonal("metalGradient", [shiftHex(config.backgroundColor, 70), shiftHex(config.backgroundColor, -40), shiftHex(config.backgroundColor, 50), shiftHex(config.backgroundColor, -60), config.accentColor])}
    <radialGradient id="clayGradient" cx="35%" cy="28%" r="85%">${stops([shiftHex(config.backgroundColor, 38), config.backgroundColor, shiftHex(config.backgroundColor, -28)])}</radialGradient>
    <linearGradient id="threeDShadow" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="${rgba("#ffffff", 0.12)}" /><stop offset="100%" stop-color="${rgba("#000000", 0.24)}" /></linearGradient>
    <linearGradient id="shineGradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="${rgba("#ffffff", 0.36)}" /><stop offset="45%" stop-color="${rgba("#ffffff", 0.08)}" /><stop offset="100%" stop-color="${rgba("#ffffff", 0)}" /></linearGradient>
    <linearGradient id="glassGloss" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${rgba("#ffffff", 0.62)}" /><stop offset="100%" stop-color="${rgba("#ffffff", 0)}" /></linearGradient>
    ${patternDefinition(config, patternColor)}
    <pattern id="pixelOverlayPattern" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="${rgba(foregroundColor, 0.08)}" /><rect x="4" y="4" width="4" height="4" fill="${rgba(foregroundColor, 0.14)}" /><rect y="4" width="2" height="2" fill="${rgba(foregroundColor, 0.16)}" /></pattern>
    <clipPath id="shapeClip">${shape("")}</clipPath>
    <clipPath id="imageClip">${buildImageMaskMarkup(config.imageCrop)}</clipPath>
    ${filter("baseShadow", Math.max(2, Math.round(config.shadow / 7)), Math.max(2, config.shadow / 8), 0.24)}
    ${filter("softShadow", Math.max(2, Math.round(config.shadow / 8)), Math.max(3, config.shadow / 6), 0.28)}
    ${filter("deepShadow", Math.max(4, Math.round(config.shadow / 4)), Math.max(4, config.shadow / 5), 0.34)}
    <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="${rgba(config.accentColor, 0.65)}" /><feDropShadow dx="0" dy="0" stdDeviation="7" flood-color="${rgba(config.accentColor, 0.4)}" /></filter>
    <filter id="foregroundGlow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="0" stdDeviation="2.3" flood-color="${rgba(foregroundColor, 0.78)}" /></filter>
    <filter id="foregroundShadow" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.8" flood-color="${rgba("#020617", 0.22)}" /></filter>
  </defs>`;

  // Extrusion: stacked copies of the shape, with the artwork shrunk so the sides stay in frame.
  const angle = (config.depthAngle * Math.PI) / 180;
  const dx = Math.cos(angle) * config.depth;
  const dy = Math.sin(angle) * config.depth;
  const sideColor = config.depthAutoColor ? shiftHex(config.backgroundColor, -70) : config.depthColor;
  const fit = config.depth
    ? `translate(50 50) scale(${(1 - config.depth / 120).toFixed(3)}) translate(${(-50 - dx / 2).toFixed(2)} ${(-50 - dy / 2).toFixed(2)})`
    : "";
  const framed = (markup: string) => (fit && markup ? `<g transform="${fit}">${markup}</g>` : markup);

  let depth = "";
  for (let step = config.depth; step > 0; step -= 0.5) {
    depth += `<g transform="translate(${((dx * step) / config.depth).toFixed(2)} ${((dy * step) / config.depth).toFixed(2)})">${shape(`fill="${sideColor}"`)}</g>`;
  }

  const backgroundFilter =
    config.style === "neon" ? "url(#neonGlow)" : config.style === "glass" ? "url(#softShadow)" : config.style === "shadowed" || config.style === "three-d" ? "url(#deepShadow)" : "url(#baseShadow)";
  const background = config.transparent
    ? ""
    : `<g${config.shadow || config.style === "neon" ? ` filter="${backgroundFilter}"` : ""}>${shape(`fill="${resolveBackgroundFill(config)}"`)}</g><g clip-path="url(#shapeClip)">${renderStyleOverlay(config, foregroundColor)}</g>`;

  const pattern =
    config.pattern === "none" || config.transparent
      ? ""
      : `<g clip-path="url(#shapeClip)">${shape(`fill="url(#fill-pattern)" opacity="${config.patternOpacity / 100}"`)}</g>`;

  const dash = config.borderStyle === "dashed" ? ` stroke-dasharray="7 4"` : config.borderStyle === "dotted" ? ` stroke-dasharray="0.1 ${strokeWidth * 2}" stroke-linecap="round"` : "";
  let border = "";
  if (borderWidth > 0 && !config.transparent) {
    border = shape(`fill="none" stroke="${borderColor}" stroke-width="${strokeWidth}" stroke-opacity="0.96"${dash}`);
    if (config.borderStyle === "double") {
      border += `<g transform="translate(50 50) scale(0.84) translate(-50 -50)">${shape(`fill="none" stroke="${borderColor}" stroke-width="${Math.max(1, strokeWidth / 2)}"`)}</g>`;
    }
  }

  const transform = `translate(${50 + config.markX} ${50 + config.markY}) rotate(${config.markRotate}) scale(${config.markScale / 100}) translate(-50 -50)`;
  const content = renderForeground(config, uploadedImageUrl, foregroundColor, Boolean(fontCss));
  let longShadow = "";
  if (config.style === "long") {
    const shadowContent = renderForeground(config, uploadedImageUrl, "#000000", Boolean(fontCss));
    for (let step = 40; step > 0; step -= 2) {
      longShadow += `<g transform="translate(${step} ${step})"><g transform="${transform}">${shadowContent}</g></g>`;
    }
    longShadow = `<g clip-path="url(#shapeClip)"><g opacity="0.16" filter="brightness(0)">${longShadow}</g></g>`;
  }
  const mark = `${longShadow}<g filter="${config.style === "neon" ? "url(#foregroundGlow)" : "url(#foregroundShadow)"}"><g transform="${transform}">${wrapAnimated(content, config.animation)}</g></g>`;

  const layers: Layer[] = [
    { id: "depth", label: "Depth", markup: framed(depth) },
    { id: "shape", label: "Background", markup: framed(background) },
    { id: "pattern", label: "Pattern", markup: framed(pattern) },
    { id: "border", label: "Border", markup: framed(border) },
    { id: "mark", label: "Mark", markup: framed(mark) },
    { id: "badge", label: "Badges", markup: framed(renderBadges(config)) },
  ];

  return { defs, layers: layers.filter((layer) => layer.markup) };
}

export function wrapSvg(config: BuilderConfig, body: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512" role="img" aria-label="Generated favicon" shape-rendering="${config.style === "pixel" ? "crispEdges" : "geometricPrecision"}">${body}</svg>`;
}

export function renderSvg(config: BuilderConfig, uploadedImageUrl: string | null, fontCss = "") {
  const imageSignature = uploadedImageUrl ? `${uploadedImageUrl.length}:${uploadedImageUrl.slice(0, 64)}` : "no-image";
  const cacheKey = `${JSON.stringify(config)}|${imageSignature}|${fontCss.length}`;
  const cached = svgCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const { defs, layers } = buildLayers(config, uploadedImageUrl, fontCss);
  const svg = wrapSvg(config, defs + layers.map((layer) => layer.markup).join(""));
  remember(svgCache, cacheKey, svg);
  return svg;
}

const fontCache = new Map<string, Promise<string>>();

/**
 * An SVG used as an image cannot see page fonts, so the chosen font is embedded.
 * The whole Latin subset is requested, so the user's letters are never sent anywhere.
 */
export function loadFontCss(font: FontKey, weight: number) {
  const chosen = fontWeightFor(font, weight);
  const key = `${font}:${chosen}`;
  let pending = fontCache.get(key);
  if (!pending) {
    pending = (async () => {
      const family = fonts[font].family.replace(/ /g, "+");
      const response = await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${chosen}`);
      if (!response.ok) throw new Error("Font request failed.");
      const css = await response.text();
      const url = /\/\* latin \*\/[^}]*?url\((https:[^)]+)\)/.exec(css)?.[1] ?? /url\((https:[^)]+)\)/.exec(css)?.[1];
      if (!url) throw new Error("Font file not found.");
      const file = await fetch(url);
      if (!file.ok) throw new Error("Font download failed.");
      const data = await fileToDataUrl(await file.blob());
      return `@font-face{font-family:ffembed;font-weight:${chosen};src:url(${data});}`;
    })();
    pending.catch(() => fontCache.delete(key));
    fontCache.set(key, pending);
  }
  return pending;
}

export async function rasterizeSvg(svg: string, size: number) {
  const key = `${size}:${svg}`;
  const cached = pngCache.get(key);
  if (cached) {
    return cached;
  }

  const pending = new Promise<Blob>((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const context = canvas.getContext("2d");
      if (!context) {
        reject(new Error("Canvas is not available in this browser."));
        return;
      }
      context.clearRect(0, 0, size, size);
      context.drawImage(image, 0, 0, size, size);
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error("PNG generation failed."));
          return;
        }
        resolve(blob);
      }, "image/png");
    };
    image.onerror = () => reject(new Error("Unable to render SVG into PNG."));
    image.src = svgToDataUrl(svg);
  });

  remember(pngCache, key, pending);
  return pending;
}

export async function generateIco(svg: string) {
  const key = `ico:${svg}`;
  const cached = icoCache.get(key);
  if (cached) {
    return cached;
  }

  const pending = (async () => {
    const iconSizes = [16, 32, 48, 64];
    const pngs = await Promise.all(
      iconSizes.map(async (size) => ({
        size,
        bytes: new Uint8Array(await (await rasterizeSvg(svg, size)).arrayBuffer()),
      })),
    );

    const headerSize = 6 + pngs.length * 16;
    const output = new Uint8Array(headerSize + pngs.reduce((sum, item) => sum + item.bytes.length, 0));
    const view = new DataView(output.buffer);
    view.setUint16(0, 0, true);
    view.setUint16(2, 1, true);
    view.setUint16(4, pngs.length, true);

    let offset = headerSize;
    pngs.forEach((item, index) => {
      const entryOffset = 6 + index * 16;
      output[entryOffset] = item.size >= 256 ? 0 : item.size;
      output[entryOffset + 1] = item.size >= 256 ? 0 : item.size;
      output[entryOffset + 2] = 0;
      output[entryOffset + 3] = 0;
      view.setUint16(entryOffset + 4, 1, true);
      view.setUint16(entryOffset + 6, 32, true);
      view.setUint32(entryOffset + 8, item.bytes.length, true);
      view.setUint32(entryOffset + 12, offset, true);
      output.set(item.bytes, offset);
      offset += item.bytes.length;
    });

    return new Blob([output], { type: "image/x-icon" });
  })();

  remember(icoCache, key, pending);
  return pending;
}

export function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function buildManifest(name: string, backgroundColor: string) {
  return JSON.stringify(
    {
      name,
      short_name: name.slice(0, 12),
      theme_color: backgroundColor,
      background_color: "#020617",
      display: "standalone",
      icons: [
        { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
        { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
        { src: "/mstile-150x150.png", sizes: "150x150", type: "image/png" },
      ],
    },
    null,
    2,
  );
}

export function buildBrowserConfig(backgroundColor: string) {
  return `<?xml version="1.0" encoding="utf-8"?>
<browserconfig>
  <msapplication>
    <tile>
      <square150x150logo src="/mstile-150x150.png"/>
      <TileColor>${backgroundColor}</TileColor>
    </tile>
  </msapplication>
</browserconfig>`;
}

export function buildHtmlSnippet(backgroundColor: string) {
  return `<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="${backgroundColor}">`;
}

export function fileToDataUrl(file: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Failed to read uploaded file."));
    reader.readAsDataURL(file);
  });
}

function loadImage(source: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not load uploaded image."));
    image.src = source;
  });
}

function colorDistance(r1: number, g1: number, b1: number, r2: number, g2: number, b2: number) {
  return Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);
}

function drawRoundedRectPath(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.lineTo(x + width - r, y);
  context.quadraticCurveTo(x + width, y, x + width, y + r);
  context.lineTo(x + width, y + height - r);
  context.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  context.lineTo(x + r, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - r);
  context.lineTo(x, y + r);
  context.quadraticCurveTo(x, y, x + r, y);
  context.closePath();
}

function averageCornerColor(data: Uint8ClampedArray, width: number, height: number) {
  const samples: Array<[number, number]> = [
    [10, 10],
    [width - 11, 10],
    [10, height - 11],
    [width - 11, height - 11],
    [Math.floor(width / 2), 10],
    [10, Math.floor(height / 2)],
  ];

  const result = samples.reduce(
    (acc, [x, y]) => {
      const index = (y * width + x) * 4;
      acc.r += data[index];
      acc.g += data[index + 1];
      acc.b += data[index + 2];
      return acc;
    },
    { r: 0, g: 0, b: 0 },
  );

  return {
    r: result.r / samples.length,
    g: result.g / samples.length,
    b: result.b / samples.length,
  };
}

export async function processUploadedImage(source: string, config: BuilderConfig) {
  const image = await loadImage(source);
  const size = 512;
  const workingCanvas = document.createElement("canvas");
  workingCanvas.width = size;
  workingCanvas.height = size;
  const workingContext = workingCanvas.getContext("2d");

  if (!workingContext) {
    throw new Error("Canvas processing is not available.");
  }

  workingContext.clearRect(0, 0, size, size);

  if (config.autoCrop) {
    const sourceSize = Math.min(image.width, image.height);
    const sx = (image.width - sourceSize) / 2;
    const sy = (image.height - sourceSize) / 2;
    workingContext.drawImage(image, sx, sy, sourceSize, sourceSize, 0, 0, size, size);
  } else {
    const scale = Math.min(size / image.width, size / image.height);
    const width = image.width * scale;
    const height = image.height * scale;
    const dx = (size - width) / 2;
    const dy = (size - height) / 2;
    workingContext.drawImage(image, 0, 0, image.width, image.height, dx, dy, width, height);
  }

  if (config.removeBackground) {
    const imageData = workingContext.getImageData(0, 0, size, size);
    const data = imageData.data;
    const average = averageCornerColor(data, size, size);

    for (let index = 0; index < data.length; index += 4) {
      const distance = colorDistance(data[index], data[index + 1], data[index + 2], average.r, average.g, average.b);
      if (distance < config.removeThreshold) {
        const softness = distance / Math.max(1, config.removeThreshold);
        data[index + 3] = Math.round(data[index + 3] * softness * softness);
      }
    }

    workingContext.putImageData(imageData, 0, 0);
  }

  let sourceCanvas = workingCanvas;

  if (config.pixelateImage) {
    const smallCanvas = document.createElement("canvas");
    smallCanvas.width = 64;
    smallCanvas.height = 64;
    const smallContext = smallCanvas.getContext("2d");
    if (!smallContext) {
      throw new Error("Pixel pipeline unavailable.");
    }
    smallContext.imageSmoothingEnabled = false;
    smallContext.clearRect(0, 0, 64, 64);
    smallContext.drawImage(sourceCanvas, 0, 0, 64, 64);

    const upscaled = document.createElement("canvas");
    upscaled.width = size;
    upscaled.height = size;
    const upscaledContext = upscaled.getContext("2d");
    if (!upscaledContext) {
      throw new Error("Upscale pipeline unavailable.");
    }
    upscaledContext.imageSmoothingEnabled = false;
    upscaledContext.clearRect(0, 0, size, size);
    upscaledContext.drawImage(smallCanvas, 0, 0, 64, 64, 0, 0, size, size);
    sourceCanvas = upscaled;
  }

  const outputCanvas = document.createElement("canvas");
  outputCanvas.width = size;
  outputCanvas.height = size;
  const outputContext = outputCanvas.getContext("2d");

  if (!outputContext) {
    throw new Error("Output pipeline unavailable.");
  }

  outputContext.clearRect(0, 0, size, size);
  outputContext.save();

  if (config.imageCrop === "circle") {
    outputContext.beginPath();
    outputContext.arc(size / 2, size / 2, size * 0.42, 0, Math.PI * 2);
    outputContext.closePath();
    outputContext.clip();
  } else if (config.imageCrop === "rounded") {
    drawRoundedRectPath(outputContext, size * 0.11, size * 0.11, size * 0.78, size * 0.78, size * 0.18);
    outputContext.clip();
  } else {
    drawRoundedRectPath(outputContext, size * 0.1, size * 0.1, size * 0.8, size * 0.8, size * 0.04);
    outputContext.clip();
  }

  outputContext.drawImage(sourceCanvas, 0, 0, size, size);
  outputContext.restore();

  return outputCanvas.toDataURL("image/png");
}
