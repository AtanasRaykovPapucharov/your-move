// Concept visualisations: matrices, equilibria, mixed strategies, trees, repeated games, balance, auctions
import * as THREE from 'three'
import { mat, glowMat, mesh, pawn, ground, label, arrow, shade, particles } from '../kit'

const V = (x, y, z) => new THREE.Vector3(x, y, z)

/** Build a 3D payoff matrix: each cell has two bars (P1 / P2). Returns {group, set(cells, hl)} */
function payoffBars (theme, rows, cols, { cell = 2.2 } = {}) {
  const group = new THREE.Group()
  const tiles = [], bars = [], labels = []
  const ox = -((cols - 1) * cell) / 2, oz = -((rows - 1) * cell) / 2
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = ox + c * cell, z = oz + r * cell
      const tile = mesh(new THREE.BoxGeometry(cell * 0.92, 0.12, cell * 0.92), mat(theme.wall), x, 0.06, z)
      const ring = mesh(new THREE.TorusGeometry(cell * 0.5, 0.05, 6, 40), glowMat(theme.accent, 1.2), x, 0.14, z)
      ring.rotation.x = Math.PI / 2; ring.visible = false
      const b1 = mesh(new THREE.BoxGeometry(0.55, 1, 0.55), mat(theme.p1, { emissive: theme.p1, emissiveIntensity: 0.15 }), x - 0.38, 0.5, z)
      const b2 = mesh(new THREE.BoxGeometry(0.55, 1, 0.55), mat(theme.p2, { emissive: theme.p2, emissiveIntensity: 0.15 }), x + 0.38, 0.5, z)
      group.add(tile, ring, b1, b2)
      tiles.push({ tile, ring, r, c }); bars.push([b1, b2])
    }
  }
  const state = { hl: [] }
  function set (cells, hl = []) {
    let min = 0, max = 1
    cells.flat().flat().forEach(v => { const n = Number(v); if (isFinite(n)) { min = Math.min(min, n); max = Math.max(max, n) } })
    const span = Math.max(1, max - min)
    labels.forEach(l => { group.remove(l); l.material.map.dispose(); l.material.dispose() })
    labels.length = 0
    tiles.forEach(({ tile, ring, r, c }, i) => {
      const pair = cells[r]?.[c] || [0, 0]
      ;[0, 1].forEach(k => {
        const v = Number(pair[k]) || 0
        const h = 0.15 + ((v - min) / span) * 3
        const b = bars[i][k]
        b.userData.target = h
        const l = label(String(pair[k]), theme, { size: 46, color: k ? '#ff4f8b' : '#5c7cff' })
        l.position.set(b.position.x, h + 0.55, b.position.z)
        l.userData.bar = b
        group.add(l); labels.push(l)
      })
      const isEq = hl.some(([a, b]) => a === r && b === c)
      ring.visible = isEq
      tile.material.color.setHex(isEq ? shade(theme.accent, theme.dark ? -0.25 : 0.2) : theme.wall)
    })
    state.hl = hl
  }
  function update (t) {
    bars.flat().forEach(b => {
      const tg = b.userData.target ?? 1
      b.scale.y += (tg - b.scale.y) * 0.12
      b.position.y = 0.12 + b.scale.y / 2
    })
    labels.forEach(l => { l.position.y = l.userData.bar.position.y + l.userData.bar.scale.y / 2 + 0.45 })
    tiles.forEach(({ ring }, i) => { if (ring.visible) ring.scale.setScalar(1 + Math.sin(t * 4 + i) * 0.06) })
  }
  return { group, set, update }
}

const PD = { cells: [[[-1, -1], [-10, 0]], [[0, -10], [-5, -5]]], hl: [[1, 1]] }

export const concepts = {
  hero ({ root, theme }) {
    const g = new THREE.Group(); root.add(g)
    const colors = [theme.p1, theme.p2, theme.teal, theme.accent]
    const C0 = V(0, 2.4, 0)
    // glowing orb whose hue drifts around the colour wheel
    const orbMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })
    const orb = mesh(new THREE.IcosahedronGeometry(1.05, 4), orbMat); orb.position.copy(C0); g.add(orb)
    const halos = [1.5, 2.1, 2.9].map((r, i) => {
      const h = mesh(new THREE.SphereGeometry(r, 32, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, transparent: true, opacity: [0.28, 0.14, 0.06][i], depthWrite: false }))
      h.position.copy(C0); g.add(h); return h
    })
    const light = new THREE.PointLight(0xffffff, 30, 16, 1.6); light.position.copy(C0); g.add(light)
    // orbiting shapes on tilted rings around the orb
    const shapes = []
    const geos = [new THREE.IcosahedronGeometry(0.5, 0), new THREE.OctahedronGeometry(0.5), new THREE.TetrahedronGeometry(0.6), new THREE.DodecahedronGeometry(0.45), new THREE.TorusGeometry(0.4, 0.15, 8, 20), new THREE.BoxGeometry(0.6, 0.6, 0.6)]
    for (let i = 0; i < 16; i++) {
      const s = mesh(geos[i % geos.length], mat(colors[i % 4], { emissive: colors[i % 4], emissiveIntensity: 0.25 }))
      s.userData = { r: 2.4 + (i % 4) * 0.75, a: (i / 16) * Math.PI * 2, tilt: ((i % 5) - 2) * 0.28, sp: (0.35 + (i % 3) * 0.12) * (i % 2 ? 1 : 0.8), bob: i * 1.7, dh: ((i * 0.618) % 1 - 0.5) * 0.34, l: 0.42 + (i % 4) * 0.07 }
      shapes.push(s); g.add(s)
    }
    const ring = mesh(new THREE.TorusGeometry(3.2, 0.015, 6, 120), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 }))
    ring.position.copy(C0); ring.rotation.x = Math.PI / 2.3; g.add(ring)
    const dust = particles(180, { area: 16, height: 8, colors, size: 0.07, speed: 0.15, rise: true })
    g.add(dust.points)
    const col = new THREE.Color()
    return {
      cameraPos: V(0, 3.2, 11), lookAt: V(0, 2.4, 0), spin: 0,
      onResize (aspect) { g.position.x = aspect > 1.3 ? Math.min(3, (aspect - 1) * 2.2) : 0 },
      update (t, dt) {
        const hue = (t * 0.06) % 1
        col.setHSL(hue, 0.95, theme.dark ? 0.6 : 0.55)
        orbMat.color.copy(col)
        halos.forEach(h => h.material.color.copy(col))
        light.color.copy(col)
        ring.material.color.copy(col)
        const pulse = 1 + Math.sin(t * 2.2) * 0.05
        orb.scale.setScalar(pulse); halos.forEach((h, i) => h.scale.setScalar(1 + Math.sin(t * 1.6 + i) * 0.08))
        orb.rotation.y += dt * 0.4
        shapes.forEach(s => {
          const u = s.userData; u.a += u.sp * dt
          const x = Math.cos(u.a) * u.r, z = Math.sin(u.a) * u.r
          s.position.set(C0.x + x, C0.y + z * Math.sin(u.tilt) + Math.sin(t + u.bob) * 0.2, C0.z + z * Math.cos(u.tilt))
          s.rotation.x += dt; s.rotation.y += dt * 0.7
          // harmonise with the orb: same hue family, each shape slightly offset
          s.material.color.setHSL((hue + u.dh + 1) % 1, 0.8, u.l)
          s.material.emissive.setHSL((hue + u.dh + 1) % 1, 0.9, 0.3)
          s.material.emissiveIntensity = 0.35 + 0.25 * Math.max(0, 1 - Math.abs(Math.sin(u.a)) )
        })
        ring.rotation.z = t * 0.1
        dust.update(dt, t)
      }
    }
  },

  matrix ({ root, theme, data }) {
    root.add(ground(theme, 16))
    const d = data && data.cells ? data : PD
    const rows = d.cells.length, cols = d.cells[0].length
    const pb = payoffBars(theme, rows, cols)
    pb.set(d.cells, d.hl || [])
    root.add(pb.group)
    const l1 = label('P1', theme, { size: 50, color: '#5c7cff' }); l1.position.set(-(cols * 2.2) / 2 - 1, 0.6, 0); root.add(l1)
    const l2 = label('P2', theme, { size: 50, color: '#ff4f8b' }); l2.position.set(0, 0.6, -(rows * 2.2) / 2 - 1); root.add(l2)
    return {
      cameraPos: V(0, 6.5, 9.5), lookAt: V(0, 1, 0), spin: 0.08,
      update: t => pb.update(t),
      setData (nd) { if (nd?.cells && nd.cells.length === rows && nd.cells[0].length === cols) pb.set(nd.cells, nd.hl || []) }
    }
  },

  types ({ root, theme }) {
    root.add(ground(theme, 16))
    const items = []
    // chess pawn (sequential, perfect info)
    const chess = new THREE.Group()
    chess.add(mesh(new THREE.CylinderGeometry(0.6, 0.75, 0.3, 16), mat(theme.fg)), mesh(new THREE.CylinderGeometry(0.25, 0.45, 1.1, 16), mat(theme.fg), 0, 0.7, 0), mesh(new THREE.SphereGeometry(0.38, 16, 12), mat(theme.fg), 0, 1.45, 0))
    // card (imperfect info)
    const card = mesh(new THREE.BoxGeometry(1.2, 1.7, 0.05), mat(0xffffff), 0, 1, 0)
    card.add(mesh(new THREE.OctahedronGeometry(0.35), mat(0xd32f2f), 0, 0, 0.05))
    // die (chance)
    const die = mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), mat(theme.accent), 0, 0.8, 0)
    // coin (zero-sum)
    const coin = mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.12, 24), new THREE.MeshStandardMaterial({ color: 0xffc107, metalness: 0.8, roughness: 0.3 }), 0, 1.2, 0)
    coin.rotation.x = Math.PI / 2
    ;[[chess, -3.6, 'Шах · Chess'], [card, -1.2, 'Покер · Poker'], [die, 1.2, 'Шанс · Chance'], [coin, 3.6, '0-сума · Zero-sum']].forEach(([o, x, n]) => {
      o.position.x = x; root.add(o); items.push(o)
      const l = label(n, theme, { size: 34 }); l.position.set(x, 2.8, 0); root.add(l)
    })
    return {
      cameraPos: V(0, 3.6, 10), lookAt: V(0, 1.2, 0), spin: 0.03,
      update (t) {
        items.forEach((o, i) => { o.rotation.y = t * (0.6 + i * 0.15); o.position.y = (i === 2 ? 0 : 0) + Math.sin(t * 1.5 + i) * 0.15 })
        die.rotation.x = t * 0.9
      }
    }
  },

  nash ({ root, theme, data }) {
    root.add(ground(theme, 18))
    const d = data && data.cells ? data : { cells: [[[2, 2], [0, 0], [0, 0]], [[0, 0], [2, 2], [0, 0]], [[0, 0], [0, 0], [3, 3]]], hl: [[0, 0], [1, 1], [2, 2]] }
    const rows = d.cells.length, cols = d.cells[0].length
    const pb = payoffBars(theme, rows, cols, { cell: 2 })
    pb.set(d.cells, d.hl)
    root.add(pb.group)
    const orbs = []
    for (let i = 0; i < 3; i++) {
      const o = mesh(new THREE.IcosahedronGeometry(0.22, 1), glowMat([theme.p1, theme.teal, theme.p2][i], 1))
      orbs.push(o); root.add(o)
    }
    return {
      cameraPos: V(0, 7.5, 9.5), lookAt: V(0, 0.8, 0), spin: 0.06,
      update (t) {
        pb.update(t)
        const hl = d.hl.length ? d.hl : [[0, 0]]
        orbs.forEach((o, i) => {
          const k = Math.floor((t * 0.4 + i * 0.33) % hl.length)
          const [r, c] = hl[(k + i) % hl.length]
          const x = -((cols - 1) * 2) / 2 + c * 2, z = -((rows - 1) * 2) / 2 + r * 2
          o.position.lerp(V(x + Math.cos(t * 3 + i * 2) * 0.9, 4 + Math.sin(t * 2 + i), z + Math.sin(t * 3 + i * 2) * 0.9), 0.05)
        })
      },
      setData (nd) { if (nd?.cells && nd.cells.length === rows && nd.cells[0].length === cols) { d.hl = nd.hl || []; pb.set(nd.cells, d.hl) } }
    }
  },

  rps ({ root, theme }) {
    root.add(ground(theme, 16))
    const rock = mesh(new THREE.DodecahedronGeometry(0.8, 0), mat(0x8d8d8d))
    const paper = new THREE.Group(); paper.add(mesh(new THREE.BoxGeometry(1.3, 1.7, 0.05), mat(0xfafafa)))
    for (let i = 0; i < 5; i++) paper.add(mesh(new THREE.BoxGeometry(0.9, 0.04, 0.06), mat(0x90caf9), 0, 0.5 - i * 0.25, 0.03))
    const sc = new THREE.Group()
    ;[0.45, -0.45].forEach(a => { const bl = mesh(new THREE.BoxGeometry(0.16, 1.8, 0.06), mat(0xb0bec5, { metalness: 0.8, roughness: 0.2 })); bl.rotation.z = a; sc.add(bl) })
    ;[-0.35, 0.35].forEach(x => { const r = mesh(new THREE.TorusGeometry(0.22, 0.07, 8, 16), mat(theme.p2), x, -1, 0); sc.add(r) })
    const objs = [rock, paper, sc]
    const R = 3
    objs.forEach(o => root.add(o))
    const arrows = []
    for (let i = 0; i < 3; i++) {
      const a1 = (i / 3) * Math.PI * 2 + 0.35, a2 = ((i + 1) / 3) * Math.PI * 2 - 0.35
      const ar = arrow(V(Math.cos(a1) * R, 1.6, Math.sin(a1) * R), V(Math.cos(a2) * R, 1.6, Math.sin(a2) * R), theme.accent, 0.06)
      arrows.push(ar); root.add(ar)
    }
    const labs = ['1/3', '1/3', '1/3'].map((s, i) => { const l = label(s, theme, { size: 48 }); root.add(l); return l })
    const ring = mesh(new THREE.TorusGeometry(R, 0.04, 6, 64), glowMat(theme.violet, 0.6), 0, 0.05, 0); ring.rotation.x = Math.PI / 2; root.add(ring)
    return {
      cameraPos: V(0, 5.5, 9.5), lookAt: V(0, 1.4, 0), spin: 0.0,
      update (t) {
        objs.forEach((o, i) => {
          const a = (i / 3) * Math.PI * 2 + t * 0.35
          o.position.set(Math.cos(a) * R, 1.6 + Math.sin(t * 2 + i) * 0.25, Math.sin(a) * R)
          o.rotation.y = t * (1 + i * 0.3)
          labs[i].position.set(o.position.x, 3.1, o.position.z)
        })
        arrows.forEach((ar, i) => ar.scale.setScalar(1 + Math.sin(t * 3 + i * 2) * 0.05))
      }
    }
  },

  penalty ({ root, theme }) {
    root.add(ground(theme, 26))
    const pitch = mesh(new THREE.PlaneGeometry(14, 10), mat(theme.dark ? 0x1b5e20 : 0x66bb6a), 0, 0.02, 0); pitch.rotation.x = -Math.PI / 2; root.add(pitch)
    const white = mat(0xffffff)
    const goal = new THREE.Group()
    goal.add(mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.4, 8), white, -3.6, 1.2, 0), mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.4, 8), white, 3.6, 1.2, 0))
    const bar = mesh(new THREE.CylinderGeometry(0.08, 0.08, 7.3, 8), white, 0, 2.4, 0); bar.rotation.z = Math.PI / 2; goal.add(bar)
    const net = mesh(new THREE.PlaneGeometry(7.2, 2.4, 18, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.35 }), 0, 1.2, -1); goal.add(net)
    goal.position.z = -3; root.add(goal)
    const keeper = pawn(theme.accent); keeper.position.set(0, 0, -2.8); root.add(keeper)
    const kicker = pawn(theme.p1); kicker.position.set(0.4, 0, 3.6); kicker.rotation.y = Math.PI; root.add(kicker)
    const ball = mesh(new THREE.IcosahedronGeometry(0.2, 1), mat(0xffffff), 0, 0.2, 2.8); root.add(ball)
    const lL = label('L', theme, { size: 50 }); lL.position.set(-2.4, 3.2, -3); root.add(lL)
    const lR = label('R', theme, { size: 50 }); lR.position.set(2.4, 3.2, -3); root.add(lR)
    let phase = 0, kick = 1, dive = 1
    return {
      cameraPos: V(0, 3.4, 10), lookAt: V(0, 1, -1), spin: 0.0,
      update (t, dt) {
        phase += dt / 2.2
        if (phase >= 1) { phase = 0; kick = Math.random() < 0.5 ? -1 : 1; dive = Math.random() < 0.42 ? -1 : 1 }
        const p = Math.min(1, phase * 1.6)
        ball.position.set(kick * 2.6 * p, 0.2 + Math.sin(p * Math.PI) * 1.2 + p * 0.6, 2.8 - p * 5.6)
        const d = Math.min(1, Math.max(0, (phase - 0.2) * 2.5))
        keeper.position.x = dive * 2 * d
        keeper.rotation.z = -dive * d * 1.2
        keeper.position.y = Math.sin(d * Math.PI) * 0.5
      }
    }
  },

  tree ({ root, theme, data }) {
    root.add(ground(theme, 18))
    const nodes = [V(0, 5, 0), V(-2.6, 3, 0), V(2.6, 3, 0), V(-3.8, 0.9, 0), V(-1.4, 0.9, 0), V(1.4, 0.9, 0), V(3.8, 0.9, 0)]
    const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]
    const best = new Set(['0-1', '1-3', '2-5'])
    const edgeMeshes = edges.map(([a, b]) => {
      const A = nodes[a], B = nodes[b]
      const len = A.distanceTo(B)
      const m = mesh(new THREE.CylinderGeometry(0.07, 0.07, len, 8), mat(theme.groundLine, { emissive: 0x000000 }))
      m.position.copy(A).add(B).multiplyScalar(0.5)
      m.quaternion.setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize())
      m.userData.key = `${a}-${b}`
      root.add(m); return m
    })
    const spheres = nodes.map((p, i) => {
      const c = i === 0 ? theme.p1 : i < 3 ? theme.p2 : theme.accent
      const s = mesh(i < 3 ? new THREE.IcosahedronGeometry(0.4, 1) : new THREE.BoxGeometry(0.6, 0.6, 0.6), mat(c, { emissive: c, emissiveIntensity: 0.2 }))
      s.position.copy(p); root.add(s); return s
    })
    const pays = data?.leaves || ['700,100', '0,0', '400,400', '0,0']
    pays.forEach((t, i) => { const l = label(`(${t})`, theme, { size: 40 }); l.position.copy(nodes[3 + i]).add(V(0, -0.8, 0)); root.add(l) })
    const ball = mesh(new THREE.SphereGeometry(0.18, 12, 8), glowMat(theme.glow, 1.4)); root.add(ball)
    const path = [nodes[3], nodes[1], nodes[0]] // backward induction: chosen leaf → P2 node → root
    return {
      cameraPos: V(0, 3.5, 11), lookAt: V(0, 2.8, 0), spin: 0.03,
      update (t) {
        const k = (t * 0.35) % 1
        const seg = k < 0.5 ? 0 : 1, f = (k % 0.5) * 2
        ball.position.lerpVectors(path[seg], path[seg + 1], f)
        edgeMeshes.forEach(e => {
          const on = best.has(e.userData.key) && (e.userData.key === '0-1' ? k > 0.5 : true)
          e.material.color.setHex(on ? theme.accent : theme.groundLine)
          e.material.emissive.setHex(on ? theme.accent : 0x000000)
          e.material.emissiveIntensity = on ? 0.5 : 0
        })
        spheres.forEach((s, i) => { s.rotation.y = t * (i % 2 ? 1 : -1) })
      }
    }
  },

  repeated ({ root, theme }) {
    root.add(ground(theme, 18))
    const N = 40
    const a = [], b = []
    const green = 0x43a047, red = 0xe53935
    for (let i = 0; i < N; i++) {
      const ang = i * 0.42, y = i * 0.13
      const m1 = mesh(new THREE.BoxGeometry(0.45, 0.45, 0.45), mat(green, { emissive: green, emissiveIntensity: 0.2 }), Math.cos(ang) * 2.2, y + 0.3, Math.sin(ang) * 2.2)
      const m2 = mesh(new THREE.BoxGeometry(0.45, 0.45, 0.45), mat(green, { emissive: green, emissiveIntensity: 0.2 }), Math.cos(ang) * 3.2, y + 0.3, Math.sin(ang) * 3.2)
      a.push(m1); b.push(m2); root.add(m1, m2)
    }
    const p1 = pawn(theme.p1); p1.position.set(-0.6, 0, 0); root.add(p1)
    const p2 = pawn(theme.teal); p2.position.set(0.6, 0, 0); root.add(p2)
    const lbl = label('Око за око · Tit for Tat', theme, { size: 38 }); lbl.position.set(0, 6.4, 0); root.add(lbl)
    // simulate TFT vs a noisy cooperator
    let last = -1
    const seqA = [], seqB = []
    const regen = () => {
      seqA.length = 0; seqB.length = 0
      let pa = 1, pb = 1
      for (let i = 0; i < N; i++) {
        let mb = Math.random() < 0.12 ? 0 : 1
        if (i > 0 && seqA[i - 1] === 0 && Math.random() < 0.5) mb = 0
        const ma = i === 0 ? 1 : pb
        seqA.push(ma); seqB.push(mb); pa = ma; pb = mb
      }
    }
    regen()
    return {
      cameraPos: V(0, 5, 10.5), lookAt: V(0, 2.6, 0), spin: 0.12,
      update (t) {
        const k = Math.floor((t * 4) % (N + 12))
        if (k < last) regen()
        last = k
        for (let i = 0; i < N; i++) {
          const show = i <= k
          a[i].visible = b[i].visible = show
          const ca = seqA[i] ? green : red, cb = seqB[i] ? green : red
          a[i].material.color.setHex(ca); a[i].material.emissive.setHex(ca)
          b[i].material.color.setHex(cb); b[i].material.emissive.setHex(cb)
          a[i].rotation.y = b[i].rotation.y = t + i * 0.2
        }
      }
    }
  },

  balance ({ root, theme, data }) {
    root.add(ground(theme, 18))
    const R = 3
    const units = []
    const knight = new THREE.Group(); knight.add(mesh(new THREE.ConeGeometry(0.6, 1.4, 4), mat(theme.p1), 0, 0.7, 0), mesh(new THREE.BoxGeometry(0.15, 1.2, 0.15), mat(0xb0bec5, { metalness: 0.8 }), 0.55, 1, 0))
    const mage = new THREE.Group(); mage.add(mesh(new THREE.ConeGeometry(0.55, 1.6, 10), mat(theme.violet), 0, 0.8, 0), mesh(new THREE.OctahedronGeometry(0.22), glowMat(0x80deea, 1.2), 0.6, 1.5, 0))
    const archer = new THREE.Group(); archer.add(mesh(new THREE.CylinderGeometry(0.35, 0.5, 1.2, 8), mat(theme.teal), 0, 0.6, 0))
    const bow = mesh(new THREE.TorusGeometry(0.55, 0.05, 6, 20, Math.PI), mat(0x8d6e63), 0.5, 0.9, 0); bow.rotation.z = -Math.PI / 2; archer.add(bow)
    const names = ['Рицар · Knight', 'Магьосник · Mage', 'Стрелец · Archer']
    ;[knight, mage, archer].forEach((u, i) => {
      const a = (i / 3) * Math.PI * 2 - Math.PI / 2
      const ped = mesh(new THREE.CylinderGeometry(0.9, 1, 0.3, 16), mat(theme.wall), Math.cos(a) * R, 0.15, Math.sin(a) * R)
      u.position.set(Math.cos(a) * R, 0.3, Math.sin(a) * R)
      const bar = mesh(new THREE.CylinderGeometry(0.2, 0.2, 1, 12), glowMat([theme.p1, theme.violet, theme.teal][i], 0.6), Math.cos(a) * (R + 1.5), 0.5, Math.sin(a) * (R + 1.5))
      const l = label(names[i], theme, { size: 32 }); l.position.set(Math.cos(a) * R, 3.4, Math.sin(a) * R)
      const pl = label('33%', theme, { size: 44 }); pl.position.set(Math.cos(a) * (R + 1.5), 2.2, Math.sin(a) * (R + 1.5))
      root.add(ped, u, bar, l, pl)
      units.push({ u, bar, pl, p: 1 / 3, a })
    })
    // cycle arrows: Knight → Archer → Mage → Knight  (knight beats archer, archer beats mage, mage beats knight)
    const order = [[0, 2], [2, 1], [1, 0]]
    order.forEach(([f, to]) => {
      const A = units[f].a, B = units[to].a
      root.add(arrow(V(Math.cos(A) * R * 0.75, 1.2, Math.sin(A) * R * 0.75).lerp(V(Math.cos(B) * R * 0.75, 1.2, Math.sin(B) * R * 0.75), 0.18), V(Math.cos(A) * R * 0.75, 1.2, Math.sin(A) * R * 0.75).lerp(V(Math.cos(B) * R * 0.75, 1.2, Math.sin(B) * R * 0.75), 0.82), theme.accent, 0.05))
    })
    const apply = d => {
      const a = Math.max(0.1, d?.a ?? 1), b = Math.max(0.1, d?.b ?? 1), c = Math.max(0.1, d?.c ?? 1)
      const s = a + b + c
      // knight = rock (wins a vs archer), mage = paper (wins b vs knight), archer = scissors (wins c vs mage)
      const probs = [c / s, a / s, b / s]
      units.forEach((x, i) => {
        x.p = probs[i]
        const old = x.pl
        const nl = label(`${Math.round(probs[i] * 100)}%`, theme, { size: 44 })
        nl.position.copy(old.position); root.add(nl); root.remove(old); old.material.map.dispose(); old.material.dispose(); x.pl = nl
      })
    }
    apply(data)
    return {
      cameraPos: V(0, 6, 10), lookAt: V(0, 1.2, 0), spin: 0.07,
      update (t) {
        units.forEach((x, i) => {
          const h = 0.2 + x.p * 6
          x.bar.scale.y += (h - x.bar.scale.y) * 0.1
          x.bar.position.y = x.bar.scale.y / 2
          x.pl.position.y = x.bar.scale.y + 0.6
          const s = 0.7 + x.p * 1.2
          x.u.scale.setScalar(x.u.scale.x + (s - x.u.scale.x) * 0.1)
          x.u.rotation.y = t * 0.8 + i
          x.u.position.y = 0.3 + Math.abs(Math.sin(t * 2 + i)) * 0.15
        })
      },
      setData: apply
    }
  },

  ev ({ root, theme }) {
    root.add(ground(theme, 18))
    // expected value: outcome value × probability, stacked into one average bar
    const outs = [{ v: 0, p: 0.5, c: theme.groundLine, t: '0 × 0.5' }, { v: 20, p: 0.4, c: theme.p1, t: '20k × 0.4' }, { v: 150, p: 0.1, c: theme.p2, t: '150k × 0.1' }]
    const k = 0.035
    const bars = []
    outs.forEach((o, i) => {
      const x = -4.2 + i * 2.6
      const full = mesh(new THREE.BoxGeometry(1, Math.max(0.08, o.v * k), 1), mat(o.c, { transparent: true, opacity: 0.25 }), x, Math.max(0.04, o.v * k / 2), 0)
      const part = mesh(new THREE.BoxGeometry(1.02, 1, 1.02), mat(o.c, { emissive: o.c, emissiveIntensity: 0.25 }), x, 0, 0)
      part.userData.h = Math.max(0.06, o.v * o.p * k)
      const l = label(o.t, theme, { size: 36 }); l.position.set(x, o.v * k + 0.7, 0)
      const ring = mesh(new THREE.TorusGeometry(0.75, 0.05, 6, 40, Math.PI * 2 * o.p), glowMat(theme.accent, 0.8), x, 0.12, 1.3)
      ring.rotation.x = -Math.PI / 2
      root.add(full, part, l, ring); bars.push(part)
    })
    const evh = (0 * 0.5 + 20 * 0.4 + 150 * 0.1) * k
    const ev = mesh(new THREE.BoxGeometry(1.2, 1, 1.2), glowMat(theme.accent, 0.6), 4.2, 0, 0)
    const el = label('E = 23k', theme, { size: 44, color: theme.dark ? '#ffc23d' : '#b26a00' }); el.position.set(4.2, evh + 0.7, 0)
    root.add(ev, el)
    return {
      cameraPos: V(0, 4.2, 11), lookAt: V(0, 2, 0), spin: 0.05,
      update (t) {
        const f = Math.min(1, (t % 6) / 2)
        bars.forEach(b => { b.scale.y = Math.max(0.01, b.userData.h * f); b.position.y = b.scale.y / 2 })
        const g = Math.min(1, Math.max(0, ((t % 6) - 2) / 1.5))
        ev.scale.y = Math.max(0.01, evh * g); ev.position.y = ev.scale.y / 2
        el.visible = g > 0.95
      }
    }
  },

  auction ({ root, theme }) {
    root.add(ground(theme, 18))
    root.add(mesh(new THREE.BoxGeometry(1.4, 1.4, 1), mat(0x6d4c41), 0, 0.7, -2))
    const gavel = new THREE.Group()
    gavel.add(mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.8, 12), mat(0x8d6e63)).rotateZ(Math.PI / 2))
    gavel.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.3, 8), mat(0xa1887f), 0, -0.65, 0))
    gavel.position.set(0, 2.6, -2); root.add(gavel)
    const bidders = [], bars = []
    for (let i = 0; i < 5; i++) {
      const x = -4 + i * 2
      const p = pawn([theme.p1, theme.p2, theme.teal, theme.accent, theme.violet][i], 0.85); p.position.set(x, 0, 2.5); p.rotation.y = Math.PI; root.add(p); bidders.push(p)
      const b = mesh(new THREE.BoxGeometry(0.6, 1, 0.6), mat([theme.p1, theme.p2, theme.teal, theme.accent, theme.violet][i], { emissive: 0x000000 }), x, 0.5, 0.8); root.add(b); bars.push(b)
    }
    const crown = mesh(new THREE.OctahedronGeometry(0.3), glowMat(theme.glow, 1.4)); root.add(crown)
    let vals = bars.map(() => Math.random()), phase = 0
    return {
      cameraPos: V(0, 4.8, 10), lookAt: V(0, 1.3, 0), spin: 0.03,
      update (t, dt) {
        phase += dt / 3
        if (phase > 1) { phase = 0; vals = bars.map(() => Math.random()) }
        const sorted = [...vals].sort((a, b) => b - a)
        const win = vals.indexOf(sorted[0]), second = vals.indexOf(sorted[1])
        bars.forEach((b, i) => {
          const h = 0.2 + vals[i] * 3.5 * Math.min(1, phase * 3)
          b.scale.y = h; b.position.y = h / 2
          const em = i === win ? theme.accent : i === second ? theme.p2 : 0x000000
          b.material.emissive.setHex(phase > 0.45 ? em : 0x000000)
          b.material.emissiveIntensity = 0.7
        })
        crown.position.set(bars[win].position.x, bars[win].scale.y + 0.6 + Math.sin(t * 4) * 0.1, 0.8)
        crown.visible = phase > 0.45
        crown.rotation.y = t * 3
        gavel.rotation.z = phase > 0.4 && phase < 0.5 ? -Math.sin((phase - 0.4) * 10 * Math.PI) * 0.8 : 0
      }
    }
  }
}
