// Identity icon set: one language on a 24 grid, 1.75 stroke, round caps and joins
// (guide §10 Iconography). The star is the identity spark, filled.
// Directional icons (arrow) are mirrored in RTL by the consumer with .icon-dir.
export const ICONS: Record<string, string> = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  external: '<path d="M14 5h5v5M19 5l-8 8M17 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7.5 7.5 5.5 7.5-5.5"/>',
  send: '<path d="M20 4 3.5 10.5l6.5 2.5 2.5 6.5L20 4Z"/><path d="m10 13 4.5-4.5"/>',
  linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><path d="M8 10.5V16M8 7.75v.01M11.5 16v-5.5M11.5 13a2.5 2.5 0 0 1 5 0v3"/>',
  x: '<path d="M5 4.5h3.6l10.4 15H15.4L5 4.5ZM18.5 4.5 13.4 10.4M5.6 19.5l5.1-5.9"/>',
  github: '<path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.5 5.5l-3 13"/>',
  chat: '<path d="M4 19.5 5.3 15.6A8 8 0 1 1 8.6 18.7L4 19.5Z"/><path d="M9.6 9.3c.3 1.9 2 3.6 3.9 3.9l1.2-1.2-1.7-1-.9.6a3.3 3.3 0 0 1-1.4-1.4l.6-.9-1-1.7-.7 1.7Z"/>',
  file: '<path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8L14 3.5Z"/><path d="M14 3.5V8h4.5M9 12.5h6M9 16h4"/>',
  folder: '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-10Z"/>',
  users: '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 18.5a5.5 5.5 0 0 1 11 0M15.5 5.8a3 3 0 0 1 0 5.4M17.5 13.6a5.5 5.5 0 0 1 3 4.9"/>',
  survey: '<rect x="5" y="4.5" width="14" height="16" rx="2"/><path d="M9 4.5V3.5h6v1M8.5 10l1.2 1.2 2.3-2.4M14 10.5h2M8.5 15l1.2 1.2 2.3-2.4M14 15.5h2"/>',
  eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.75"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5S9.6 5.8 12 3.5Z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  layout: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 9h17M9.5 9v10.5"/>',
  cursor: '<path d="m5 4 5.5 15 2.2-6.3L19 10.5 5 4Z"/>',
  star: '<path fill="currentColor" stroke="none" d="M12 2C12.46 7.92 16.08 11.54 22 12C16.08 12.46 12.46 16.08 12 22C11.54 16.08 7.92 12.46 2 12C7.92 11.54 11.54 7.92 12 2Z"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5v-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  seal: '<path d="M12 3.5 14.4 5l2.8-.2 1.1 2.6 2.2 1.8-.9 2.7.9 2.7-2.2 1.8-1.1 2.6-2.8-.2L12 20.5 9.6 19l-2.8.2-1.1-2.6-2.2-1.8.9-2.7-.9-2.7 2.2-1.8 1.1-2.6L9.6 5 12 3.5Z"/><path d="m8.8 12.2 2.2 2.2 4.2-4.4"/>',
};
export type IconName = keyof typeof ICONS;
export const iconSvg = (name: string, size = 20, cls = "") =>
  `<svg class="icon ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] ?? ""}</svg>`;
