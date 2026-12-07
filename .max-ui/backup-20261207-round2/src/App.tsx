import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import JSZip from "jszip";

type Shape =
  | "circle"
  | "square"
  | "rounded-square"
  | "hexagon"
  | "diamond"
  | "triangle"
  | "shield"
  | "star"
  | "blob";

type StylePreset =
  | "minimal"
  | "flat"
  | "gradient"
  | "neon"
  | "glass"
  | "retro"
  | "pixel"
  | "outlined"
  | "solid"
  | "shadowed"
  | "three-d";

type PatternPreset = "none" | "grid" | "dots" | "diagonal" | "waves" | "checker" | "noise";
type Mode = "monogram" | "icon" | "combo" | "image";
type FontKey = "sans" | "serif" | "mono" | "display" | "slab" | "rounded";
type AnimationPreset = "none" | "pulse" | "spin" | "blink" | "wave";
type ImageCrop = "square" | "circle" | "rounded";
type ThemeMode = "dark" | "light";
type IconKey =
  | "code"
  | "rocket"
  | "lightning"
  | "gear"
  | "terminal"
  | "database"
  | "cloud"
  | "shield"
  | "flame"
  | "cube";

interface BuilderConfig {
  mode: Mode;
  text: string;
  primaryIcon: IconKey;
  overlayIcon: IconKey;
  badgeIcon: IconKey;
  shape: Shape;
  style: StylePreset;
  pattern: PatternPreset;
  font: FontKey;
  animation: AnimationPreset;
  baseColor: string;
  backgroundColor: string;
  accentColor: string;
  foregroundColor: string;
  borderColor: string;
  borderWidth: number;
  shadow: number;
  overlayEnabled: boolean;
  badgeEnabled: boolean;
  optimizeContrast: boolean;
  autoCrop: boolean;
  imageCrop: ImageCrop;
  removeBackground: boolean;
  removeThreshold: number;
  pixelateImage: boolean;
  imageScale: number;
}

interface GeneratedPalette {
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

const sizeOptions = [16, 32, 48, 64, 128, 150, 180, 192, 256, 512] as const;
const packagePngSizes = [16, 32, 48, 64, 128, 150, 180, 192, 256, 512] as const;

const defaultConfig: BuilderConfig = {
  mode: "monogram",
  text: "FF",
  primaryIcon: "rocket",
  overlayIcon: "code",
  badgeIcon: "lightning",
  shape: "rounded-square",
  style: "gradient",
  pattern: "grid",
  font: "display",
  animation: "none",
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
  imageCrop: "rounded",
  removeBackground: false,
  removeThreshold: 44,
  pixelateImage: false,
  imageScale: 90,
};

const shapeLabels: Record<Shape, string> = {
  circle: "Circle",
  square: "Square",
  "rounded-square": "Rounded square",
  hexagon: "Hexagon",
  diamond: "Diamond",
  triangle: "Triangle",
  shield: "Shield",
  star: "Star",
  blob: "Blob",
};

const styleLabels: Record<StylePreset, string> = {
  minimal: "Minimal",
  flat: "Flat",
  gradient: "Gradient",
  neon: "Neon",
  glass: "Glass",
  retro: "Retro",
  pixel: "Pixel",
  outlined: "Outlined",
  solid: "Solid",
  shadowed: "Shadowed",
  "three-d": "3D illusion",
};

const patternLabels: Record<PatternPreset, string> = {
  none: "None",
  grid: "Grid",
  dots: "Dots",
  diagonal: "Diagonal lines",
  waves: "Waves",
  checker: "Checkerboard",
  noise: "Noise",
};

const animationLabels: Record<AnimationPreset, string> = {
  none: "Static",
  pulse: "Pulse",
  spin: "Spin",
  blink: "Blink",
  wave: "Wave",
};

const fontStacks: Record<FontKey, string> = {
  sans: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  serif: "'DM Serif Display', Georgia, Cambria, 'Times New Roman', serif",
  mono: "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace",
  display: "'Space Grotesk', 'Avenir Next', 'Segoe UI', Inter, system-ui, sans-serif",
  slab: "'Rockwell', 'Roboto Slab', Georgia, serif",
  rounded: "'Nunito', 'Trebuchet MS', 'Avenir Next Rounded', sans-serif",
};

const fontLabels: Record<FontKey, string> = {
  sans: "Sans",
  serif: "Serif",
  mono: "Mono",
  display: "Display",
  slab: "Slab",
  rounded: "Rounded",
};

const modeLabels: Record<Mode, string> = {
  monogram: "Monogram",
  icon: "Icon",
  combo: "Combo",
  image: "Upload",
};

const cropLabels: Record<ImageCrop, string> = {
  square: "Square crop",
  circle: "Circle crop",
  rounded: "Rounded crop",
};

const iconLabels: Record<IconKey, string> = {
  code: "Code",
  rocket: "Rocket",
  lightning: "Lightning",
  gear: "Gear",
  terminal: "Terminal",
  database: "Database",
  cloud: "Cloud",
  shield: "Shield",
  flame: "Flame",
  cube: "Cube",
};

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function clamp(value: number, min: number, max: number) {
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

function hexToRgb(hex: string) {
  const normalized = normalizeHex(hex).replace("#", "");
  const numeric = Number.parseInt(normalized, 16);
  return {
    r: (numeric >> 16) & 255,
    g: (numeric >> 8) & 255,
    b: numeric & 255,
  };
}

function rgbToHex(r: number, g: number, b: number) {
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

function shiftHex(hex: string, amount: number) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r + amount, g + amount, b + amount);
}

function shiftHsl(hex: string, hShift: number, sShift: number, lShift: number) {
  const { r, g, b } = hexToRgb(hex);
  const { h, s, l } = rgbToHsl(r, g, b);
  return hslToHex(h + hShift, clamp(s + sShift, 0, 100), clamp(l + lShift, 0, 100));
}

function rgba(hex: string, alpha: number) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${clamp(alpha, 0, 1)})`;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function svgToDataUrl(svg: string) {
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

function generatePalette(baseColor: string): GeneratedPalette {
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

function buildShapeMarkup(shape: Shape, attrs: string) {
  switch (shape) {
    case "circle":
      return `<circle cx="50" cy="50" r="40" ${attrs} />`;
    case "square":
      return `<rect x="14" y="14" width="72" height="72" ${attrs} />`;
    case "rounded-square":
      return `<rect x="12" y="12" width="76" height="76" rx="22" ${attrs} />`;
    case "hexagon":
      return `<path d="M50 10 L81 28 L81 72 L50 90 L19 72 L19 28 Z" ${attrs} />`;
    case "diamond":
      return `<path d="M50 10 L88 50 L50 90 L12 50 Z" ${attrs} />`;
    case "triangle":
      return `<path d="M50 12 L88 84 L12 84 Z" ${attrs} />`;
    case "shield":
      return `<path d="M50 10 L82 22 V48 C82 67 69 82 50 90 C31 82 18 67 18 48 V22 Z" ${attrs} />`;
    case "star":
      return `<path d="M50 10 L59 36 L87 36 L64 53 L72 81 L50 64 L28 81 L36 53 L13 36 L41 36 Z" ${attrs} />`;
    case "blob":
      return `<path d="M22 31 C24 17 37 8 51 11 C68 7 84 15 88 30 C92 43 83 54 86 68 C89 84 78 94 62 90 C48 96 30 93 19 81 C8 70 11 52 14 40 C16 35 20 36 22 31 Z" ${attrs} />`;
    default:
      return `<rect x="12" y="12" width="76" height="76" rx="22" ${attrs} />`;
  }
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

function renderIconMarkup(icon: IconKey, color: string) {
  const commonStroke = `stroke="${color}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
  switch (icon) {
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

function resolveBackgroundFill(config: BuilderConfig) {
  switch (config.style) {
    case "solid":
    case "minimal":
    case "flat":
      return config.backgroundColor;
    case "outlined":
      return rgba(config.backgroundColor, 0.14);
    case "retro":
      return "url(#retroGradient)";
    case "three-d":
      return "url(#threeDGradient)";
    default:
      return "url(#bgGradient)";
  }
}

function renderPatternOverlay(config: BuilderConfig, color: string) {
  const opacity = config.pattern === "noise" ? 0.35 : config.pattern === "checker" ? 0.28 : 0.24;
  switch (config.pattern) {
    case "grid":
      return buildShapeMarkup(config.shape, `fill="url(#gridPattern)" opacity="${opacity}"`);
    case "dots":
      return buildShapeMarkup(config.shape, `fill="url(#dotsPattern)" opacity="${opacity}"`);
    case "diagonal":
      return buildShapeMarkup(config.shape, `fill="url(#diagonalPattern)" opacity="${opacity}"`);
    case "waves":
      return buildShapeMarkup(config.shape, `fill="url(#wavesPattern)" opacity="${opacity}"`);
    case "checker":
      return buildShapeMarkup(config.shape, `fill="url(#checkerPattern)" opacity="${opacity}"`);
    case "noise":
      return buildShapeMarkup(config.shape, `fill="url(#noisePattern)" opacity="${opacity}"`);
    default:
      return buildShapeMarkup(config.shape, `fill="${rgba(color, 0)}" opacity="0"`);
  }
}

function renderStyleOverlay(config: BuilderConfig, foregroundColor: string) {
  switch (config.style) {
    case "gradient":
      return buildShapeMarkup(config.shape, `fill="url(#shineGradient)" opacity="0.26"`);
    case "glass":
      return `<g clip-path="url(#shapeClip)"><ellipse cx="38" cy="26" rx="34" ry="20" fill="url(#glassGloss)" opacity="0.82" /><rect x="12" y="56" width="76" height="30" fill="${rgba("#ffffff", 0.06)}" /></g>${buildShapeMarkup(
        config.shape,
        `fill="none" stroke="${rgba("#ffffff", 0.28)}" stroke-width="1.5"`,
      )}`;
    case "neon":
      return `${buildShapeMarkup(config.shape, `fill="${rgba(config.accentColor, 0.08)}"`)}${buildShapeMarkup(
        config.shape,
        `fill="none" stroke="${rgba(foregroundColor, 0.24)}" stroke-width="1.6"`,
      )}`;
    case "retro":
      return `${buildShapeMarkup(config.shape, `fill="url(#shineGradient)" opacity="0.12"`)}${buildShapeMarkup(
        config.shape,
        `fill="none" stroke="${rgba(shiftHex(config.backgroundColor, 18), 0.55)}" stroke-width="2"`,
      )}`;
    case "pixel":
      return buildShapeMarkup(config.shape, `fill="url(#pixelOverlayPattern)" opacity="0.95"`);
    case "shadowed":
      return buildShapeMarkup(config.shape, `fill="url(#shineGradient)" opacity="0.16"`);
    case "three-d":
      return `<g clip-path="url(#shapeClip)">${buildShapeMarkup(config.shape, `fill="url(#threeDShadow)" opacity="0.55"`)}<path d="M16 72 C34 58 61 58 84 72 V90 H16 Z" fill="${rgba("#000000", 0.18)}" /></g>${buildShapeMarkup(
        config.shape,
        `fill="none" stroke="${rgba("#ffffff", 0.14)}" stroke-width="1.4"`,
      )}`;
    case "outlined":
      return buildShapeMarkup(config.shape, `fill="none" stroke="${rgba(foregroundColor, 0.12)}" stroke-width="1.4"`);
    default:
      return "";
  }
}

function wrapAnimated(content: string, animation: AnimationPreset) {
  switch (animation) {
    case "pulse":
      return `<g transform="translate(50 50)"><g><animateTransform attributeName="transform" type="scale" values="1;0.94;1" dur="1.8s" repeatCount="indefinite" /><g transform="translate(-50 -50)">${content}</g></g></g>`;
    case "spin":
      return `<g transform="translate(50 50)"><g><animateTransform attributeName="transform" type="rotate" values="0;360" dur="6s" repeatCount="indefinite" /><g transform="translate(-50 -50)">${content}</g></g></g>`;
    case "blink":
      return `<g><animate attributeName="opacity" values="1;1;0.35;1" dur="1.6s" repeatCount="indefinite" />${content}</g>`;
    case "wave":
      return `<g transform="translate(50 50)"><g><animateTransform attributeName="transform" type="rotate" values="-6;6;-6" dur="2.2s" repeatCount="indefinite" /><g transform="translate(-50 -50)">${content}</g></g></g>`;
    default:
      return content;
  }
}

function renderMonogram(config: BuilderConfig, foregroundColor: string) {
  const safeText = escapeXml((config.text.trim() || "FF").slice(0, 4).toUpperCase());
  const fontSize = safeText.length === 1 ? 48 : safeText.length === 2 ? 36 : safeText.length === 3 ? 28 : 22;
  const letterSpacing = safeText.length === 1 ? "0" : safeText.length === 2 ? "-1.2" : safeText.length === 3 ? "-0.8" : "-0.5";
  const strokeColor = config.style === "outlined" ? rgba(foregroundColor, 0.14) : rgba("#020617", 0.18);
  return `<text x="50" y="54" text-anchor="middle" dominant-baseline="middle" font-family="${escapeXml(
    fontStacks[config.font],
  )}" font-size="${fontSize}" font-weight="800" letter-spacing="${letterSpacing}" fill="${foregroundColor}" stroke="${strokeColor}" stroke-width="${
    safeText.length > 2 ? 0.5 : 0.8
  }" paint-order="stroke">${safeText}</text>`;
}

function renderIconForeground(config: BuilderConfig, foregroundColor: string) {
  return placeContent(renderIconMarkup(config.primaryIcon, foregroundColor), 0.82, 0, 1);
}

function renderComboForeground(config: BuilderConfig, foregroundColor: string) {
  const base = placeContent(renderIconMarkup(config.primaryIcon, foregroundColor), 0.78, -4, 2);
  const overlay = config.overlayEnabled
    ? `<circle cx="72" cy="31" r="14" fill="${rgba(config.backgroundColor, 0.58)}" stroke="${rgba(config.borderColor, 0.84)}" stroke-width="1.8" />${placeContent(
        renderIconMarkup(config.overlayIcon, config.accentColor),
        0.28,
        22,
        -19,
      )}`
    : "";
  const badge = config.badgeEnabled
    ? `<circle cx="73" cy="73" r="13" fill="${config.accentColor}" stroke="${rgba(config.borderColor, 0.94)}" stroke-width="2.2" />${placeContent(
        renderIconMarkup(config.badgeIcon, readableContrastColor(config.accentColor)),
        0.22,
        23,
        23,
      )}`
    : "";

  return `${base}${overlay}${badge}`;
}

function renderImageForeground(config: BuilderConfig, uploadedImageUrl: string | null, foregroundColor: string) {
  if (!uploadedImageUrl) {
    return `${placeContent(renderIconMarkup("cube", foregroundColor), 0.7)}<text x="50" y="82" text-anchor="middle" font-size="8" font-family="${escapeXml(
      fontStacks.mono,
    )}" fill="${rgba(foregroundColor, 0.72)}">UPLOAD</text>`;
  }

  const scale = clamp(config.imageScale, 60, 100) / 100;
  const size = 64 * scale;
  const inset = (100 - size) / 2;
  const href = escapeXml(uploadedImageUrl);
  const outline = buildImageMaskMarkup(config.imageCrop).replace(
    " />",
    ` fill=\"none\" stroke=\"${rgba(foregroundColor, 0.22)}\" stroke-width=\"1.6\" />`,
  );

  return `<g clip-path="url(#imageClip)" image-rendering="${config.pixelateImage ? "pixelated" : "auto"}"><image href="${href}" x="${inset}" y="${inset}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice" /></g>${outline}`;
}

function renderForeground(config: BuilderConfig, uploadedImageUrl: string | null, foregroundColor: string) {
  switch (config.mode) {
    case "monogram":
      return renderMonogram(config, foregroundColor);
    case "icon":
      return renderIconForeground(config, foregroundColor);
    case "combo":
      return renderComboForeground(config, foregroundColor);
    case "image":
      return renderImageForeground(config, uploadedImageUrl, foregroundColor);
    default:
      return renderMonogram(config, foregroundColor);
  }
}

function renderSvg(config: BuilderConfig, uploadedImageUrl: string | null) {
  const imageSignature = uploadedImageUrl ? `${uploadedImageUrl.length}:${uploadedImageUrl.slice(0, 64)}` : "no-image";
  const cacheKey = `${JSON.stringify(config)}|${imageSignature}`;
  const cached = svgCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const foregroundColor = config.optimizeContrast
    ? ensureReadableForeground(config.backgroundColor, config.foregroundColor)
    : config.foregroundColor;
  const borderColor = config.optimizeContrast ? shiftHex(foregroundColor, foregroundColor === "#ffffff" ? -62 : 62) : config.borderColor;
  const borderWidth = config.optimizeContrast ? Math.max(config.borderWidth, 2) : config.borderWidth;
  const backgroundFill = resolveBackgroundFill(config);
  const backgroundFilter =
    config.style === "neon"
      ? "url(#neonGlow)"
      : config.style === "glass"
        ? "url(#softShadow)"
        : config.style === "shadowed" || config.style === "three-d"
          ? "url(#deepShadow)"
          : "url(#baseShadow)";
  const foregroundFilter = config.style === "neon" ? "url(#foregroundGlow)" : "url(#foregroundShadow)";

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512" role="img" aria-label="Generated favicon" shape-rendering="${
      config.style === "pixel" ? "crispEdges" : "geometricPrecision"
    }">
      <defs>
        <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${config.backgroundColor}" />
          <stop offset="100%" stop-color="${config.accentColor}" />
        </linearGradient>
        <linearGradient id="retroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${shiftHsl(config.backgroundColor, -10, 4, 4)}" />
          <stop offset="100%" stop-color="${shiftHsl(config.accentColor, 6, 0, 10)}" />
        </linearGradient>
        <linearGradient id="threeDGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${shiftHex(config.backgroundColor, 24)}" />
          <stop offset="45%" stop-color="${config.backgroundColor}" />
          <stop offset="100%" stop-color="${shiftHex(config.accentColor, -18)}" />
        </linearGradient>
        <linearGradient id="threeDShadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${rgba("#ffffff", 0.12)}" />
          <stop offset="100%" stop-color="${rgba("#000000", 0.24)}" />
        </linearGradient>
        <linearGradient id="shineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${rgba("#ffffff", 0.36)}" />
          <stop offset="45%" stop-color="${rgba("#ffffff", 0.08)}" />
          <stop offset="100%" stop-color="${rgba("#ffffff", 0)}" />
        </linearGradient>
        <linearGradient id="glassGloss" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${rgba("#ffffff", 0.62)}" />
          <stop offset="100%" stop-color="${rgba("#ffffff", 0)}" />
        </linearGradient>
        <pattern id="gridPattern" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="transparent" />
          <path d="M0 0 H10 M0 0 V10" stroke="${rgba(foregroundColor, 0.62)}" stroke-width="0.7" />
        </pattern>
        <pattern id="dotsPattern" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="${rgba(foregroundColor, 0.9)}" />
          <circle cx="8" cy="7" r="1.2" fill="${rgba(foregroundColor, 0.9)}" />
        </pattern>
        <pattern id="diagonalPattern" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <path d="M0 0 L0 12" stroke="${rgba(foregroundColor, 0.75)}" stroke-width="2" />
        </pattern>
        <pattern id="wavesPattern" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M0 9 C3 3 6 3 9 9 C12 15 15 15 18 9" fill="none" stroke="${rgba(foregroundColor, 0.82)}" stroke-width="1.2" />
        </pattern>
        <pattern id="checkerPattern" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="${rgba(foregroundColor, 0.92)}" />
          <rect x="6" y="6" width="6" height="6" fill="${rgba(foregroundColor, 0.92)}" />
        </pattern>
        <pattern id="noisePattern" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r="0.9" fill="${rgba(foregroundColor, 0.92)}" />
          <circle cx="7" cy="11" r="0.8" fill="${rgba(foregroundColor, 0.72)}" />
          <circle cx="12" cy="5" r="1" fill="${rgba(foregroundColor, 0.88)}" />
          <circle cx="15" cy="13" r="0.9" fill="${rgba(foregroundColor, 0.7)}" />
          <circle cx="4" cy="15" r="0.7" fill="${rgba(foregroundColor, 0.8)}" />
        </pattern>
        <pattern id="pixelOverlayPattern" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect x="0" y="0" width="4" height="4" fill="${rgba(foregroundColor, 0.08)}" />
          <rect x="4" y="4" width="4" height="4" fill="${rgba(foregroundColor, 0.14)}" />
          <rect x="0" y="4" width="2" height="2" fill="${rgba(foregroundColor, 0.16)}" />
        </pattern>
        <clipPath id="shapeClip">${buildShapeMarkup(config.shape, "")}</clipPath>
        <clipPath id="imageClip">${buildImageMaskMarkup(config.imageCrop)}</clipPath>
        <filter id="baseShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="${Math.max(2, Math.round(config.shadow / 7))}" stdDeviation="${Math.max(2, config.shadow / 8)}" flood-color="${rgba(
            config.backgroundColor,
            0.24,
          )}" />
        </filter>
        <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="${Math.max(2, Math.round(config.shadow / 8))}" stdDeviation="${Math.max(3, config.shadow / 6)}" flood-color="${rgba(
            config.backgroundColor,
            0.28,
          )}" />
        </filter>
        <filter id="deepShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="${Math.max(4, Math.round(config.shadow / 4))}" stdDeviation="${Math.max(4, config.shadow / 5)}" flood-color="${rgba(
            config.backgroundColor,
            0.34,
          )}" />
        </filter>
        <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="${rgba(config.accentColor, 0.65)}" />
          <feDropShadow dx="0" dy="0" stdDeviation="7" flood-color="${rgba(config.accentColor, 0.4)}" />
        </filter>
        <filter id="foregroundGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="0" stdDeviation="2.3" flood-color="${rgba(foregroundColor, 0.78)}" />
        </filter>
        <filter id="foregroundShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.8" flood-color="${rgba("#020617", 0.22)}" />
        </filter>
      </defs>
      <rect width="100" height="100" fill="transparent" />
      <g filter="${backgroundFilter}">${buildShapeMarkup(config.shape, `fill="${backgroundFill}"`)}</g>
      <g clip-path="url(#shapeClip)">${renderPatternOverlay(config, foregroundColor)}</g>
      <g clip-path="url(#shapeClip)">${renderStyleOverlay(config, foregroundColor)}</g>
      ${
        borderWidth > 0
          ? buildShapeMarkup(
              config.shape,
              `fill="none" stroke="${borderColor}" stroke-width="${
                config.style === "outlined" ? Math.max(borderWidth, 4) : borderWidth
              }" stroke-opacity="0.96"`,
            )
          : ""
      }
      <g filter="${foregroundFilter}">${wrapAnimated(renderForeground(config, uploadedImageUrl, foregroundColor), config.animation)}</g>
    </svg>
  `.trim();

  svgCache.set(cacheKey, svg);
  return svg;
}

async function rasterizeSvg(svg: string, size: number) {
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

  pngCache.set(key, pending);
  return pending;
}

async function generateIco(svg: string) {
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

  icoCache.set(key, pending);
  return pending;
}

function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function buildManifest(name: string, backgroundColor: string) {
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

function buildBrowserConfig(backgroundColor: string) {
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

function buildHtmlSnippet(backgroundColor: string) {
  return `<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="${backgroundColor}">`;
}

function fileToDataUrl(file: File) {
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

async function processUploadedImage(source: string, config: BuilderConfig) {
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

const shortcuts = [
  ["developer", "Developer"],
  ["monogram", "Monogram"],
  ["startup", "Startup"],
  ["retro", "Retro"],
] as const;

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
  undo?: () => void;
}

function Select<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: T;
  options: Record<T, string>;
  onChange: (value: T) => void;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1 block text-sm text-muted">
        {label}
      </label>
      <select id={id} name={id} value={value} onChange={(event) => onChange(event.target.value as T)} className="field">
        {(Object.entries(options) as Array<[T, string]>).map(([key, text]) => (
          <option key={key} value={key}>
            {text}
          </option>
        ))}
      </select>
    </div>
  );
}

function Slider({
  id,
  label,
  value,
  min,
  max,
  unit = "",
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  unit?: string;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <label htmlFor={id} className="text-muted">
          {label}
        </label>
        <span className="font-mono text-xs tabular-nums">
          {value}
          {unit}
        </span>
      </div>
      <input
        id={id}
        name={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-11 w-full md:h-7"
      />
    </div>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm md:min-h-8">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="size-4" />
      {label}
    </label>
  );
}

function ControlGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3 border-t border-line px-4 py-5 first:border-t-0">
      <h2 className="text-sm font-bold">{title}</h2>
      {children}
    </section>
  );
}

/** Draws the icon into a true 16×16 canvas and scales it up without smoothing. */
function Loupe({ url }: { url: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let active = true;
    const image = new Image();
    image.onload = () => {
      const context = canvasRef.current?.getContext("2d");
      if (!active || !context) {
        return;
      }
      context.clearRect(0, 0, 16, 16);
      context.drawImage(image, 0, 0, 16, 16);
    };
    image.src = url;
    return () => {
      active = false;
    };
  }, [url]);

  return (
    <div className="checker relative aspect-square w-full overflow-hidden rounded-lg border border-line">
      <canvas
        ref={canvasRef}
        width={16}
        height={16}
        role="img"
        aria-label="Your icon at 16 by 16 pixels, enlarged"
        className="size-full [image-rendering:pixelated]"
      />
      <svg viewBox="0 0 16 16" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full text-muted opacity-30">
        <path
          d={Array.from({ length: 15 }, (_, i) => `M${i + 1} 0V16M0 ${i + 1}H16`).join("")}
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          fill="none"
        />
      </svg>
    </div>
  );
}

export function App() {
  const [config, setConfig] = useState<BuilderConfig>(defaultConfig);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const stored = window.localStorage.getItem("ffb-theme");
    return stored === "light" ? "light" : "dark";
  });
  const [downloadSize, setDownloadSize] = useState<number>(512);
  const [busy, setBusy] = useState<string | null>(null);
  const [variationSeed, setVariationSeed] = useState(0);
  const [sourceImageUrl, setSourceImageUrl] = useState<string | null>(null);
  const [processedImageUrl, setProcessedImageUrl] = useState<string | null>(null);
  const [imageBusy, setImageBusy] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);

  const notify = (text: string, extra: Omit<Notice, "text"> = {}) => setNotice({ text, ...extra });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("ffb-theme", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#23272b" : "#e7eaec");
  }, [theme]);

  useEffect(() => {
    if (!sourceImageUrl) {
      setProcessedImageUrl(null);
      return;
    }

    let active = true;
    setImageBusy(true);

    processUploadedImage(sourceImageUrl, config)
      .then((result) => {
        if (active) {
          setProcessedImageUrl(result);
        }
      })
      .catch(() => {
        if (active) {
          setNotice({ text: "Could not process that image. Try a PNG or JPG file.", error: true });
        }
      })
      .finally(() => {
        if (active) {
          setImageBusy(false);
        }
      });

    return () => {
      active = false;
    };
  }, [
    sourceImageUrl,
    config.autoCrop,
    config.imageCrop,
    config.removeBackground,
    config.removeThreshold,
    config.pixelateImage,
    config.imageScale,
  ]);

  useEffect(() => {
    // Errors and undo stay long enough to read and act on.
    if (!notice) {
      return;
    }
    const timeout = window.setTimeout(() => setNotice(null), notice.error || notice.undo ? 8000 : 2400);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  const palettePreview = useMemo(() => generatePalette(config.baseColor), [config.baseColor]);

  const generated = useMemo(() => {
    const started = performance.now();
    const svg = renderSvg(config, processedImageUrl);
    return {
      svg,
      url: svgToDataUrl(svg),
      timeMs: performance.now() - started,
    };
  }, [config, processedImageUrl]);

  const previewName = useMemo(() => {
    switch (config.mode) {
      case "monogram":
        return `${config.text.trim().toUpperCase() || "FF"} favicon`;
      case "icon":
        return `${iconLabels[config.primaryIcon]} favicon`;
      case "combo":
        return `${iconLabels[config.primaryIcon]} + ${iconLabels[config.overlayIcon]} favicon`;
      case "image":
        return sourceImageUrl ? "Uploaded image favicon" : "Image favicon";
      default:
        return "Free favicon";
    }
  }, [config.mode, config.overlayIcon, config.primaryIcon, config.text, sourceImageUrl]);

  const baseFileName = useMemo(() => {
    const primary =
      config.mode === "monogram"
        ? config.text.trim().toLowerCase() || "favicon"
        : config.mode === "image"
          ? "uploaded-image"
          : config.mode === "combo"
            ? `${config.primaryIcon}-${config.overlayIcon}`
            : config.primaryIcon;
    return slugify(`${primary}-${config.shape}-${config.style}-${config.pattern}`) || "favi-forge";
  }, [config.mode, config.overlayIcon, config.pattern, config.primaryIcon, config.shape, config.style, config.text]);

  const htmlSnippet = useMemo(() => buildHtmlSnippet(config.backgroundColor), [config.backgroundColor]);

  const variations = useMemo(() => {
    const shapes: Shape[] = [config.shape, "circle", "hexagon", "blob", "shield", "diamond", "star", "rounded-square"];
    const styles: StylePreset[] = [config.style, "gradient", "glass", "neon", "pixel", "retro", "outlined", "three-d"];
    const patterns: PatternPreset[] = [config.pattern, "none", "grid", "dots", "waves", "checker", "diagonal", "noise"];
    const offsets = [-24, 12, 18, -8, 26, -14, 8, 22];

    return Array.from({ length: 8 }, (_, index) => {
      const palette = generatePalette(shiftHsl(config.baseColor, index * 12 + variationSeed * 9, 6, index % 2 === 0 ? -4 : 6));
      return {
        ...config,
        shape: shapes[(index + variationSeed) % shapes.length],
        style: styles[(index + variationSeed) % styles.length],
        pattern: patterns[(index + variationSeed) % patterns.length],
        backgroundColor: shiftHex(palette.backgroundColor, offsets[index % offsets.length]),
        accentColor: shiftHex(palette.accentColor, offsets[(index + 2) % offsets.length] * -1),
        foregroundColor: palette.foregroundColor,
        borderColor: palette.borderColor,
      } satisfies BuilderConfig;
    });
  }, [config, variationSeed]);

  useEffect(() => {
    document.title = "FaviForge";

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      "content",
      "FaviForge generates monogram, icon, combo, and image-based favicons with responsive previews and instant SVG, PNG, ICO, and ZIP downloads.",
    );

    let favicon = document.querySelector('link[rel="icon"]') as HTMLLinkElement | null;
    if (!favicon) {
      favicon = document.createElement("link");
      favicon.rel = "icon";
      document.head.appendChild(favicon);
    }
    favicon.href = generated.url;
  }, [generated.url]);

  const updateConfig = <K extends keyof BuilderConfig>(key: K, value: BuilderConfig[K]) => {
    setConfig((current) => ({ ...current, [key]: value }));
  };

  const applyGeneratedPalette = () => {
    const palette = generatePalette(config.baseColor);
    setConfig((current) => ({
      ...current,
      backgroundColor: palette.backgroundColor,
      accentColor: palette.accentColor,
      foregroundColor: palette.foregroundColor,
      borderColor: palette.borderColor,
    }));
    notify("Applied the palette to your icon.");
  };

  const randomizeVariants = () => {
    setVariationSeed((value) => value + 1);
    const palette = generatePalette(shiftHsl(config.baseColor, 30, 8, 3));
    setConfig((current) => ({
      ...current,
      baseColor: shiftHsl(current.baseColor, 24, 8, 3),
      backgroundColor: palette.backgroundColor,
      accentColor: palette.accentColor,
      foregroundColor: palette.foregroundColor,
      borderColor: palette.borderColor,
    }));
  };

  const resetBuilder = () => {
    const previous = { config, sourceImageUrl, variationSeed };
    setConfig(defaultConfig);
    setSourceImageUrl(null);
    setProcessedImageUrl(null);
    setVariationSeed(0);
    notify("Reset to the default icon.", {
      undo: () => {
        setConfig(previous.config);
        setSourceImageUrl(previous.sourceImageUrl);
        setVariationSeed(previous.variationSeed);
        setNotice(null);
      },
    });
  };

  const applyQuickPreset = (preset: "developer" | "monogram" | "startup" | "retro") => {
    const palette =
      preset === "developer"
        ? generatePalette("#0ea5e9")
        : preset === "monogram"
          ? generatePalette("#0f766e")
          : preset === "startup"
            ? generatePalette("#f97316")
            : generatePalette("#22c55e");

    if (preset === "developer") {
      setConfig({
        ...defaultConfig,
        mode: "icon",
        primaryIcon: "terminal",
        shape: "rounded-square",
        style: "glass",
        pattern: "grid",
        font: "mono",
        animation: "none",
        ...palette,
      });
    }

    if (preset === "monogram") {
      setConfig({
        ...defaultConfig,
        mode: "monogram",
        text: "AK",
        shape: "circle",
        style: "gradient",
        pattern: "none",
        font: "display",
        animation: "pulse",
        ...palette,
      });
    }

    if (preset === "startup") {
      setConfig({
        ...defaultConfig,
        mode: "combo",
        primaryIcon: "rocket",
        overlayIcon: "code",
        badgeIcon: "lightning",
        shape: "shield",
        style: "neon",
        pattern: "dots",
        animation: "wave",
        overlayEnabled: true,
        badgeEnabled: true,
        ...palette,
      });
    }

    if (preset === "retro") {
      setConfig({
        ...defaultConfig,
        mode: "icon",
        primaryIcon: "cube",
        shape: "diamond",
        style: "pixel",
        pattern: "checker",
        animation: "none",
        font: "mono",
        ...palette,
      });
    }

    notify(`Applied the ${preset} preset.`);
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      const dataUrl = await fileToDataUrl(file);
      setSourceImageUrl(dataUrl);
      setConfig((current) => ({ ...current, mode: "image" }));
      notify(`Loaded ${file.name}.`);
    } catch {
      notify("Could not read that file. Choose a different image.", { error: true });
    }
  };

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(htmlSnippet);
      notify("Copied the embed snippet.");
    } catch {
      notify("Could not copy. Select the snippet and copy it by hand.", { error: true });
    }
  };

  const handleDownloadSvg = () => {
    downloadBlob(new Blob([generated.svg], { type: "image/svg+xml;charset=utf-8" }), `${baseFileName}.svg`);
  };

  const handleDownloadPng = async () => {
    setBusy("png");
    try {
      const png = await rasterizeSvg(generated.svg, downloadSize);
      downloadBlob(png, `${baseFileName}-${downloadSize}x${downloadSize}.png`);
    } catch {
      notify("Could not create the PNG. Try a smaller size.", { error: true });
    } finally {
      setBusy(null);
    }
  };

  const handleDownloadIco = async () => {
    setBusy("ico");
    try {
      const ico = await generateIco(generated.svg);
      downloadBlob(ico, "favicon.ico");
    } catch {
      notify("Could not create favicon.ico. Try the SVG download instead.", { error: true });
    } finally {
      setBusy(null);
    }
  };

  const handleDownloadZip = async () => {
    setBusy("zip");
    try {
      const zip = new JSZip();
      const pngEntries = await Promise.all(
        packagePngSizes.map(async (size) => ({
          size,
          blob: await rasterizeSvg(generated.svg, size),
        })),
      );
      const pngMap = new Map(pngEntries.map((entry) => [entry.size, entry.blob]));
      const faviconIco = await generateIco(generated.svg);
      const appName = previewName.replace(/ favicon$/i, "") || "Free Favicon";

      zip.file("favicon.svg", generated.svg);
      zip.file("favicon.ico", await faviconIco.arrayBuffer());
      zip.file("favicon-16x16.png", await pngMap.get(16)!.arrayBuffer());
      zip.file("favicon-32x32.png", await pngMap.get(32)!.arrayBuffer());
      zip.file("favicon-48x48.png", await pngMap.get(48)!.arrayBuffer());
      zip.file("favicon-64x64.png", await pngMap.get(64)!.arrayBuffer());
      zip.file("favicon-128x128.png", await pngMap.get(128)!.arrayBuffer());
      zip.file("favicon-256x256.png", await pngMap.get(256)!.arrayBuffer());
      zip.file("apple-touch-icon.png", await pngMap.get(180)!.arrayBuffer());
      zip.file("android-chrome-192x192.png", await pngMap.get(192)!.arrayBuffer());
      zip.file("android-chrome-512x512.png", await pngMap.get(512)!.arrayBuffer());
      zip.file("mstile-150x150.png", await pngMap.get(150)!.arrayBuffer());
      zip.file("safari-pinned-tab.svg", generated.svg);
      zip.file("site.webmanifest", buildManifest(appName, config.backgroundColor));
      zip.file("browserconfig.xml", buildBrowserConfig(config.backgroundColor));
      zip.file("favicon-snippet.html", htmlSnippet);
      zip.file(
        "README.txt",
        `Generated with FaviForge\n\nName: ${appName}\nMode: ${modeLabels[config.mode]}\nShape: ${shapeLabels[config.shape]}\nStyle: ${styleLabels[config.style]}\nPattern: ${patternLabels[config.pattern]}\nAnimation: ${animationLabels[config.animation]}\n`,
      );

      const zipBlob = await zip.generateAsync({ type: "blob" });
      downloadBlob(zipBlob, `${baseFileName}-favicon-package.zip`);
    } catch {
      notify("Could not build the ZIP. Try again, or download the files one at a time.", { error: true });
    } finally {
      setBusy(null);
    }
  };

  const shortName = previewName.replace(" favicon", "");

  return (
    <div className="min-h-dvh xl:flex xl:h-dvh xl:flex-col">
      <a href="#preview" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-on-accent">
        Skip to preview
      </a>

      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-panel px-4 py-3">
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
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={resetBuilder} className="btn">
            Reset
          </button>
          <div role="group" aria-label="Theme" className="flex gap-1">
            {(["light", "dark"] as const).map((value) => (
              <button key={value} type="button" aria-pressed={theme === value} onClick={() => setTheme(value)} className="btn">
                {value === "light" ? "Light" : "Dark"}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Small screens keep the icon in view while the controls scroll. */}
      <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-line bg-panel px-4 py-2 md:hidden">
        <img src={generated.url} alt="" width={48} height={48} className="size-12" />
        <img src={generated.url} alt="" width={16} height={16} className="size-4" />
        <span className="min-w-0 flex-1 truncate text-sm text-muted">{shortName}</span>
        <a href="#export" className="btn btn-primary">
          Export
        </a>
      </div>

      <main className="md:grid md:grid-cols-[300px_minmax(0,1fr)] md:grid-rows-[auto_1fr] xl:min-h-0 xl:flex-1 xl:grid-cols-[320px_minmax(0,1fr)_320px] xl:grid-rows-[minmax(0,1fr)]">
        <div aria-label="Icon settings" role="region" className="border-line bg-panel md:row-span-2 md:border-r xl:row-span-1 xl:overflow-y-auto">
          <ControlGroup title="Start from a preset">
            <div className="grid grid-cols-2 gap-2">
              {shortcuts.map(([key, label]) => (
                <button key={key} type="button" onClick={() => applyQuickPreset(key)} className="btn">
                  {label}
                </button>
              ))}
            </div>
          </ControlGroup>

          <ControlGroup title="Mark">
            <div role="group" aria-label="Mark type" className="grid grid-cols-2 gap-2">
              {(Object.entries(modeLabels) as Array<[Mode, string]>).map(([value, label]) => (
                <button key={value} type="button" aria-pressed={config.mode === value} onClick={() => updateConfig("mode", value)} className="btn">
                  {label}
                </button>
              ))}
            </div>

            {config.mode === "monogram" && (
              <div>
                <label htmlFor="text-input" className="mb-1 block text-sm text-muted">
                  Letters (up to 4)
                </label>
                <input
                  id="text-input"
                  name="monogram"
                  value={config.text}
                  maxLength={4}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="AB…"
                  onChange={(event) => updateConfig("text", event.target.value.toUpperCase().slice(0, 4))}
                  className="field font-bold uppercase"
                />
              </div>
            )}

            {(config.mode === "icon" || config.mode === "combo") && (
              <div role="group" aria-label="Main icon" className="grid grid-cols-5 gap-1">
                {(Object.entries(iconLabels) as Array<[IconKey, string]>).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    title={label}
                    aria-label={label}
                    aria-pressed={config.primaryIcon === value}
                    onClick={() => updateConfig("primaryIcon", value)}
                    className="btn !min-h-11 !px-0"
                  >
                    <svg viewBox="0 0 100 100" aria-hidden="true" className="size-6" dangerouslySetInnerHTML={{ __html: renderIconMarkup(value, "currentColor") }} />
                  </button>
                ))}
              </div>
            )}

            {config.mode === "combo" && (
              <>
                <div className="grid grid-cols-2 gap-2">
                  <Select id="overlay-icon" label="Overlay icon" value={config.overlayIcon} options={iconLabels} onChange={(value) => updateConfig("overlayIcon", value)} />
                  <Select id="badge-icon" label="Badge icon" value={config.badgeIcon} options={iconLabels} onChange={(value) => updateConfig("badgeIcon", value)} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Check label="Show overlay" checked={config.overlayEnabled} onChange={(value) => updateConfig("overlayEnabled", value)} />
                  <Check label="Show badge" checked={config.badgeEnabled} onChange={(value) => updateConfig("badgeEnabled", value)} />
                </div>
              </>
            )}

            {config.mode === "image" && (
              <>
                <div>
                  <label htmlFor="image-upload" className="mb-1 block text-sm text-muted">
                    Image file
                  </label>
                  <input
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="w-full text-sm file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-md file:border file:border-solid file:border-control file:bg-transparent file:px-3 file:text-ink md:file:min-h-9"
                  />
                </div>
                <Select id="image-crop" label="Crop" value={config.imageCrop} options={cropLabels} onChange={(value) => updateConfig("imageCrop", value)} />
                <div>
                  <Check label="Crop to a square automatically" checked={config.autoCrop} onChange={(value) => updateConfig("autoCrop", value)} />
                  <Check label="Remove the background" checked={config.removeBackground} onChange={(value) => updateConfig("removeBackground", value)} />
                  <Check label="Pixelate the image" checked={config.pixelateImage} onChange={(value) => updateConfig("pixelateImage", value)} />
                </div>
                {config.removeBackground && (
                  <Slider id="remove-threshold" label="Background removal strength" min={10} max={120} value={config.removeThreshold} onChange={(value) => updateConfig("removeThreshold", value)} />
                )}
                <Slider id="image-scale" label="Image scale" min={60} max={100} unit="%" value={config.imageScale} onChange={(value) => updateConfig("imageScale", value)} />
              </>
            )}
          </ControlGroup>

          <ControlGroup title="Shape and style">
            <div role="group" aria-label="Shape" className="grid grid-cols-5 gap-1">
              {(Object.entries(shapeLabels) as Array<[Shape, string]>).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  title={label}
                  aria-label={label}
                  aria-pressed={config.shape === value}
                  onClick={() => updateConfig("shape", value)}
                  className="btn !min-h-11 !px-0"
                >
                  <svg viewBox="0 0 100 100" aria-hidden="true" className="size-6" dangerouslySetInnerHTML={{ __html: buildShapeMarkup(value, 'fill="currentColor"') }} />
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Select id="style-input" label="Style" value={config.style} options={styleLabels} onChange={(value) => updateConfig("style", value)} />
              <Select id="pattern-input" label="Pattern" value={config.pattern} options={patternLabels} onChange={(value) => updateConfig("pattern", value)} />
              <Select id="font-input" label="Letter font" value={config.font} options={fontLabels} onChange={(value) => updateConfig("font", value)} />
              <Select id="animation-input" label="Animation (SVG)" value={config.animation} options={animationLabels} onChange={(value) => updateConfig("animation", value)} />
            </div>
          </ControlGroup>

          <ControlGroup title="Color">
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  ["backgroundColor", "Background"],
                  ["accentColor", "Accent"],
                  ["foregroundColor", "Foreground"],
                  ["borderColor", "Border"],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="flex min-w-0 cursor-pointer items-center gap-2">
                  <input type="color" name={key} value={config[key]} onChange={(event) => updateConfig(key, event.target.value)} className="h-11 w-11 shrink-0 bg-transparent md:h-9 md:w-9" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm">{label}</span>
                    <span className="block font-mono text-xs text-muted">{config[key]}</span>
                  </span>
                </label>
              ))}
            </div>
            <Check label="Keep the mark readable" checked={config.optimizeContrast} onChange={(value) => updateConfig("optimizeContrast", value)} />
            <p className="!mt-0 text-xs leading-5 text-muted">Overrides the border color, and the foreground when contrast is too low.</p>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="color"
                name="baseColor"
                aria-label="Base color for the palette"
                value={config.baseColor}
                onChange={(event) => updateConfig("baseColor", event.target.value)}
                className="h-11 w-11 shrink-0 bg-transparent md:h-9 md:w-9"
              />
              <button type="button" onClick={applyGeneratedPalette} className="btn flex-1">
                Apply palette from base
              </button>
            </div>
            <div aria-hidden="true" className="flex h-3 overflow-hidden rounded-sm">
              {[palettePreview.dark, palettePreview.backgroundColor, palettePreview.accentColor, palettePreview.borderColor, palettePreview.light].map((color, index) => (
                <span key={index} className="flex-1" style={{ backgroundColor: color }} />
              ))}
            </div>

            <Slider id="border-width" label="Border width" min={0} max={10} unit="px" value={config.borderWidth} onChange={(value) => updateConfig("borderWidth", value)} />
            <Slider id="shadow" label="Shadow" min={0} max={28} value={config.shadow} onChange={(value) => updateConfig("shadow", value)} />
          </ControlGroup>
        </div>

        <div id="preview" tabIndex={-1} role="region" aria-label="Preview" className="min-w-0 space-y-10 p-4 sm:p-6 xl:overflow-y-auto">
          <section aria-labelledby="canvas-title">
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h2 id="canvas-title" className="text-sm font-bold">
                Your icon
              </h2>
              <p aria-live="polite" className="text-xs text-muted">
                {imageBusy ? "Processing image…" : ""}
              </p>
            </div>
            <div className="mx-auto grid max-w-2xl grid-cols-2 gap-3 sm:gap-4">
              <figure className="min-w-0">
                <div className="checker grid aspect-square place-items-center rounded-lg border border-line">
                  <img src={generated.url} alt={previewName} width={512} height={512} className="size-4/5" />
                </div>
                <figcaption className="mt-2 font-mono text-xs text-muted">Full size</figcaption>
              </figure>
              <figure className="min-w-0">
                <Loupe url={generated.url} />
                <figcaption className="mt-2 font-mono text-xs text-muted">16×16 pixels, enlarged</figcaption>
              </figure>
            </div>
          </section>

          <section aria-labelledby="sizes-title" className="mx-auto max-w-2xl">
            <h2 id="sizes-title" className="mb-3 text-sm font-bold">
              Actual size
            </h2>
            <ul className="flex flex-wrap items-end gap-5">
              {[16, 32, 48, 64, 128, 180].map((size) => (
                <li key={size} className="flex flex-col items-center gap-2">
                  <img src={generated.url} alt={`Preview at ${size} pixels`} width={size} height={size} style={{ width: size, height: size }} />
                  <span className="font-mono text-xs tabular-nums text-muted">{size}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="context-title" className="mx-auto max-w-2xl">
            <h2 id="context-title" className="mb-3 text-sm font-bold">
              In context
            </h2>
            {/* Fixed colors: these imitate light and dark browser chrome regardless of the app theme. */}
            <div className="grid gap-2 sm:grid-cols-2">
              {[
                ["Light tab bar", "bg-[#dee1e6]", "bg-white text-[#1f2328]"],
                ["Dark tab bar", "bg-[#202124]", "bg-[#35363a] text-[#e8eaed]"],
              ].map(([label, bar, tab]) => (
                <figure key={label}>
                  <div className={cx("rounded-md px-2 pt-2", bar)}>
                    <div className={cx("flex items-center gap-2 rounded-t-md px-3 py-2", tab)}>
                      <img src={generated.url} alt="" width={16} height={16} className="size-4 shrink-0" />
                      <span className="truncate text-xs">{shortName}</span>
                    </div>
                  </div>
                  <figcaption className="mt-1 text-xs text-muted">{label}</figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-end gap-6">
              <figure className="w-20 text-center">
                <img src={generated.url} alt="" width={64} height={64} className="mx-auto size-16" />
                <p className="mt-1 truncate text-xs">{shortName}</p>
                <figcaption className="text-xs text-muted">Home screen</figcaption>
              </figure>
              <figure className="w-20 text-center">
                <div className="grid h-16 place-items-center">
                  <img src={generated.url} alt="" width={48} height={48} className="size-12" />
                </div>
                <p className="mt-1 truncate text-xs">{shortName}.app</p>
                <figcaption className="text-xs text-muted">Desktop</figcaption>
              </figure>
              <figure className="min-w-0 flex-1 basis-40">
                <div className="flex items-center gap-2 rounded-md bg-panel px-3 py-2">
                  <img src={generated.url} alt="" width={20} height={20} className="size-5 shrink-0" />
                  <span className="truncate text-sm">{previewName}</span>
                </div>
                <figcaption className="mt-1 text-xs text-muted">Bookmark</figcaption>
              </figure>
            </div>
          </section>

          <section aria-labelledby="variants-title" className="mx-auto max-w-2xl">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 id="variants-title" className="text-sm font-bold">
                Variants
              </h2>
              <button type="button" onClick={randomizeVariants} className="btn">
                Shuffle colors and variants
              </button>
            </div>
            <ul className="grid grid-cols-4 gap-2">
              {variations.map((variant, index) => (
                <li key={index}>
                  <button
                    type="button"
                    onClick={() => setConfig(variant)}
                    aria-label={`Use variant ${index + 1}: ${shapeLabels[variant.shape]}, ${styleLabels[variant.style]}, ${patternLabels[variant.pattern]} pattern`}
                    title={`${shapeLabels[variant.shape]}, ${styleLabels[variant.style]}`}
                    className="btn !flex aspect-square w-full !border-line !p-2"
                  >
                    <img src={svgToDataUrl(renderSvg(variant, processedImageUrl))} alt="" width={96} height={96} className="h-auto w-full max-w-24" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div id="export" role="region" aria-label="Export" className="min-w-0 border-t border-line bg-panel md:col-start-2 xl:col-start-3 xl:row-start-1 xl:overflow-y-auto xl:border-l xl:border-t-0">
          <ControlGroup title="Export">
            {config.mode === "image" && !sourceImageUrl && <p className="text-sm text-danger">No image yet. Choose a file, or the export will contain the placeholder.</p>}
            <button type="button" onClick={handleDownloadZip} disabled={busy !== null} className="btn btn-primary w-full !min-h-12">
              {busy === "zip" ? "Packaging…" : "Download ZIP package"}
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={handleDownloadSvg} disabled={busy !== null} className="btn">
                Download SVG
              </button>
              <button type="button" onClick={handleDownloadIco} disabled={busy !== null} className="btn">
                {busy === "ico" ? "Creating…" : "Download ICO"}
              </button>
            </div>
            <div className="flex items-end gap-2">
              <div className="min-w-0 flex-1">
                <label htmlFor="download-size" className="mb-1 block text-sm text-muted">
                  PNG size
                </label>
                <select id="download-size" name="download-size" value={downloadSize} onChange={(event) => setDownloadSize(Number(event.target.value))} className="field">
                  {sizeOptions.map((size) => (
                    <option key={size} value={size}>
                      {size}×{size}
                    </option>
                  ))}
                </select>
              </div>
              <button type="button" onClick={handleDownloadPng} disabled={busy !== null} className="btn">
                {busy === "png" ? "Creating…" : "Download PNG"}
              </button>
            </div>
            <details>
              <summary className="cursor-pointer py-3 text-sm md:py-1.5">See all {packageFiles.length} files in the ZIP</summary>
              <ul className="space-y-1 font-mono text-xs text-muted">
                {packageFiles.map((file) => (
                  <li key={file} className="break-all">
                    {file}
                  </li>
                ))}
              </ul>
            </details>
          </ControlGroup>

          <ControlGroup title="Add it to your site">
            <p className="text-sm text-muted">Put the files in your site root, then paste this inside the page head.</p>
            <pre tabIndex={0} aria-label="Embed snippet" className="whitespace-pre-wrap break-words rounded-md bg-bg p-3 font-mono text-xs leading-5">
              {htmlSnippet}
            </pre>
            <button type="button" onClick={copySnippet} className="btn w-full">
              Copy snippet
            </button>
          </ControlGroup>
        </div>
      </main>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
        {notice && (
          <div className="pointer-events-auto flex max-w-md items-center gap-3 rounded-lg border border-control bg-panel px-4 py-2 text-sm shadow-lg">
            <span className={cx("py-1", notice.error && "text-danger")}>{notice.text}</span>
            {notice.undo && (
              <button type="button" onClick={notice.undo} className="btn">
                Undo
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
