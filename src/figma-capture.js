// Flattens the live page (rendered static at 1440 via ?figma&capture) into a Figma-import-safe
// document: absolute px positions, one text layer per line with a single style, inline SVG,
// no transforms / pseudo-elements / blend modes / backdrop filters / negative offsets.

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'CANVAS', 'NOSCRIPT', 'TEMPLATE', 'LINK', 'META', 'INPUT', 'TEXTAREA', 'SELECT', 'BUTTON_PLACEHOLDER']);
const px = (n) => `${Math.round(n * 100) / 100}px`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const transparent = (c) => !c || c === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(c);

function rgbaBoost(c, add) {
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) return c;
  const p = m[1].split(',').map((v) => v.trim());
  const a = p.length === 4 ? parseFloat(p[3]) : 1;
  return `rgba(${p[0]}, ${p[1]}, ${p[2]}, ${Math.min(1, a + add).toFixed(3)})`;
}

function radius(cs) {
  const r = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius];
  return r.every((v) => v === '0px') ? '' : `border-radius:${r.join(' ')};`;
}

function borders(cs) {
  let out = '';
  for (const side of ['Top', 'Right', 'Bottom', 'Left']) {
    const w = parseFloat(cs[`border${side}Width`]);
    if (w > 0 && cs[`border${side}Style`] !== 'none' && !transparent(cs[`border${side}Color`])) out += `border-${side.toLowerCase()}:${w}px solid ${cs[`border${side}Color`]};`;
  }
  // "inset 0 0 0 1px color" hairline shadows become borders
  const m = cs.boxShadow && cs.boxShadow.match(/(rgba?\([^)]+\))\s+0px\s+0px\s+0px\s+(1(?:\.\d+)?)px\s+inset/) || cs.boxShadow && cs.boxShadow.match(/(rgba?\([^)]+\)) 0px 0px 0px (1(?:\.\d+)?)px/);
  if (!out && m) out = `border:${m[2]}px solid ${m[1]};`;
  return out;
}

function boxStyle(cs, glass) {
  let s = '';
  if (!transparent(cs.backgroundColor)) s += `background-color:${glass ? rgbaBoost(cs.backgroundColor, 0.18) : cs.backgroundColor};`;
  if (cs.backgroundImage && cs.backgroundImage !== 'none' && !cs.backgroundImage.includes('url(')) s += `background-image:${cs.backgroundImage};`;
  s += radius(cs) + borders(cs);
  return s;
}

const isClip = (cs) => cs.overflow !== 'visible' || cs.overflowX !== 'visible';

function prep() {
  document.documentElement.classList.add('is-capture');
  document.querySelectorAll('.opt').forEach((opt, i, all) => {
    const ps = getComputedStyle(opt, '::before');
    const n = [...opt.parentElement.children].indexOf(opt) + 1;
    const sp = document.createElement('span');
    sp.textContent = n;
    sp.style.cssText = `display:grid;place-items:center;flex:none;width:${ps.width};height:${ps.height};border-radius:${ps.borderRadius};background:${ps.backgroundColor};color:${ps.color};font:${ps.fontWeight} ${ps.fontSize}/1 ${ps.fontFamily}`;
    opt.prepend(sp);
  });
  const st = document.createElement('style');
  st.textContent = '.is-capture .opt::before{display:none}.is-capture .step-card>img,.is-capture .fc-img{transform:none!important}.is-capture .nav{transform:none!important}';
  document.head.appendChild(st);
}

export async function capture() {
  prep();
  await new Promise((r) => setTimeout(r, 300));
  const W = document.documentElement.clientWidth;
  const H = document.documentElement.scrollHeight;
  const sprite = document.querySelector('svg defs');
  let uid = 0;

  function svgMarkup(svg, rect, cs) {
    const color = cs.color;
    const use = svg.querySelector('use');
    let inner = '', attrs = '', vb = svg.getAttribute('viewBox');
    if (use) {
      const id = (use.getAttribute('href') || '').slice(1);
      const sym = sprite.querySelector(`#${CSS.escape(id)}`);
      if (!sym) return '';
      vb = sym.getAttribute('viewBox');
      for (const a of sym.attributes) if (!['id', 'viewBox'].includes(a.name)) attrs += ` ${a.name}="${a.value}"`;
      inner = sym.innerHTML;
      // unique gradient ids
      const ids = [...inner.matchAll(/id="([^"]+)"/g)].map((m) => m[1]);
      ids.forEach((g) => { const n = `${g}-${++uid}`; inner = inner.split(`"${g}"`).join(`"${n}"`).split(`#${g})`).join(`#${n})`); });
      // rotated plus (open accordion) -> rotate inside the SVG instead of a CSS transform
      const tr = cs.transform;
      if (tr && tr !== 'none') {
        const m = tr.match(/matrix\(([^)]+)\)/);
        if (m) { const [a, b] = m[1].split(',').map(Number); const deg = Math.round(Math.atan2(b, a) * 180 / Math.PI); if (deg) { const [, , vw, vh] = vb.split(/\s+/).map(Number); inner = `<g transform="rotate(${deg} ${vw / 2} ${vh / 2})">${inner}</g>`; } }
      }
    } else {
      // plain inline svg (convergence lines): bake computed paint into attributes
      const clone = svg.cloneNode(true);
      const src = svg.querySelectorAll('*'), dst = clone.querySelectorAll('*');
      src.forEach((el, i) => {
        const c = getComputedStyle(el);
        ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'opacity'].forEach((p) => { const v = c.getPropertyValue(p).replace(/px/g, ''); if (v && v !== 'none' || p === 'fill') dst[i].setAttribute(p, v); });
        dst[i].removeAttribute('class');
      });
      inner = clone.innerHTML;
    }
    inner = inner.split('currentColor').join(color);
    attrs = attrs.split('currentColor').join(color);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(rect.width)}" height="${Math.round(rect.height)}" viewBox="${vb}"${attrs} style="display:block">${inner}</svg>`;
  }

  // split a text node into rendered lines
  function textLines(node) {
    const text = node.textContent;
    const range = document.createRange();
    const lines = [];
    let cur = null;
    for (let i = 0; i < text.length; i++) {
      range.setStart(node, i); range.setEnd(node, i + 1);
      const r = range.getClientRects()[0];
      if (!r || /\s/.test(text[i])) { if (cur) cur.text += text[i]; continue; }
      if (!cur || Math.abs(r.top - cur.top) > r.height * 0.5) {
        cur = { text: '', top: r.top, left: r.left, right: r.right, bottom: r.bottom };
        lines.push(cur);
      }
      cur.text += text[i];
      cur.right = Math.max(cur.right, r.right);
      cur.bottom = Math.max(cur.bottom, r.bottom);
      cur.left = Math.min(cur.left, r.left);
    }
    return lines.map((l) => ({ ...l, text: l.text.replace(/\s+/g, ' ').trim() })).filter((l) => l.text);
  }

  function walk(el, origin, opacity, skipFixed = false) {
    let out = '';
    for (const child of el.childNodes) {
      if (skipFixed && child.dataset && child.dataset.capFixed) continue;
      if (child.nodeType === 3) {
        if (!child.textContent.trim()) continue;
        const cs = getComputedStyle(child.parentElement);
        const lhPx = parseFloat(cs.lineHeight);
        for (const l of textLines(child)) {
          let h = l.bottom - l.top, top = l.top - origin.y;
          if (lhPx && lhPx < h) { top += (h - lhPx) / 2; h = lhPx; }
          top = Math.max(0, top);
          l.bottom = l.top + h;
          const style = `position:absolute;left:${px(Math.max(0, l.left - origin.x))};top:${px(top)};width:${px(l.right - l.left + 2)};height:${px(h)};` +
            `margin:0;padding:0;white-space:nowrap;font-family:${cs.fontFamily.replace(/"/g, "'")};font-size:${cs.fontSize};font-weight:${cs.fontWeight};` +
            `line-height:${px(l.bottom - l.top)};letter-spacing:${cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing};color:${cs.color};` +
            (opacity < 0.999 ? `opacity:${opacity.toFixed(3)};` : '');
          out += `<div style="${style}">${esc(l.text)}</div>`;
        }
        continue;
      }
      if (child.nodeType !== 1) continue;
      if (child.tagName === 'INPUT' && child.type !== 'radio' && child.type !== 'hidden') {
        const ics = getComputedStyle(child), ir = child.getBoundingClientRect();
        out += `<div style="position:absolute;left:${px(ir.left - origin.x)};top:${px(ir.top - origin.y)};width:${px(ir.width)};height:${px(ir.height)};${boxStyle(ics, false)}"></div>`;
        continue;
      }
      if (SKIP_TAGS.has(child.tagName)) continue;
      const cs = getComputedStyle(child);
      if (cs.display === 'none' || cs.visibility === 'hidden' || child.hidden) continue;
      if (child.matches('.dock, [data-hero-gl], .loader, svg defs, .caret')) continue;
      if (child.tagName === 'svg' && child.closest('svg') !== child) continue;
      const op = opacity * parseFloat(cs.opacity);
      if (op < 0.02) continue;
      const r = child.getBoundingClientRect();
      if (child.tagName !== 'svg' && (r.width < 0.5 || r.height < 0.5)) continue;

      if (child.tagName === 'svg') {
        if (r.width === 0 || child.getAttribute('width') === '0') continue;
        const pl = parseFloat(cs.paddingLeft) || 0, pt = parseFloat(cs.paddingTop) || 0;
        const inner = { width: r.width - pl - (parseFloat(cs.paddingRight) || 0), height: r.height - pt - (parseFloat(cs.paddingBottom) || 0) };
        const tile = boxStyle(cs, false);
        const svgEl = svgMarkup(child, inner, cs);
        out += `<div style="position:absolute;left:${px(r.left - origin.x)};top:${px(r.top - origin.y)};width:${px(r.width)};height:${px(r.height)};${tile}${op < 0.999 ? `opacity:${op.toFixed(3)};` : ''}">` +
          (tile ? `<div style="position:absolute;left:${px(pl)};top:${px(pt)};width:${px(inner.width)};height:${px(inner.height)}">${svgEl}</div>` : svgEl) + `</div>`;
        continue;
      }
      if (child.tagName === 'IMG') {
        // image is clipped by its frame, so position it inside an emitted clip box when needed
        out += `<img src="${new URL(child.currentSrc || child.src).pathname}" alt="${esc(child.alt || '')}" style="position:absolute;left:${px(r.left - origin.x)};top:${px(r.top - origin.y)};width:${px(r.width)};height:${px(r.height)};object-fit:${cs.objectFit};object-position:${cs.objectPosition};${radius(cs)}${op < 0.999 ? `opacity:${op.toFixed(3)};` : ''}" />`;
        continue;
      }

      const glass = cs.backdropFilter && cs.backdropFilter !== 'none' || cs.webkitBackdropFilter && cs.webkitBackdropFilter !== 'none';
      const box = boxStyle(cs, glass);
      const clip = isClip(cs) && r.width > 0;
      // pseudo-element backgrounds (overlays/gradients) become real layers
      let pseudo = '';
      for (const which of ['::before', '::after']) {
        const ps = getComputedStyle(child, which);
        if (ps.content === 'none' || ps.content === 'normal' || ps.animationName !== 'none' || ps.display === 'none') continue;
        const pb = boxStyle(ps, false);
        if (!pb) continue;
        if (ps.position !== 'absolute' || (ps.transform && ps.transform !== 'none' && !/matrix\(1, 0, 0, 1, 0, 0\)/.test(ps.transform))) continue;
        const pw = parseFloat(ps.width), ph = parseFloat(ps.height);
        if (!(pw > 0 && ph > 0)) continue;
        pseudo += `<div style="position:absolute;left:${px(parseFloat(ps.left) || 0)};top:${px(parseFloat(ps.top) || 0)};width:${px(pw)};height:${px(ph)};${pb}"></div>`;
      }
      if (box || clip || pseudo) {
        const inner = walk(child, { x: r.left, y: r.top }, 1);
        // images inside clip boxes render first (z-index:-1 photos)
        const style = `position:absolute;left:${px(r.left - origin.x)};top:${px(r.top - origin.y)};width:${px(r.width)};height:${px(r.height)};${box}${clip ? 'overflow:hidden;' : ''}${op < 0.999 ? `opacity:${op.toFixed(3)};` : ''}`;
        const lead = (inner.match(/^(?:<img [^>]+\/>)+/) || [''])[0];
        out += `<div data-layer="${(typeof child.className === 'string' ? child.className.split(' ')[0] : '') || child.tagName.toLowerCase()}" style="${style}">${lead + pseudo + inner.slice(lead.length)}</div>`;
      } else {
        out += walk(child, origin, op);
      }
    }
    return out;
  }

  const fixed = [...document.body.children].filter((el) => getComputedStyle(el).position === 'fixed');
  fixed.forEach((el) => (el.dataset.capFixed = '1'));
  const body = walk(document.body, { x: 0, y: 0 }, 1, true) + fixed.map((el) => walk({ childNodes: [el] }, { x: 0, y: 0 }, 1, false)).join('');
  const fonts = [...document.querySelectorAll('link[rel="stylesheet"][href*="fonts.googleapis"]')].map((l) => l.outerHTML).join('\n');
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=${W}" />
<title>Essor | Static for Figma import</title>
${fonts}
<style>html,body{margin:0;padding:0;background:${getComputedStyle(document.body).backgroundColor};-webkit-font-smoothing:antialiased}</style>
</head>
<body>
<div data-layer="page" style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${getComputedStyle(document.body).backgroundColor}">
${body}
</div>
</body>
</html>`;
  const res = await fetch('/__save-figma', { method: 'POST', body: html });
  return res.json();
}
