# Design

## Max UI
- Date: 2026-12-07
- Surface and audience: browser-only favicon maker (single-screen tool) for developers and site owners.
- Layout direction: Loupe Bench. Controls, preview canvas and export side by side. Signature detail: a 16px loupe showing the exact 16×16 pixels, enlarged.
- Palette: Graphite & Marigold.
  - Dark (default): 60 `#23272B`, 30 `#2E3338`, 10 `#F2B134`. Text `#EEF0F1`, muted `#AEB6BC`. Text 13.15:1, button (`#1B1E21` on accent) 8.86:1, control border 3.62:1.
  - Light: 60 `#E7EAEC`, 30 `#FFFFFF`, 10 `#F2B134`. Text `#1B1E21`, muted `#4E575E`. Text 13.85:1, button 8.86:1, focus and selection ink `#7A5200` 5.72:1.
- Typography: Archivo (interface), IBM Plex Mono (hex values, sizes, file names, code). Both SIL OFL, loaded from Google Fonts.
- Motion: 120ms press feedback; 200ms ease-out for the 3D view; auto-rotate is off until switched on. All of it stops under `prefers-reduced-motion`.
- Interactive 3D (requested by the owner, 2026-12-07): "Layer Stack". The icon is shown as separate layers in CSS 3D. Drag or arrow keys turn it, Home resets, layer buttons open the matching settings. No 3D library.
- Controls: all custom skinned with a raised, pressable look. Native inputs are kept underneath where they provide keyboard and screen reader support (range, checkbox, file).
- Rule exceptions (rule, reason, who approved):
  - Tab, bookmark, home screen and desktop mock-ups are kept: previewing the icon in context is a product feature. Approved with the Loupe Bench layout.
  - Checkerboard and pixel-grid backgrounds are kept: they show transparency and pixel boundaries.
  - The rocket icon and the neon, glass and gradient styles remain as user options for generated favicons. These rules apply to the interface, not to the user's output.
  - Raised hard-edge shadows on controls: requested "3D look" (owner).
  - Emoji appear as selectable icon content, and a hue gradient appears in the color picker: both are the user's material, not interface decoration.
