// Core game-theory algorithms used by the labs.

/** cells[r][c] = [u1, u2]. Returns array of [r, c] pure Nash equilibria. */
export function pureNash (cells) {
  const R = cells.length, C = cells[0].length
  const out = []
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      const u1 = +cells[r][c][0], u2 = +cells[r][c][1]
      let ok = true
      for (let r2 = 0; r2 < R && ok; r2++) if (+cells[r2][c][0] > u1) ok = false
      for (let c2 = 0; c2 < C && ok; c2++) if (+cells[r][c2][1] > u2) ok = false
      if (ok) out.push([r, c])
    }
  }
  return out
}

/** Best responses: rowBR[c] = rows maximising u1 for column c; colBR[r] = columns maximising u2 for row r. */
export function bestResponses (cells) {
  const R = cells.length, C = cells[0].length
  const rowBR = [], colBR = []
  for (let c = 0; c < C; c++) {
    const m = Math.max(...cells.map(row => +row[c][0]))
    rowBR.push(cells.map((row, r) => (+row[c][0] === m ? r : -1)).filter(r => r >= 0))
  }
  for (let r = 0; r < R; r++) {
    const m = Math.max(...cells[r].map(x => +x[1]))
    colBR.push(cells[r].map((x, c) => (+x[1] === m ? c : -1)).filter(c => c >= 0))
  }
  return { rowBR, colBR }
}

/** Strictly dominant strategy index for each player (or -1). */
export function dominant (cells) {
  const R = cells.length, C = cells[0].length
  let row = -1, col = -1
  for (let r = 0; r < R; r++) {
    let dom = true
    for (let r2 = 0; r2 < R && dom; r2++) {
      if (r2 === r) continue
      for (let c = 0; c < C; c++) if (!(+cells[r][c][0] > +cells[r2][c][0])) { dom = false; break }
    }
    if (dom) row = r
  }
  for (let c = 0; c < C; c++) {
    let dom = true
    for (let c2 = 0; c2 < C && dom; c2++) {
      if (c2 === c) continue
      for (let r = 0; r < R; r++) if (!(+cells[r][c][1] > +cells[r][c2][1])) { dom = false; break }
    }
    if (dom) col = c
  }
  return { row, col }
}

/**
 * Fully mixed equilibrium of a 2x2 game.
 * p = P(row plays 0), q = P(col plays 0). Returns null when no interior mix exists.
 */
export function mixed2x2 (cells) {
  const A = cells.map(r => r.map(x => +x[0]))
  const B = cells.map(r => r.map(x => +x[1]))
  const dq = A[0][0] - A[0][1] - A[1][0] + A[1][1]
  const dp = B[0][0] - B[1][0] - B[0][1] + B[1][1]
  if (Math.abs(dq) < 1e-9 || Math.abs(dp) < 1e-9) return null
  const q = (A[1][1] - A[0][1]) / dq
  const p = (B[1][1] - B[1][0]) / dp
  if (q <= 0 || q >= 1 || p <= 0 || p >= 1) return null
  const v1 = A[0][0] * q + A[0][1] * (1 - q)
  const v2 = B[0][0] * p + B[1][0] * (1 - p)
  return { p, q, v1, v2 }
}

/** Parse "0.5", "1/2", "0,5" → number (NaN if not numeric). */
export function parseNum (s) {
  if (typeof s === 'number') return s
  const t = String(s).trim().replace(',', '.').replace(/\s+/g, '')
  if (/^-?\d+(\.\d+)?\/\d+(\.\d+)?$/.test(t)) { const [a, b] = t.split('/').map(Number); return b ? a / b : NaN }
  if (/^-?\d*\.?\d+%$/.test(t)) return Number(t.slice(0, -1)) / 100
  return t === '' ? NaN : Number(t)
}

// --- Repeated prisoner's dilemma -----------------------------------------
export const PD_PAYOFF = { CC: [3, 3], CD: [0, 5], DC: [5, 0], DD: [1, 1] }

export const STRATEGIES = {
  tft: { name: { bg: 'Око за око', en: 'Tit for Tat' }, color: '#3d5afe', move: (my, op) => (op.length ? op[op.length - 1] : 'C') },
  gtft: { name: { bg: 'Великодушно око за око', en: 'Generous TFT' }, color: '#00897b', move: (my, op) => (!op.length || op[op.length - 1] === 'C' ? 'C' : Math.random() < 0.3 ? 'C' : 'D') },
  tf2t: { name: { bg: 'Око за две очи', en: 'Tit for Two Tats' }, color: '#26a69a', move: (my, op) => (op.length >= 2 && op[op.length - 1] === 'D' && op[op.length - 2] === 'D' ? 'D' : 'C') },
  grim: { name: { bg: 'Мрачен спусък', en: 'Grim Trigger' }, color: '#6d4c41', move: (my, op) => (op.includes('D') ? 'D' : 'C') },
  pavlov: { name: { bg: 'Павлов', en: 'Pavlov' }, color: '#8e24aa', move: (my, op) => { if (!my.length) return 'C'; const l = my.length - 1; return my[l] === op[l] ? 'C' : 'D' } },
  allc: { name: { bg: 'Винаги сътрудничи', en: 'Always Cooperate' }, color: '#43a047', move: () => 'C' },
  alld: { name: { bg: 'Винаги предавай', en: 'Always Defect' }, color: '#e53935', move: () => 'D' },
  joss: { name: { bg: 'Джос (хитрец)', en: 'Joss (sneaky)' }, color: '#f4511e', move: (my, op) => (Math.random() < 0.1 ? 'D' : op.length ? op[op.length - 1] : 'C') },
  rand: { name: { bg: 'Случайна', en: 'Random' }, color: '#757575', move: () => (Math.random() < 0.5 ? 'C' : 'D') }
}

export function playMatch (a, b, rounds, noise) {
  const ha = [], hb = []
  let sa = 0, sb = 0
  for (let i = 0; i < rounds; i++) {
    let ma = STRATEGIES[a].move(ha, hb)
    let mb = STRATEGIES[b].move(hb, ha)
    if (Math.random() < noise) ma = ma === 'C' ? 'D' : 'C'
    if (Math.random() < noise) mb = mb === 'C' ? 'D' : 'C'
    const [pa, pb] = PD_PAYOFF[ma + mb]
    sa += pa; sb += pb
    ha.push(ma); hb.push(mb)
  }
  return [sa, sb]
}

/** Round robin including self-play, repeated `reps` times to smooth randomness. Returns per-round averages. */
export function tournament (keys, rounds = 200, noise = 0, reps = 5) {
  const score = Object.fromEntries(keys.map(k => [k, 0]))
  const games = Object.fromEntries(keys.map(k => [k, 0]))
  for (let rep = 0; rep < reps; rep++) {
    for (let i = 0; i < keys.length; i++) {
      for (let j = i; j < keys.length; j++) {
        const [sa, sb] = playMatch(keys[i], keys[j], rounds, noise)
        score[keys[i]] += sa; games[keys[i]] += rounds
        if (i !== j) { score[keys[j]] += sb; games[keys[j]] += rounds }
      }
    }
  }
  return keys.map(k => ({ key: k, avg: score[k] / Math.max(1, games[k]) })).sort((x, y) => y.avg - x.avg)
}
