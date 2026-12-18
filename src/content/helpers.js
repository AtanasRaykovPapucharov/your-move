// Helpers for building rich lesson HTML (payoff matrices, callouts)

/**
 * Builds a payoff matrix table.
 * cells[r][c] = [rowPayoff, colPayoff]
 * hl: array of [r,c] cells to highlight as equilibria
 */
export function matrix ({ rows, cols, cells, hl = [], rowName = '', colName = '', caption = '' }) {
  const isHl = (r, c) => hl.some(([a, b]) => a === r && b === c)
  let h = '<div class="payoff-wrap"><table class="payoff">'
  if (caption) h += `<caption>${caption}</caption>`
  h += `<thead><tr><th class="corner"><span class="pr">${rowName}</span> \\ <span class="pc">${colName}</span></th>`
  cols.forEach(c => { h += `<th class="pc">${c}</th>` })
  h += '</tr></thead><tbody>'
  rows.forEach((r, i) => {
    h += `<tr><th class="pr">${r}</th>`
    cols.forEach((_, j) => {
      const [a, b] = cells[i][j]
      h += `<td class="${isHl(i, j) ? 'eq' : ''}"><span class="pr">${a}</span>, <span class="pc">${b}</span></td>`
    })
    h += '</tr>'
  })
  return h + '</tbody></table></div>'
}

export const key = (title, body) => `<div class="callout key"><div class="callout-t">${title}</div>${body}</div>`
export const ex = (title, body) => `<div class="callout ex"><div class="callout-t">${title}</div>${body}</div>`
export const warn = (title, body) => `<div class="callout warn"><div class="callout-t">${title}</div>${body}</div>`
export const formula = f => `<div class="formula">${f}</div>`
