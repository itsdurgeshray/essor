import fs from 'node:fs';
import path from 'node:path';
import * as si from 'simple-icons';

// Server component: one inline sprite with real brand marks + the Essor mark.
const root = process.cwd();
const openai = [...fs.readFileSync(path.join(root, 'node_modules/bootstrap-icons/icons/openai.svg'), 'utf8').matchAll(/<path[^>]*d="([^"]+)"/g)].map((m) => m[1]);
const mark = fs.readFileSync(path.join(root, 'src/lib/essor-mark-path.txt'), 'utf8').trim();

const symbols = [
  `<symbol id="b-google" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></symbol>`,
  `<symbol id="b-chatgpt" viewBox="0 0 16 16">${openai.map((d) => `<path fill="currentColor" d="${d}"/>`).join('')}</symbol>`,
  `<symbol id="b-claude" viewBox="0 0 24 24"><path fill="#D97757" d="${si.siClaude.path}"/></symbol>`,
  `<symbol id="b-meta" viewBox="0 0 24 24"><path fill="#0467DF" d="${si.siMeta.path}"/></symbol>`,
  `<symbol id="b-instagram" viewBox="0 0 24 24"><defs><radialGradient id="ig-g" cx="30%" cy="107%" r="150%"><stop offset="0" stop-color="#FDF497"/><stop offset=".05" stop-color="#FDF497"/><stop offset=".45" stop-color="#FD5949"/><stop offset=".6" stop-color="#D6249F"/><stop offset=".9" stop-color="#285AEB"/></radialGradient></defs><path fill="url(#ig-g)" d="${si.siInstagram.path}"/></symbol>`,
  `<symbol id="b-gemini" viewBox="0 0 24 24"><defs><linearGradient id="gm-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4E8CF7"/><stop offset=".6" stop-color="#8E75F2"/><stop offset="1" stop-color="#D96570"/></linearGradient></defs><path fill="url(#gm-g)" d="${si.siGooglegemini.path}"/></symbol>`,
  `<symbol id="b-perplexity" viewBox="0 0 24 24"><path fill="#20808D" d="${si.siPerplexity.path}"/></symbol>`,
  `<symbol id="b-whatsapp" viewBox="0 0 24 24"><path fill="#25D366" d="${si.siWhatsapp.path}"/></symbol>`,
  `<symbol id="b-hubspot" viewBox="0 0 24 24"><path fill="#FF7A59" d="${si.siHubspot.path}"/></symbol>`,
  `<symbol id="b-analytics" viewBox="0 0 24 24"><path fill="#E37400" d="${si.siGoogleanalytics.path}"/></symbol>`,
  `<symbol id="b-googleads" viewBox="0 0 24 24"><path fill="#4285F4" d="${si.siGoogleads.path}"/></symbol>`,
  `<symbol id="b-youtube" viewBox="0 0 24 24"><path fill="#FF0000" d="${si.siYoutube.path}"/></symbol>`,
  `<symbol id="b-essor" viewBox="-6 -30 316 263"><path fill="currentColor" d="${mark}"/></symbol>`,
].join('');

export function BrandSprite() {
  return <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: `<defs>${symbols}</defs>` }} />;
}

