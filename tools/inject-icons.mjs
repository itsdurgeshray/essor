// Builds the inline SVG sprite (brand + UI icons) and injects it into index.html
// between <!--ICONS:start--> and <!--ICONS:end-->. Run: node tools/inject-icons.mjs
import fs from 'node:fs';
import * as si from 'simple-icons';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => fs.readFileSync(root + p, 'utf8');
const pathsOf = (svg) => [...svg.matchAll(/<path[^>]*d="([^"]+)"[^>]*\/?>/g)].map((m) => m[1]);

const openai = pathsOf(read('node_modules/bootstrap-icons/icons/openai.svg'));
const mark = read('tools/mark-path.txt');

const brand = {
  // multicolour Google G
  'b-google': `<symbol id="b-google" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></symbol>`,
  'b-chatgpt': `<symbol id="b-chatgpt" viewBox="0 0 16 16">${openai.map((d) => `<path fill="currentColor" d="${d}"/>`).join('')}</symbol>`,
  'b-meta': `<symbol id="b-meta" viewBox="0 0 24 24"><path fill="#0467DF" d="${si.siMeta.path}"/></symbol>`,
  'b-instagram': `<symbol id="b-instagram" viewBox="0 0 24 24"><defs><radialGradient id="ig-g" cx="30%" cy="107%" r="150%"><stop offset="0" stop-color="#FDF497"/><stop offset=".05" stop-color="#FDF497"/><stop offset=".45" stop-color="#FD5949"/><stop offset=".6" stop-color="#D6249F"/><stop offset=".9" stop-color="#285AEB"/></radialGradient></defs><path fill="url(#ig-g)" d="${si.siInstagram.path}"/></symbol>`,
  'b-gemini': `<symbol id="b-gemini" viewBox="0 0 24 24"><defs><linearGradient id="gm-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4E8CF7"/><stop offset=".6" stop-color="#8E75F2"/><stop offset="1" stop-color="#D96570"/></linearGradient></defs><path fill="url(#gm-g)" d="${si.siGooglegemini.path}"/></symbol>`,
  'b-perplexity': `<symbol id="b-perplexity" viewBox="0 0 24 24"><path fill="#20808D" d="${si.siPerplexity.path}"/></symbol>`,
  'b-essor': `<symbol id="b-essor" viewBox="-6 -30 316 263"><path fill="currentColor" d="${mark}"/></symbol>`,
};

const ui = (id, inner, vb = '0 0 24 24') => `<symbol id="${id}" viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</symbol>`;
const icons = [
  ui('i-arrow', '<path d="M7 17 17 7M8 7h9v9"/>'),
  ui('i-right', '<path d="M5 12h14M13 6l6 6-6 6"/>'),
  ui('i-chev', '<path d="m9 6 6 6-6 6"/>'),
  ui('i-plus', '<path d="M12 5v14M5 12h14"/>'),
  ui('i-check', '<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  ui('i-search', '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  ui('i-shield', '<path d="M12 3 5 6v5.5c0 4.4 3 8.3 7 9.5 4-1.2 7-5.1 7-9.5V6Z"/><path d="m9 12 2.2 2.2L15.5 10"/>'),
  ui('i-clock', '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  ui('i-users', '<path d="M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19"/><circle cx="10" cy="7.5" r="3.5"/><path d="M20 19v-1.5a3.5 3.5 0 0 0-2.6-3.4M15.5 4.2a3.5 3.5 0 0 1 0 6.6"/>'),
  ui('i-sliders', '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'),
  ui('i-target', '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>'),
  ui('i-layout', '<rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M3.5 9h17M9 9v11"/>'),
  ui('i-filter', '<path d="M4 5h16l-6 7.5V19l-4-1.5v-5Z"/>'),
  ui('i-megaphone', '<path d="M4 10v4a1 1 0 0 0 1 1h2l5 4V5L7 9H5a1 1 0 0 0-1 1Z"/><path d="M16 8.5a5 5 0 0 1 0 7"/>'),
  ui('i-pin', '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  ui('i-back', '<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  ui('i-heart', '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>'),
  ui('i-msg', '<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12Z"/>'),
  `<symbol id="i-dots" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="6" r="1.7"/><circle cx="6" cy="12" r="1.7"/><circle cx="18" cy="12" r="1.7"/><circle cx="12" cy="18" r="1.7"/><circle cx="12" cy="12" r="1.7"/></symbol>`,
];

const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.values(brand).join('')}${icons.join('')}</defs></svg>`;
const file = root + 'index.html';
const html = fs.readFileSync(file, 'utf8');
const out = html.replace(/<!--ICONS:start-->[\s\S]*?<!--ICONS:end-->/, `<!--ICONS:start-->${sprite}<!--ICONS:end-->`);
fs.writeFileSync(file, out);
console.log('icons injected', sprite.length, 'bytes');
