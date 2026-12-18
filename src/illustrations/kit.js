// Ink-style illustration kit: hand-drawn black line art, flat ink fills, coral blush.
// All colours come from CSS variables (--ink, --paper, --coral) so both themes work:
// light = black ink on white paper, dark = chalk-white ink on night paper.

const n = v => Math.round(v * 10) / 10

export const P = (d, cls = 's', extra = '') => `<path d="${d}" class="${cls}" ${extra}/>`
export const C = (x, y, r, cls = 's') => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" class="${cls}"/>`
export const R = (x, y, w, h, cls = 'p', rx = 3) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}" class="${cls}"/>`
export const L = (x1, y1, x2, y2, cls = 's', w) => `<path d="M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}" class="${cls}"${w ? ` style="stroke-width:${w}"` : ''}/>`
export const T = (x, y, txt, size = 16, cls = 'tx', anchor = 'middle', rot = 0) =>
  `<text x="${n(x)}" y="${n(y)}" font-size="${size}" text-anchor="${anchor}" class="${cls}"${rot ? ` transform="rotate(${rot} ${n(x)} ${n(y)})"` : ''}>${txt}</text>`
export const G = (inner, tf = '', cls = '') => `<g${tf ? ` transform="${tf}"` : ''}${cls ? ` class="${cls}"` : ''}>${inner}</g>`

/** Outlined "tube" (legs, arms, necks): an ink stroke with a paper core. */
export function tube (d, w = 9, solid = false) {
  return `<path d="${d}" class="s" style="stroke-width:${w}"/>` + (solid ? '' : `<path d="${d}" class="core" style="stroke-width:${w - 5.5}"/>`)
}

/** Little scatter of ink dashes inside a box (the reference's skirt pattern). */
export function dashes (x0, y0, x1, y1, count = 14, seed = 1) {
  let s = seed * 9301 + 49297
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
  let out = ''
  for (let i = 0; i < count; i++) {
    const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0)
    out += `<path d="M${n(x)} ${n(y)}q${n(-0.5 + rnd())} 3 ${n(-0.4 + rnd() * 0.8)} 6" class="s dash"/>`
  }
  return out
}

/** Speckle/confetti */
export function confetti (x0, y0, x1, y1, count = 30, seed = 3) {
  let s = seed * 7919
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647 }
  let out = ''
  for (let i = 0; i < count; i++) {
    const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0), r = rnd() * 180
    out += `<rect x="${n(x)}" y="${n(y)}" width="7" height="3.5" rx="1" class="${i % 3 ? 'f' : 'c'} conf" transform="rotate(${n(r)} ${n(x)} ${n(y)})" style="animation-delay:${n(rnd() * 3)}s"/>`
  }
  return out
}

export const star = (x, y, r = 6) => P(`M${x - r} ${y}L${x + r} ${y}M${x} ${y - r}L${x} ${y + r}M${x - r * 0.6} ${y - r * 0.6}L${x + r * 0.6} ${y + r * 0.6}M${x - r * 0.6} ${y + r * 0.6}L${x + r * 0.6} ${y - r * 0.6}`, 's thin twinkle')

/** A scribbled round tree. */
export function tree (x, y, s = 1) {
  return G(
    tube('M0 0 Q-2 -30 1 -60', 10) +
    P('M-34 -64 C-46 -86 -26 -112 -6 -104 C2 -128 36 -120 34 -96 C54 -90 50 -60 28 -58 C20 -44 -2 -46 -8 -56 C-24 -48 -40 -54 -34 -64 Z', 'p') +
    P('M-14 -84 q6 -6 12 0 M10 -96 q5 -5 10 0 M6 -70 q5 -5 10 0', 's thin'),
    `translate(${x} ${y}) scale(${s})`)
}

/**
 * A person in the reference style. Feet at (0,0), ~205 units tall at scale 1.
 * opts: hair, top, bottom, coat, pose ('stand'|'walk'|'sit'), arms, prop, back, glasses, beard, bag, flip
 */
export function person (o = {}) {
  const {
    x = 0, y = 0, s = 1, flip = false, hair = 'short', top = 'black', bottom = 'pants', coat = false,
    pose = 'stand', arms = 'down', prop = null, back = false, glasses = false, mustache = false, bag = false, anim = 'bob', delay = 0
  } = o
  let out = ''
  const sleeveSolid = top === 'black' && !coat

  // ---- behind-body things
  if (bag) out += P('M14 -142 C34 -150 48 -132 46 -108 C46 -96 40 -88 28 -88 C18 -88 16 -100 16 -110 Z', 'f') + L(18, -140, 30, -150)
  if (hair === 'long') out += P('M-16 -168 C-20 -192 19 -194 17 -168 L21 -134 Q0 -128 -21 -134 Z', 'f')
  if (prop === 'guitar') {
    out += G(P('M-6 -118 C-20 -126 -30 -112 -22 -102 C-30 -92 -20 -78 -6 -86 C6 -78 18 -86 14 -98 C22 -106 12 -120 -6 -118 Z', 'p') + C(-4, -102, 5, 'f') +
      tube('M8 -110 L52 -146', 7) + R(48, -154, 12, 10, 'f', 2), 'rotate(-6)')
  }

  // ---- legs
  if (pose !== 'sit') {
    const legs = pose === 'walk'
      ? [[-7, -86, -16, -44, -30, -8], [8, -86, 10, -46, 12, -8]]
      : [[-7, -86, -8, -46, -9, -8], [8, -86, 9, -46, 10, -8]]
    const pantsSolid = bottom === 'jeans'
    legs.forEach(([hx, hy, kx, ky, ax, ay]) => {
      const d = `M${hx} ${hy}Q${kx} ${ky} ${ax} ${ay}`
      if (bottom === 'pants' || bottom === 'jeans') out += tube(d, 17, pantsSolid)
      else out += tube(d, 9.5)
      // sock
      const dx = kx - ax, dy = ky - ay, l = Math.hypot(dx, dy) || 1
      if (bottom !== 'pants' && bottom !== 'jeans') out += L(ax, ay, ax + dx / l * 13, ay + dy / l * 13, 's', 10)
      // sneaker
      out += P(`M${ax - 8} ${ay - 3}Q${ax - 10} ${ay + 7} ${ax} ${ay + 8}L${ax + 19} ${ay + 8}Q${ax + 24} ${ay + 4} ${ax + 17} ${ay}Q${ax + 7} ${ay - 2} ${ax + 3} ${ay - 7}Z`, 'p')
      out += P(`M${ax - 9} ${ay + 4}L${ax + 21} ${ay + 4}`, 's thin')
      out += P(`M${ax + 3} ${ay - 4}q3 -7 7 -4q-2 4 -5 3q5 0 6 5`, 's thin')
    })
  }

  // ---- bottom garment
  if (pose !== 'sit') {
    if (bottom === 'skirt') out += P('M-19 -90 L19 -90 L30 -46 Q0 -40 -30 -46 Z', 'p') + dashes(-24, -84, 24, -52, 16, 4)
    if (bottom === 'shorts') out += P('M-19 -90 L19 -90 L24 -58 L3 -56 L0 -70 L-3 -56 L-24 -58 Z', 'p') + dashes(-20, -84, 20, -62, 10, 7)
    if (bottom === 'dress') out += P('M-19 -96 L19 -96 L32 -40 Q0 -34 -32 -40 Z', 'f')
  }

  // ---- torso
  const torso = pose === 'sit'
    ? 'M-21 -140 C-25 -124 -24 -112 -24 -100 L24 -100 C24 -112 25 -124 21 -140 Q0 -147 -21 -140 Z'
    : 'M-21 -140 C-25 -120 -22 -102 -19 -86 L19 -86 C22 -102 25 -120 21 -140 Q0 -147 -21 -140 Z'
  if (top === 'black') out += P(torso, 'f')
  else out += P(torso, 'p')
  if (top === 'stripes') out += [-128, -118, -108, -98].map(yy => L(-21, yy, 21, yy, 's thin')).join('')
  if (top === 'tee' && !back) out += P('M-7 -143 L0 -134 L7 -143', 's thin')
  if (top === 'cardigan') out += P(torso, 'f') + P('M-6 -143 L-3 -86 M6 -143 L3 -86', 'core', 'style="stroke-width:3"') + C(-2, -120, 1.6, 'pf') + C(-2, -106, 1.6, 'pf')
  if (top === 'hoodie') out += P('M-12 -142 Q0 -130 12 -142', 'core', 'style="stroke-width:2.5"') + L(-4, -136, -5, -122, 'core', 2) + L(4, -136, 5, -122, 'core', 2)

  // ---- coat (long open coat like the reference)
  if (coat) {
    out += P('M-22 -141 C-34 -112 -38 -80 -38 -40 L-20 -42 C-18 -80 -14 -110 -6 -142 Z', 'p')
    out += P('M22 -141 C34 -112 38 -80 40 -40 L22 -42 C20 -80 16 -112 6 -142 Z', 'p')
  }

  // ---- arms
  const A = {
    down: [['M-21 -137Q-31 -114 -29 -90', -29, -90], ['M21 -137Q31 -114 29 -90', 29, -90]],
    hold: [['M-21 -137Q-30 -112 -10 -104', -10, -104], ['M21 -137Q30 -112 10 -104', 10, -104]],
    up: [['M-21 -137Q-31 -114 -29 -90', -29, -90], ['M21 -137Q36 -156 30 -182', 30, -182]],
    both: [['M-21 -137Q-38 -156 -30 -184', -30, -184], ['M21 -137Q38 -156 30 -184', 30, -184]],
    mic: [['M-21 -137Q-31 -114 -29 -90', -29, -90], ['M21 -137Q34 -126 14 -150', 14, -150]],
    guitar: [['M-21 -137Q-24 -112 -4 -104', -4, -104], ['M21 -137Q14 -120 30 -132', 30, -132]],
    point: [['M-21 -137Q-31 -114 -29 -90', -29, -90], ['M21 -137Q44 -140 60 -158', 60, -158]],
    cross: [['M-21 -137Q-30 -110 12 -112', 12, -112], ['M21 -137Q30 -116 -10 -118', -10, -118]],
    pocket: [['M-21 -137Q-30 -114 -22 -94', -22, -94], ['M21 -137Q30 -114 22 -94', 22, -94]]
  }[arms] || []
  if (pose === 'sit' && back) { /* arms hidden from behind */ } else {
    A.forEach(([d, hx, hy]) => { out += tube(d, coat ? 11 : 9, sleeveSolid || (coat && false)); out += C(hx, hy, 4.2, 'p') })
  }

  // props held in front
  if (prop === 'mic') out += L(14, -150, 10, -128, 's', 4) + C(15, -154, 5, 'f')
  if (prop === 'mug') out += R(-14, -112, 13, 15, 'p', 2) + P('M-1 -108 q6 0 5 6 q-1 4 -5 3', 's thin')
  if (prop === 'laptop') out += P('M-26 -108 L22 -108 L28 -96 L-20 -96 Z', 'p') + L(-24, -102, 22, -102, 's thin')
  if (prop === 'pizza') out += P('M-18 -110 L18 -110 L14 -98 L-14 -98 Z', 'p') + P('M-12 -110 L-10 -116 L10 -116 L12 -110', 's thin')
  if (prop === 'trophy') out += P('M18 -186 L42 -186 Q42 -168 30 -164 Q18 -168 18 -186 Z', 'p') + L(30, -164, 30, -156) + L(24, -156, 36, -156) + C(30, -178, 2, 'c')
  if (prop === 'clipboard') out += R(-14, -122, 22, 28, 'p', 2) + L(-9, -112, 3, -112, 's thin') + L(-9, -104, 3, -104, 's thin')
  if (prop === 'controller') out += P('M-14 -110 Q-18 -98 -10 -98 Q-4 -102 0 -102 Q4 -102 10 -98 Q18 -98 14 -110 Z', 'f')
  if (prop === 'cup') out += P('M22 -98 L36 -98 L34 -82 L24 -82 Z', 'p')

  // ---- neck + head
  out += tube('M0 -152 L0 -140', 10)
  if (back) {
    out += C(0, -166, 15, 'p')
  } else {
    out += P('M-13 -160 Q-14 -176 0 -183 Q14 -176 13 -162 Q10 -148 0 -147 Q-10 -148 -13 -160 Z', 'p')
    out += P('M-14 -163 q-6 -1 -5 4 q1 3 5 2', 's thin')
  }

  // ---- hair
  const H = {
    short: 'M-14 -164 C-17 -186 -2 -191 8 -188 C16 -185 18 -174 14 -164 C10 -176 -4 -177 -14 -164 Z',
    bob: 'M-17 -150 C-22 -184 -6 -192 4 -190 C20 -188 22 -168 17 -150 L12 -150 C14 -168 6 -178 -4 -176 C-10 -170 -12 -160 -12 -150 Z',
    long: 'M-14 -166 C-12 -186 12 -188 15 -168 C6 -178 -4 -178 -14 -166 Z',
    cap: 'M-16 -170 C-14 -188 14 -190 16 -172 Z M14 -172 L26 -170 L14 -168 Z'
  }
  if (H[hair]) out += P(H[hair], 'f')
  if (hair === 'bun') out += P('M-12 -170 C-15 -180 -8 -186 -2 -182 M-6 -178 q3 6 6 0 q3 6 6 0 q3 5 6 -1 M4 -184 c-8 -6 -2 -17 6 -13 c7 3 2 11 -3 8 M14 -176 C16 -170 14 -166 12 -164', 's')
  if (hair === 'curly') out += P('M-14 -168 c-6 -6 0 -14 6 -10 c0 -8 10 -8 11 -2 c4 -6 12 -2 10 4 c6 0 6 8 1 10 c-4 -6 -12 -8 -16 -4 c-4 -2 -8 0 -12 2 Z', 'f')
  if (hair === 'wave') out += P('M-14 -166 C-14 -184 0 -188 10 -184 C16 -180 16 -172 14 -166 M-12 -174 q4 -4 8 0 q4 -5 8 0 q3 -3 7 1', 's')
  if (hair === 'bald') out += P('M-14 -166 q-3 -8 2 -12 M14 -166 q3 -8 -2 -12', 's') + P('M-6 -182 q6 -3 12 0', 's thin')
  if (hair === 'grey') out += P('M-14 -166 C-14 -184 14 -186 14 -166 C8 -176 -6 -176 -14 -166 Z', 'p') + C(0, -188, 7, 'p') + P('M-6 -174 q6 -4 12 0', 's thin')
  if (back && hair !== 'bald') out += P('M-15 -164 C-17 -186 17 -186 15 -164 C10 -156 -10 -156 -15 -164 Z', hair === 'grey' || hair === 'wave' || hair === 'bun' ? 'p' : 'f')

  // ---- face
  if (!back) {
    out += L(-5, -169, -5, -165, 's', 3.2) + L(5, -169, 5, -165, 's', 3.2)
    out += C(-8, -159, 3, 'c') + C(8, -159, 3, 'c')
    out += P('M0 -164 q3 1 0 3', 's thin') + P('M-4 -156 q4 2.5 8 0', 's thin')
    if (glasses) out += C(-5, -167, 5, 's thin') + C(6, -167, 5, 's thin') + L(0, -167, 1, -167, 's thin')
    if (mustache) out += P('M-7 -158 q4 -4 7 -1 q3 -3 7 1', 's')
  }

  const tf = `translate(${x} ${y}) scale(${flip ? -s : s} ${s})`
  return `<g transform="${tf}"><g class="${anim}" style="animation-delay:${delay}s">${out}</g></g>`
}

// Cast presets
export const cast = {
  you: o => person({ hair: 'wave', top: 'stripes', bottom: 'pants', ...o }),
  kalo: o => person({ hair: 'short', top: 'hoodie', bottom: 'jeans', ...o }),
  viki: o => person({ hair: 'bun', top: 'black', bottom: 'skirt', coat: true, bag: true, ...o }),
  mira: o => person({ hair: 'long', top: 'black', bottom: 'shorts', ...o }),
  neshev: o => person({ hair: 'bald', top: 'cardigan', bottom: 'pants', glasses: true, ...o }),
  bobi: o => person({ hair: 'curly', top: 'tee', bottom: 'shorts', ...o }),
  stefka: o => person({ hair: 'grey', top: 'cardigan', bottom: 'dress', glasses: true, ...o }),
  zhoro: o => person({ hair: 'cap', top: 'black', bottom: 'jeans', mustache: true, ...o }),
  desi: o => person({ hair: 'bob', top: 'white', bottom: 'jeans', coat: true, ...o }),
  extra: o => person({ hair: ['short', 'bob', 'curly', 'long'][o.v % 4], top: ['white', 'black', 'tee', 'stripes'][o.v % 4], bottom: ['jeans', 'skirt', 'pants', 'shorts'][o.v % 4], ...o })
}
