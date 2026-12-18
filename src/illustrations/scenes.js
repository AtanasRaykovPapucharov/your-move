// Story illustrations in the reference ink style. Each returns SVG inner markup for a 800×420 canvas
// (the hero uses 640×460). Text labels are passed in already localised.
import { P, C, R, L, T, G, tube, tree, star, confetti, cast, person, dashes } from './kit'

const ground = (y = 392) => P(`M24 ${y}Q220 ${y - 5} 400 ${y - 1}T776 ${y + 2}`, 's')
const bird = (x, y, s = 1) => P(`M${x} ${y}q${5 * s} ${-6 * s} ${10 * s} 0q${5 * s} ${-6 * s} ${10 * s} 0`, 's thin')
const cloud = (x, y) => P(`M${x} ${y}c-4 -14 14 -20 22 -10c6 -12 26 -8 24 6c10 0 10 12 0 12h-44c-8 0 -10 -8 -2 -8z`, 's thin')

function windowsGrid (x, y, cols, rows, w, h, gx, gy, seed = 1) {
  let s = seed, out = ''
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    s = (s * 16807) % 2147483647
    const k = s % 7
    out += R(x + i * (w + gx), y + j * (h + gy), w, h, k < 2 ? 'f' : k === 2 ? 'c' : 'p', 1.5)
  }
  return out
}

export const scenes = {
  hero (t) {
    return {
      vb: '0 0 640 460',
      svg:
        // doodles: payoff matrix, dice, arrows, stars
        G(R(0, 0, 112, 84, 'p', 6) + L(56, 0, 56, 84) + L(0, 42, 112, 42) +
          T(28, 28, '3,3', 17) + T(84, 28, '0,5', 17) + T(28, 70, '5,0', 17) + R(58, 44, 52, 38, 'c', 4) + T(84, 70, '1,1', 17, 'tx pt'),
        'translate(26 74) rotate(-6)', 'float') +
        G(R(0, 0, 46, 46, 'p', 8) + C(12, 12, 4, 'f') + C(34, 34, 4, 'f') + C(23, 23, 4, 'f'), 'translate(540 70) rotate(12)', 'float d2') +
        P('M150 150 q40 -50 92 -30', 's thin dashline') + P('M236 116 l8 6 l-10 3', 's thin') +
        star(500, 40, 7) + star(600, 180, 5) + star(70, 200, 5) + C(200, 60, 4, 'c') + C(470, 150, 3.5, 'c') +
        T(565, 160, 'δ ≥ ½', 18, 'tx hand', 'middle', -8) +
        ground(440) +
        cast.kalo({ x: 170, y: 430, s: 1.25, arms: 'pocket', prop: null, delay: 0.3 }) +
        cast.viki({ x: 320, y: 432, s: 1.45, pose: 'walk', arms: 'pocket', delay: 0 }) +
        cast.you({ x: 470, y: 430, s: 1.25, arms: 'hold', prop: 'laptop', flip: true, delay: 0.6 })
    }
  },

  campus (t) {
    const cols = [0, 1, 2, 3, 4, 5].map(i => tube(`M${310 + i * 36} 360 L${310 + i * 36} 254`, 14)).join('')
    return {
      svg:
        cloud(90, 70) + cloud(640, 54) + bird(560, 100) + bird(590, 86, 0.8) +
        // rectorate facade
        P('M240 360 L240 220 L560 220 L560 360', 'p') +
        P('M226 220 L400 160 L574 220 Z', 'p') + C(400, 196, 12, 's thin') +
        P('M352 160 Q352 96 400 92 Q448 96 448 160 Z', 'p') + P('M370 160 Q372 112 400 108 M430 160 Q428 112 400 108', 's thin') +
        R(394, 72, 12, 20, 'f', 2) +
        cols +
        R(230, 360, 340, 10, 'p', 2) + R(214, 370, 372, 10, 'p', 2) +
        windowsGrid(256, 268, 1, 3, 14, 18, 8, 12, 3) + windowsGrid(530, 268, 1, 3, 14, 18, 8, 12, 7) +
        L(240, 246, 560, 246) + T(400, 240, t.sofia, 11, 'tx caps') +
        tree(130, 392, 1.1) + tree(690, 392, 1.25) + tree(756, 394, 0.8) +
        ground() +
        cast.kalo({ x: 150, y: 392, s: 0.95, arms: 'hold', prop: 'mug', delay: 0.4 }) +
        cast.you({ x: 214, y: 394, s: 0.98, arms: 'down', delay: 0 }) +
        cast.viki({ x: 640, y: 394, s: 1.02, arms: 'pocket', flip: true, delay: 0.8 })
    }
  },

  lecture (t) {
    return {
      svg:
        // chalkboard
        R(150, 40, 420, 200, 'f', 6) + R(140, 236, 440, 8, 'p', 2) +
        G(R(0, 0, 160, 110, 'chalkbox', 4) + L(80, 0, 80, 110, 'chalk') + L(0, 55, 160, 55, 'chalk') +
          T(40, 36, '3, 3', 20, 'chalktx') + T(120, 36, '1, 0', 20, 'chalktx') + T(40, 92, '0, 1', 20, 'chalktx') + T(120, 92, '2, 2', 20, 'chalktx'),
        'translate(186 82)') +
        T(470, 110, t.everything, 22, 'chalktx hand') + T(470, 146, 'Nash happens', 18, 'chalktx hand') + P('M400 170 q70 14 140 -4', 'chalk') +
        // professor
        cast.neshev({ x: 650, y: 392, s: 1.05, arms: 'point', prop: null, flip: true, delay: 0.2 }) +
        R(668, 280, 14, 16, 'p', 2) +
        // students behind desk
        cast.viki({ x: 200, y: 400, s: 0.92, arms: 'hold', coat: false, bag: false, delay: 0.5 }) +
        cast.you({ x: 300, y: 400, s: 0.92, arms: 'hold', delay: 0 }) +
        cast.kalo({ x: 400, y: 400, s: 0.92, arms: 'hold', prop: 'laptop', delay: 1 }) +
        R(120, 316, 380, 18, 'p', 3) + P('M132 334 L132 392 M488 334 L488 392', 's') +
        G(P('M0 0 l12 -10 l2 6 Z', 'p') + L(4, -6, 20, -22, 's thin'), 'translate(212 316)') +
        R(180, 302, 40, 14, 'p', 2) + dashes(184, 304, 216, 314, 5, 2) +
        ground()
    }
  },

  dorm (t) {
    return {
      svg:
        cloud(80, 60) + bird(660, 70) +
        // panel block
        R(250, 30, 300, 362, 'p', 2) + windowsGrid(268, 50, 8, 8, 22, 18, 12, 14, 11) +
        R(372, 340, 56, 52, 'p', 2) + L(400, 340, 400, 392) + C(400, 318, 15, 'f') + T(400, 325, '8', 20, 'chalktx') +
        R(560, 160, 150, 232, 'p', 2) + windowsGrid(574, 176, 4, 6, 20, 16, 14, 18, 5) +
        tree(130, 392, 1) + tree(205, 396, 0.75) +
        ground() +
        cast.bobi({ x: 120, y: 394, s: 1, arms: 'up', delay: 0 }) +
        cast.you({ x: 460, y: 394, s: 1, arms: 'pocket', flip: true, bag: true, delay: 0.4 }) +
        G(R(0, 0, 70, 30, 'p', 10) + T(35, 20, t.party, 13, 'tx'), 'translate(150 150) rotate(-6)', 'float') +
        P('M150 184 L134 214', 's thin')
    }
  },

  party (t) {
    let bulbs = ''
    for (let i = 0; i < 14; i++) {
      const x = 40 + i * 56, y = 46 + (i % 2 ? 22 : 0)
      bulbs += L(x, y - 6, x, y, 's thin') + C(x, y + 7, 7, i % 3 ? 'p twinkle' : 'c twinkle')
    }
    return {
      svg:
        P('M20 40 Q60 80 96 62 T208 64 T320 62 T432 64 T544 62 T656 64 T780 44', 's thin') + bulbs +
        C(400, 120, 26, 'p') + P('M376 112 Q400 104 424 112 M374 128 Q400 136 426 128 M400 94 Q388 120 400 146 M400 94 Q412 120 400 146', 's thin') + L(400, 70, 400, 94) +
        // speaker
        R(640, 236, 80, 156, 'f', 6) + C(680, 280, 20, 'core') + C(680, 280, 8, 'core') + C(680, 350, 26, 'core') +
        star(560, 140, 7) + star(250, 150, 6) +
        ground() +
        cast.extra({ v: 1, x: 140, y: 392, s: 0.95, arms: 'both', delay: 0.1, anim: 'dance' }) +
        cast.bobi({ x: 250, y: 394, s: 0.98, arms: 'both', delay: 0.4, anim: 'dance' }) +
        cast.mira({ x: 410, y: 394, s: 1.02, arms: 'hold', prop: 'mug', delay: 0, anim: 'bob' }) +
        cast.you({ x: 510, y: 394, s: 1, arms: 'pocket', flip: true, delay: 0.7 }) +
        cast.extra({ v: 2, x: 600, y: 392, s: 0.9, arms: 'up', delay: 0.2, anim: 'dance', flip: true })
    }
  },

  library (t) {
    let shelves = ''
    for (let k = 0; k < 2; k++) {
      const x0 = 40 + k * 560
      shelves += R(x0, 60, 160, 300, 'p', 2)
      for (let r = 0; r < 4; r++) {
        shelves += L(x0, 60 + (r + 1) * 75, x0 + 160, 60 + (r + 1) * 75)
        for (let b = 0; b < 9; b++) {
          const h = 50 + ((b * 7 + r * 3 + k) % 4) * 6
          shelves += R(x0 + 8 + b * 16.5, 60 + (r + 1) * 75 - h, 13, h, (b + r + k) % 4 === 0 ? 'f' : (b + r) % 7 === 3 ? 'c' : 'p', 1)
        }
      }
    }
    return {
      svg:
        shelves +
        // whiteboard with pixel man
        R(250, 50, 300, 150, 'p', 4) +
        G(R(0, 0, 12, 12, 'f', 0) + R(-6, 14, 24, 18, 'f', 0) + R(-14, 16, 8, 6, 'f', 0) + R(18, 16, 8, 6, 'f', 0) + R(-2, 34, 6, 12, 'f', 0) + R(8, 34, 6, 12, 'f', 0), 'translate(300 90)') +
        T(440, 110, '3,3 | 1,0', 18, 'tx hand') + T(440, 140, '0,1 | 2,2', 18, 'tx hand') +
        // lamp
        P('M600 60 L630 60', 's') +
        cast.viki({ x: 300, y: 392, s: 1.02, arms: 'point', coat: true, delay: 0.2 }) +
        cast.kalo({ x: 440, y: 400, s: 0.95, arms: 'hold', delay: 0 }) +
        cast.you({ x: 530, y: 400, s: 0.95, arms: 'hold', flip: true, delay: 0.5 }) +
        R(380, 318, 220, 16, 'p', 3) + P('M392 334 L392 392 M588 334 L588 392', 's') +
        P('M420 318 L446 296 L486 296 L470 318 Z', 'p') + R(510, 308, 28, 10, 'c', 2) +
        ground()
    }
  },

  prisoners (t) {
    return {
      svg:
        // clock
        C(140, 90, 34, 'p') + L(140, 90, 140, 70) + L(140, 90, 156, 98) + C(140, 90, 3, 'f') +
        // key board
        R(560, 50, 160, 100, 'p', 4) + [0, 1, 2, 3, 4].map(i => C(580 + i * 30, 76, 3, 'f') + P(`M${580 + i * 30} 79 l0 26 l6 0 M${580 + i * 30} 96 l5 0`, 's thin')).join('') +
        T(640, 138, t.blockKeys, 12, 'tx caps') +
        // two doors
        R(30, 150, 90, 242, 'p', 2) + C(106, 280, 4, 'f') + T(75, 178, 'A', 18, 'tx big') +
        // extinguisher
        G(R(0, 0, 26, 64, 'c', 8) + R(6, -10, 14, 10, 'f', 2) + P('M20 -6 q16 -4 18 14', 's'), 'translate(160 328)') +
        P('M196 350 c10 -16 30 -8 26 6 c14 -6 22 8 10 14 c4 12 -14 16 -20 8 c-10 8 -26 -2 -16 -12', 's thin') +
        // desk + Stefka
        cast.stefka({ x: 560, y: 400, s: 1, arms: 'hold', delay: 0 }) +
        R(450, 300, 260, 20, 'p', 3) + R(470, 320, 220, 72, 'p', 2) + L(580, 320, 580, 392) +
        R(470, 272, 60, 28, 'p', 2) + L(476, 282, 520, 282, 's thin') + L(476, 290, 510, 290, 's thin') +
        R(640, 280, 22, 20, 'p', 3) +
        // nervous you
        cast.you({ x: 330, y: 394, s: 1.02, arms: 'pocket', delay: 0.3 }) +
        P('M356 182 q4 8 0 12 q-4 -4 0 -12', 'p') + P('M366 196 q3 6 0 9 q-3 -3 0 -9', 'p') +
        ground()
    }
  },

  band (t) {
    let crowd = ''
    for (let i = 0; i < 12; i++) {
      const x = 30 + i * 66
      crowd += P(`M${x - 30} 420 Q${x - 30} 376 ${x} 374 Q${x + 30} 376 ${x + 30} 420 Z`, 'f')
      crowd += C(x, 360, 15, 'f')
      if (i % 3 === 1) crowd += tube(`M${x + 18} 380 Q${x + 30} 350 ${x + 24} 324`, 8, true)
    }
    return {
      svg:
        // spotlights
        P('M180 0 L110 330 L250 330 Z', 'beam') + P('M420 0 L350 330 L490 330 Z', 'beam') + P('M640 0 L570 330 L710 330 Z', 'beam') +
        R(160, 0, 40, 16, 'f', 2) + R(400, 0, 40, 16, 'f', 2) + R(620, 0, 40, 16, 'f', 2) +
        // amps & drums
        R(40, 200, 90, 130, 'f', 4) + R(48, 210, 74, 50, 'core', 2) + C(85, 296, 18, 'core') +
        R(670, 200, 90, 130, 'f', 4) + C(715, 236, 14, 'core') + C(715, 292, 22, 'core') +
        C(560, 276, 34, 'p') + T(560, 284, '0Σ', 18, 'tx big') + C(510, 300, 18, 'p') + L(608, 240, 632, 226) + P('M610 226 L654 226', 's') +
        cast.extra({ v: 0, x: 560, y: 330, s: 0.8, arms: 'hold', delay: 0.5, anim: 'dance' }) +
        cast.mira({ x: 400, y: 330, s: 1.05, arms: 'mic', prop: 'mic', delay: 0, anim: 'dance' }) +
        L(410, 330, 410, 200, 's', 3) +
        cast.you({ x: 250, y: 330, s: 1.02, arms: 'guitar', prop: 'guitar', delay: 0.3, anim: 'dance' }) +
        P('M20 330 L780 330', 's') + P('M20 340 L780 340', 's thin') +
        star(300, 60, 6) + star(520, 80, 6) + P('M470 120 q10 -16 4 -30 m0 0 l8 4', 's thin note') + P('M320 110 q10 -16 4 -30 m0 0 l8 4', 's thin note') +
        crowd
    }
  },

  rps (t) {
    const fist = G(R(-22, -16, 44, 32, 'p', 12) + P('M-8 -16 L-8 -4 M4 -16 L4 -4 M14 -14 L14 -4', 's thin'), '')
    const paper = G(R(-20, -24, 40, 48, 'p', 4) + [-12, -4, 4, 12].map(y => L(-12, y, 12, y, 's thin')).join(''), '')
    return {
      svg:
        // amp in the middle
        R(340, 250, 120, 142, 'f', 6) + C(400, 300, 22, 'core') + C(400, 360, 14, 'core') + T(400, 238, '?', 36, 'tx big') +
        // bubbles
        G(C(0, 0, 46, 'p') + P('M-20 40 L-34 66 L0 44', 'p') + fist, 'translate(230 110)', 'float') +
        G(C(0, 0, 46, 'p') + P('M20 40 L34 66 L0 44', 'p') + paper, 'translate(570 110)', 'float d2') +
        cast.kalo({ x: 250, y: 394, s: 1.05, arms: 'hold', delay: 0 }) +
        cast.you({ x: 560, y: 394, s: 1.05, arms: 'hold', flip: true, delay: 0.3 }) +
        cast.viki({ x: 120, y: 394, s: 0.95, arms: 'cross', coat: true, delay: 0.6 }) +
        T(690, 230, '⅓ ⅓ ⅓', 22, 'tx hand', 'middle', -6) +
        ground()
    }
  },

  night (t) {
    let sky = ''
    for (let i = 0; i < 14; i++) sky += star(30 + ((i * 137) % 740), 20 + ((i * 59) % 110), 3 + (i % 3))
    let city = ''
    const hs = [40, 66, 36, 84, 54, 30, 72, 48, 60, 38, 78, 46, 58]
    hs.forEach((h, i) => { city += R(14 + i * 60, 262 - h, 50, h, 'p', 1) + windowsGrid(22 + i * 60, 270 - h, 3, Math.floor(h / 24), 8, 9, 6, 13, i + 2) })
    let bricks = ''
    for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) bricks += L(30 + k * 90 + (r % 2) * 45, 312 + r * 28, 30 + k * 90 + (r % 2) * 45, 330 + r * 28, 's thin')
    return {
      svg:
        sky + C(690, 62, 28, 'p') + C(680, 55, 5, 's thin') + C(700, 72, 3.5, 's thin') +
        P('M0 230 Q150 120 300 160 Q380 128 470 168 Q600 130 800 220 L800 262 L0 262 Z', 'p') +
        P('M250 150 Q290 142 320 156 M420 150 Q470 160 520 156', 's thin') +
        city + P('M560 222 Q580 186 600 222 Z', 'p') + L(580, 186, 580, 174) +
        R(-4, 296, 808, 130, 'p', 0) + L(0, 296, 800, 296) + bricks +
        cast.you({ x: 250, y: 432, s: 1.36, pose: 'sit', back: true, delay: 0 }) +
        cast.kalo({ x: 340, y: 432, s: 1.36, pose: 'sit', back: true, delay: 0.5 }) +
        cast.viki({ x: 440, y: 432, s: 1.36, pose: 'sit', back: true, bag: false, coat: false, delay: 1 }) +
        cast.mira({ x: 530, y: 432, s: 1.36, pose: 'sit', back: true, delay: 1.5 }) +
        R(610, 262, 18, 34, 'c', 4) + R(610, 254, 18, 10, 'f', 2) + R(632, 276, 16, 20, 'p', 3)
    }
  },

  workroom (t) {
    const cols = [t.todo, t.doing, t.done]
    let board = R(170, 40, 460, 230, 'p', 4)
    cols.forEach((c, i) => {
      board += T(247 + i * 153, 68, c, 14, 'tx caps') + (i ? L(170 + i * 153, 50, 170 + i * 153, 260, 's thin') : '')
      for (let k = 0; k < 3 - (i === 2 ? 0 : i); k++) {
        board += G(R(0, 0, 50, 42, (i + k) % 3 === 0 ? 'c' : 'p', 2) + L(8, 14, 40, 14, 's thin') + L(8, 24, 32, 24, 's thin'),
          `translate(${190 + i * 153 + (k % 2) * 56} ${84 + Math.floor(k / 2) * 56 + k * 4}) rotate(${(k % 2 ? 4 : -3)})`)
      }
    })
    return {
      svg:
        board +
        cast.you({ x: 120, y: 394, s: 1.05, arms: 'point', delay: 0 }) +
        cast.kalo({ x: 400, y: 404, s: 0.95, arms: 'hold', delay: 0.3 }) +
        cast.viki({ x: 520, y: 404, s: 0.95, arms: 'hold', coat: false, bag: false, delay: 0.6, flip: true }) +
        R(330, 320, 300, 16, 'p', 3) + P('M342 336 L342 392 M618 336 L618 392', 's') +
        P('M360 320 L390 290 L450 290 L432 320 Z', 'p') + L(400, 300, 430, 300, 's thin') + L(398, 308, 420, 308, 's thin') +
        R(480, 302, 60, 18, 'f', 3) + P('M492 306 l12 8', 'core', 'style="stroke-width:2"') +
        R(660, 300, 26, 32, 'p', 3) + P('M664 300 q10 -20 20 0', 's thin') +
        ground()
    }
  },

  expo (t) {
    const booth = (x, label, accent) =>
      R(x, 120, 170, 200, 'p', 3) + R(x + 20, 140, 130, 70, accent ? 'c' : 'f', 3) + T(x + 85, 182, label, 14, accent ? 'tx' : 'chalktx') +
      R(x + 30, 240, 110, 80, 'p', 2) + R(x + 50, 222, 70, 18, 'f', 2)
    let crowd = ''
    for (let i = 0; i < 6; i++) crowd += cast.extra({ v: i, x: 70 + i * 128 + (i % 2) * 20, y: 404, s: 0.72, arms: i % 2 ? 'hold' : 'pocket', prop: i === 3 ? 'controller' : null, flip: i % 2 === 0, delay: i * 0.3 })
    return {
      svg:
        // hanging sign
        L(300, 0, 300, 30) + L(500, 0, 500, 30) + R(260, 30, 280, 54, 'f', 6) + T(400, 66, 'LEVEL · НИВО', 24, 'chalktx big') +
        booth(40, 'STUDIO', false) + booth(315, '{game}', true) + booth(590, 'INDIE', false) +
        // pixel trio on our banner
        star(250, 110, 6) + star(560, 100, 6) +
        cast.desi({ x: 470, y: 404, s: 0.9, arms: 'hold', prop: 'clipboard', delay: 0.2 }) +
        crowd +
        ground(404)
    }
  },

  trophy (t) {
    return {
      svg:
        P('M120 0 L60 392 L260 392 Z', 'beam') + P('M680 0 L540 392 L740 392 Z', 'beam') +
        confetti(40, 10, 760, 260, 60, 5) +
        R(260, 330, 280, 62, 'p', 4) + T(400, 368, '1', 26, 'tx big') +
        cast.kalo({ x: 320, y: 330, s: 0.95, arms: 'up', delay: 0.2, anim: 'jump' }) +
        cast.viki({ x: 400, y: 330, s: 1, arms: 'both', coat: true, delay: 0, anim: 'jump' }) +
        cast.you({ x: 478, y: 330, s: 0.95, arms: 'up', prop: 'trophy', flip: true, delay: 0.4, anim: 'jump' }) +
        ground()
    }
  }
}

export const sceneAlias = {
  balance: 'workroom', tree: 'night', repeated: 'night', nash: 'campus', matrix: 'lecture', types: 'lecture',
  penalty: 'campus', auction: 'workroom', hero: 'campus', ev: 'expo'
}
export { person }
