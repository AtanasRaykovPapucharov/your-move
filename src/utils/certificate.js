// Draws the course certificate on a canvas and downloads it as a PNG.

function roundRect (ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function die (ctx, x, y, s) {
  ctx.save()
  ctx.translate(x, y); ctx.rotate(-0.14)
  const g = ctx.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2)
  g.addColorStop(0, '#3d5afe'); g.addColorStop(1, '#ff4081')
  ctx.fillStyle = g
  roundRect(ctx, -s / 2, -s / 2, s, s, s * 0.24); ctx.fill()
  ctx.fillStyle = '#fff'
  const p = s * 0.23, r = s * 0.085
  ;[[-p, -p], [p, -p], [0, 0], [-p, p], [p, p]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a, b, r, 0, Math.PI * 2); ctx.fill() })
  ctx.restore()
}

/**
 * @param {{ lang: 'bg'|'en', name: string, game: string, score: number, quizPct: number,
 *           tasks: number, achievements: number, endings: number, tier?: string }} d
 */
export async function makeCertificate (d) {
  try { await document.fonts?.ready } catch { /* fonts optional */ }
  const W = 1600, H = 1000
  const c = document.createElement('canvas')
  c.width = W; c.height = H
  const ctx = c.getContext('2d')
  const en = d.lang === 'en'
  const display = '"Unbounded Variable", "Manrope Variable", sans-serif'
  const body = '"Manrope Variable", "Segoe UI", sans-serif'

  // paper + gradient frame
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H)
  const fr = ctx.createLinearGradient(0, 0, W, H)
  fr.addColorStop(0, '#3d5afe'); fr.addColorStop(1, '#ff4081')
  ctx.lineWidth = 18; ctx.strokeStyle = fr
  roundRect(ctx, 40, 40, W - 80, H - 80, 40); ctx.stroke()
  ctx.setLineDash([10, 14]); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(61,90,254,.35)'
  roundRect(ctx, 76, 76, W - 152, H - 152, 26); ctx.stroke(); ctx.setLineDash([])
  // soft blobs
  ctx.fillStyle = 'rgba(61,90,254,.06)'; ctx.beginPath(); ctx.arc(W - 220, 220, 170, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = 'rgba(255,64,129,.06)'; ctx.beginPath(); ctx.arc(230, H - 210, 150, 0, Math.PI * 2); ctx.fill()

  die(ctx, W / 2, 170, 96)
  ctx.textAlign = 'center'
  ctx.fillStyle = '#646a8a'
  ctx.font = `800 26px ${body}`
  ctx.fillText((en ? 'CERTIFICATE · YOUR MOVE' : 'СЕРТИФИКАТ · ХОД НА ИГРАТА').split('').join(String.fromCharCode(8202)), W / 2, 268)

  ctx.fillStyle = '#1a1f3d'
  let size = 92
  ctx.font = `800 ${size}px ${display}`
  while (ctx.measureText(d.name).width > W - 360 && size > 40) { size -= 4; ctx.font = `800 ${size}px ${display}` }
  ctx.fillText(d.name, W / 2, 390)

  ctx.fillStyle = '#3f4566'
  ctx.font = `500 34px ${body}`
  ctx.fillText(en ? 'has completed the interactive course “Game Theory”' : 'завърши интерактивния курс „Теория на игрите“', W / 2, 460)
  ctx.font = `600 30px ${body}`
  ctx.fillStyle = '#3d5afe'
  ctx.fillText(en ? `Game: “${d.game}”` : `Игра: „${d.game}“`, W / 2, 516)

  // stat tiles
  const tiles = [
    [`${d.score}`, en ? 'final score' : 'общ резултат'],
    [`${d.quizPct}%`, en ? 'quizzes' : 'тестове'],
    [`${d.tasks}/7`, en ? 'problems' : 'задачи'],
    [`${d.endings}/3`, en ? 'endings' : 'финала'],
    [`${d.achievements}`, en ? 'achievements' : 'постижения']
  ]
  const tw = 220, gap = 26, x0 = (W - (tiles.length * tw + (tiles.length - 1) * gap)) / 2
  tiles.forEach(([v, l], i) => {
    const x = x0 + i * (tw + gap), y = 590
    ctx.fillStyle = i === 0 ? 'rgba(255,179,0,.16)' : '#f0f2fa'
    roundRect(ctx, x, y, tw, 150, 22); ctx.fill()
    ctx.fillStyle = '#1a1f3d'; ctx.font = `800 52px ${display}`; ctx.fillText(v, x + tw / 2, y + 78)
    ctx.fillStyle = '#646a8a'; ctx.font = `600 24px ${body}`; ctx.fillText(l, x + tw / 2, y + 118)
  })

  // footer
  const date = new Date().toLocaleDateString(en ? 'en-GB' : 'bg-BG', { day: 'numeric', month: 'long', year: 'numeric' })
  ctx.fillStyle = '#646a8a'; ctx.font = `500 24px ${body}`
  ctx.textAlign = 'left'; ctx.fillText(date, 130, H - 130)
  ctx.textAlign = 'right'; ctx.fillText(en ? 'Prof. Neshev · Department of Game Theory' : 'проф. Нешев · катедра „Теория на игрите“', W - 130, H - 130)
  ctx.strokeStyle = '#c9cfee'; ctx.lineWidth = 2
  ctx.beginPath(); ctx.moveTo(W - 560, H - 168); ctx.lineTo(W - 130, H - 168); ctx.stroke()
  ctx.font = `italic 600 40px ${body}`; ctx.fillStyle = '#3d5afe'; ctx.fillText('Nash happens', W - 160, H - 180)

  return c
}

export async function downloadCertificate (d) {
  const c = await makeCertificate(d)
  const blob = await new Promise(r => c.toBlob(r, 'image/png'))
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = (d.lang === 'en' ? 'your-move-certificate' : 'hod-na-igrata-sertifikat') + '.png'
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 4000)
}
