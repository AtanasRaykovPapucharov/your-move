// Story locations: campus, lecture hall, dorm, party, library, band stage, night city, expo, trophy
import * as THREE from 'three'
import { mat, glowMat, mesh, pawn, ground, label, stars, particles, windowsTexture, tree, shade } from '../kit'

const V = (x, y, z) => new THREE.Vector3(x, y, z)

function trio (theme, root, z = 2.5, spread = 1.2) {
  const you = pawn(theme.p1), kalo = pawn(theme.teal), viki = pawn(theme.p2)
  you.position.set(0, 0, z); kalo.position.set(-spread, 0, z - 0.3); viki.position.set(spread, 0, z - 0.3)
  kalo.rotation.y = 0.4; viki.rotation.y = -0.4
  root.add(you, kalo, viki)
  return [you, kalo, viki]
}

export const places = {
  campus ({ root, theme }) {
    root.add(ground(theme, 28))
    // Rectorate-inspired building: base, colonnade, pediment, dome
    const b = new THREE.Group()
    const wallC = theme.dark ? 0xc9b98f : 0xf1e3bf
    b.add(mesh(new THREE.BoxGeometry(9, 2.8, 3), mat(wallC), 0, 1.4, -3))
    b.add(mesh(new THREE.BoxGeometry(9.4, 0.3, 3.4), mat(shade(wallC, -0.15)), 0, 2.95, -3))
    for (let i = 0; i < 6; i++) b.add(mesh(new THREE.CylinderGeometry(0.16, 0.18, 2.6, 10), mat(0xfaf6ea), -2.5 + i, 1.3, -1.3))
    const tri = new THREE.Shape([new THREE.Vector2(-3.3, 0), new THREE.Vector2(3.3, 0), new THREE.Vector2(0, 1.1)])
    const ped = mesh(new THREE.ExtrudeGeometry(tri, { depth: 0.5, bevelEnabled: false }), mat(shade(wallC, -0.05)), 0, 3.1, -1.6)
    b.add(ped)
    b.add(mesh(new THREE.CylinderGeometry(1.1, 1.3, 0.8, 16), mat(shade(wallC, -0.1)), 0, 3.5, -3.6))
    b.add(mesh(new THREE.SphereGeometry(1.1, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(theme.dark ? 0x4e8f7a : 0x6fb59b), 0, 3.9, -3.6))
    b.add(mesh(new THREE.BoxGeometry(3, 0.25, 1.2), mat(0xd7ccc8), 0, 0.12, -0.5))
    root.add(b)
    ;[[-6, 0], [6, 0.5], [-5, 3], [5.5, 3.5], [-7.5, -2], [7.5, -2.5]].forEach(([x, z], i) => root.add(tree(x, z, 0.9 + (i % 3) * 0.15, i % 2 ? 0x43a047 : 0x2e7d32)))
    const people = trio(theme, root, 2.6)
    const leaves = particles(120, { area: 18, height: 8, colors: [0xffb300, 0xf4511e, 0xffd54f, 0x8d6e63], size: 0.14, speed: 0.5 })
    root.add(leaves.points)
    const t1 = label('ФМИ · СУ', theme, { size: 52 }); t1.position.set(0, 5.6, -3.6); root.add(t1)
    return {
      cameraPos: V(0, 4.6, 12), lookAt: V(0, 1.8, 0), spin: 0.04,
      update (t, dt) {
        leaves.update(dt, t)
        people.forEach((p, i) => { p.position.y = Math.abs(Math.sin(t * 2.4 + i)) * 0.12 })
      }
    }
  },

  lecture ({ root, theme }) {
    root.add(ground(theme, 24, false))
    for (let r = 0; r < 5; r++) {
      const row = mesh(new THREE.BoxGeometry(10 - r * 0.2, 0.4 + r * 0.4, 1.1), mat(shade(theme.wall, -0.04 * r)), 0, (0.4 + r * 0.4) / 2, 1.5 + r * 1.1)
      root.add(row)
      for (let s = 0; s < 7; s++) {
        if (Math.random() < 0.55) {
          const p = pawn([theme.p1, theme.p2, theme.teal, theme.violet, theme.warm][(s + r) % 5], 0.55)
          p.position.set(-4 + s * 1.35, 0.4 + r * 0.4, 1.5 + r * 1.1)
          p.rotation.y = Math.PI
          root.add(p)
        }
      }
    }
    // board with matrix
    const cvs = document.createElement('canvas'); cvs.width = 512; cvs.height = 256
    const ctx = cvs.getContext('2d')
    ctx.fillStyle = theme.dark ? '#1f3d33' : '#2e5e4e'; ctx.fillRect(0, 0, 512, 256)
    ctx.strokeStyle = '#e8f5e9'; ctx.lineWidth = 4
    ctx.strokeRect(150, 40, 300, 180); ctx.beginPath(); ctx.moveTo(300, 40); ctx.lineTo(300, 220); ctx.moveTo(150, 130); ctx.lineTo(450, 130); ctx.stroke()
    ctx.fillStyle = '#e8f5e9'; ctx.font = 'bold 34px Roboto, sans-serif'; ctx.textAlign = 'center'
    ;[['3, 3', 225, 95], ['1, 0', 375, 95], ['0, 1', 225, 185], ['2, 2', 375, 185]].forEach(([s, x, y]) => ctx.fillText(s, x, y))
    ctx.font = 'italic 30px serif'; ctx.fillText('Nash happens', 75, 240)
    const tex = new THREE.CanvasTexture(cvs); tex.colorSpace = THREE.SRGBColorSpace
    const board = mesh(new THREE.PlaneGeometry(7, 3.5), new THREE.MeshBasicMaterial({ map: tex }), 0, 2.6, -3)
    root.add(board)
    root.add(mesh(new THREE.BoxGeometry(1, 1.1, 0.6), mat(0x8d6e63), 2.6, 0.55, -1.8))
    const prof = pawn(theme.warm, 0.95); prof.position.set(1.4, 0, -2); root.add(prof)
    return {
      cameraPos: V(0, 6, 12.5), lookAt: V(0, 1.8, 0), spin: 0.0,
      update (t) { prof.position.x = 1.4 + Math.sin(t * 0.7) * 1.6; prof.rotation.y = Math.cos(t * 0.7) > 0 ? -0.6 : 0.6 }
    }
  },

  dorm ({ root, theme, scene }) {
    root.add(ground(theme, 30))
    const tex = windowsTexture(10, 14, '#ffd36b', theme.dark ? '#3a4170' : '#9fa8da', theme.dark ? 0.5 : 0.25)
    const block = mesh(new THREE.BoxGeometry(5, 9, 2.4), [mat(0x8c94c6), mat(0x8c94c6), mat(0x7b83b8), mat(0x7b83b8), new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: theme.dark ? 0.6 : 0.15 }), mat(0x8c94c6)], 0, 4.5, -2)
    root.add(block)
    const l8 = label('8', theme, { size: 90 }); l8.position.set(0, 9.6, -0.6); root.add(l8)
    const side = mesh(new THREE.BoxGeometry(3, 6, 2), [mat(0x7986cb), mat(0x7986cb), mat(0x7986cb), mat(0x7986cb), new THREE.MeshStandardMaterial({ map: windowsTexture(6, 9, '#ffe082', '#5c6bc0', 0.4), emissive: 0xffffff, emissiveMap: windowsTexture(6, 9, '#ffe082', '#000', 0.4), emissiveIntensity: theme.dark ? 0.5 : 0.1 }), mat(0x7986cb)], -5.5, 3, -4)
    root.add(side)
    ;[[4.8, 0], [-3.4, 2], [6, -3]].forEach(([x, z]) => root.add(tree(x, z, 1)))
    const people = trio(theme, root, 2.2)
    if (theme.dark) root.add(stars(300, 40))
    return {
      cameraPos: V(0, 4, 13), lookAt: V(0, 3, 0), spin: 0.05,
      update (t) { people.forEach((p, i) => { p.rotation.y = Math.sin(t + i) * 0.4 }) }
    }
  },

  party ({ root, theme }) {
    const g = ground(theme, 20, false); root.add(g)
    const floorTiles = []
    for (let x = -3; x <= 3; x++) for (let z = -3; z <= 3; z++) {
      const tile = mesh(new THREE.BoxGeometry(0.95, 0.06, 0.95), glowMat(0x222244, 0.4), x, 0.04, z)
      floorTiles.push(tile); root.add(tile)
    }
    const ball = mesh(new THREE.IcosahedronGeometry(0.8, 1), mat(0xdddddd, { metalness: 0.9, roughness: 0.15 }), 0, 5, 0)
    root.add(ball)
    const lights = []
    ;[0xff4081, 0x3d5afe, 0x00e5ff, 0xffea00].forEach((c, i) => {
      const sp = new THREE.SpotLight(c, 60, 20, 0.45, 0.6)
      sp.position.set(Math.cos(i * 1.57) * 5, 6, Math.sin(i * 1.57) * 5)
      root.add(sp); root.add(sp.target); lights.push(sp)
    })
    const dancers = []
    for (let i = 0; i < 9; i++) {
      const p = pawn([theme.p1, theme.p2, theme.teal, theme.violet, theme.warm, theme.accent][i % 6], 0.8)
      const a = (i / 9) * Math.PI * 2
      p.position.set(Math.cos(a) * 2.4, 0, Math.sin(a) * 2.4)
      dancers.push(p); root.add(p)
    }
    const conf = particles(160, { area: 10, height: 7, size: 0.1, speed: 0.8 })
    root.add(conf.points)
    const palette = [0xff4081, 0x3d5afe, 0x00e5ff, 0xffea00, 0x76ff03, 0xaa00ff]
    return {
      cameraPos: V(0, 5, 10), lookAt: V(0, 1.4, 0), spin: 0.1,
      update (t, dt) {
        ball.rotation.y += dt * 0.8
        lights.forEach((l, i) => l.target.position.set(Math.cos(t * 1.2 + i) * 3, 0, Math.sin(t * 1.5 + i * 2) * 3))
        dancers.forEach((p, i) => { p.position.y = Math.abs(Math.sin(t * 5 + i)) * 0.35; p.rotation.y = t * (i % 2 ? 1 : -1) })
        if (Math.floor(t * 4) !== Math.floor((t - dt) * 4)) floorTiles.forEach(f => { const c = palette[Math.floor(Math.random() * palette.length)]; f.material.color.setHex(c); f.material.emissive.setHex(c) })
        conf.update(dt, t)
      }
    }
  },

  library ({ root, theme }) {
    root.add(ground(theme, 22))
    const bookColors = [0xc62828, 0x1565c0, 0x2e7d32, 0xf9a825, 0x6a1b9a, 0x00838f, 0xef6c00, 0x4e342e]
    for (let s = 0; s < 4; s++) {
      const shelf = new THREE.Group()
      shelf.add(mesh(new THREE.BoxGeometry(3, 3.6, 0.6), mat(0x795548), 0, 1.8, 0))
      for (let r = 0; r < 4; r++) for (let k = 0; k < 11; k++) {
        const h = 0.55 + Math.random() * 0.2
        shelf.add(mesh(new THREE.BoxGeometry(0.22, h, 0.5), mat(bookColors[(k + r * 3 + s) % 8]), -1.25 + k * 0.25, 0.25 + r * 0.85 + h / 2, 0.08))
      }
      shelf.position.set(-4.8 + s * 3.2, 0, -3)
      root.add(shelf)
    }
    root.add(mesh(new THREE.BoxGeometry(4, 0.15, 1.8), mat(0xa1887f), 0, 1, 1))
    ;[[-1.2, 0.5], [1.2, 0.5], [0, 2]].forEach(([x, z]) => root.add(mesh(new THREE.BoxGeometry(0.15, 1, 0.15), mat(0x8d6e63), x, 0.5, z)))
    const laptop = mesh(new THREE.BoxGeometry(0.9, 0.04, 0.6), mat(0x90a4ae), 0, 1.1, 0.8); root.add(laptop)
    const screen = mesh(new THREE.BoxGeometry(0.9, 0.6, 0.03), glowMat(theme.p1, 0.6), 0, 1.4, 0.5); screen.rotation.x = -0.25; root.add(screen)
    const people = trio(theme, root, 2.4, 1.6)
    const books = []
    for (let i = 0; i < 6; i++) {
      const bk = mesh(new THREE.BoxGeometry(0.5, 0.1, 0.7), mat(bookColors[i]), (i - 2.5) * 1.3, 3.5 + (i % 2), 0.5)
      books.push(bk); root.add(bk)
    }
    return {
      cameraPos: V(0, 4.5, 11), lookAt: V(0, 1.6, 0), spin: 0.04,
      update (t) {
        books.forEach((b, i) => { b.position.y = 3.6 + Math.sin(t * 1.2 + i) * 0.35; b.rotation.y = t * 0.5 + i; b.rotation.z = Math.sin(t + i) * 0.3 })
        people.forEach((p, i) => { p.rotation.y = Math.PI + Math.sin(t * 0.8 + i) * 0.3 })
      }
    }
  },

  band ({ root, theme }) {
    root.add(ground(theme, 22, false))
    root.add(mesh(new THREE.BoxGeometry(9, 0.5, 4.5), mat(0x37474f), 0, 0.25, -1))
    ;[-4, 4].forEach(x => {
      const spk = mesh(new THREE.BoxGeometry(1.2, 2, 1), mat(0x212121), x, 1.5, -2.5); root.add(spk)
      root.add(mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.05, 16), mat(0x616161), x, 1.9, -1.97).rotateX(Math.PI / 2))
    })
    const mira = pawn(theme.violet); mira.position.set(0, 0.5, 0); root.add(mira)
    root.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 6), mat(0x9e9e9e), 0, 1.25, 0.6))
    root.add(mesh(new THREE.SphereGeometry(0.09, 8, 6), mat(0x424242), 0, 2.05, 0.6))
    const you = pawn(theme.p1); you.position.set(-2, 0.5, -0.5); root.add(you)
    const gtr = mesh(new THREE.BoxGeometry(0.9, 0.3, 0.08), mat(0xd84315), -2, 1.1, -0.2); gtr.rotation.z = 0.5; root.add(gtr)
    const drummer = pawn(theme.warm); drummer.position.set(2, 0.5, -2); root.add(drummer)
    root.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.4, 14), mat(0xeceff1), 2, 0.9, -1.2))
    // equalizer
    const eq = []
    for (let i = 0; i < 16; i++) {
      const bar = mesh(new THREE.BoxGeometry(0.4, 1, 0.2), glowMat(new THREE.Color().setHSL(0.75 - i / 30, 0.9, 0.55).getHex(), 0.7), -3.75 + i * 0.5, 0, -3.4)
      eq.push(bar); root.add(bar)
    }
    const beams = []
    ;[theme.p2, theme.p1, theme.accent].forEach((c, i) => {
      const cone = mesh(new THREE.ConeGeometry(1.2, 6, 20, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false }), -2 + i * 2, 3.5, -0.5)
      beams.push(cone); root.add(cone)
    })
    const crowd = []
    for (let i = 0; i < 10; i++) {
      const p = pawn([theme.p1, theme.p2, theme.teal, theme.accent][i % 4], 0.7)
      p.position.set(-4 + i * 0.9, 0, 3 + (i % 2) * 0.8); p.rotation.y = Math.PI
      crowd.push(p); root.add(p)
    }
    const notes = particles(40, { area: 8, height: 6, colors: [theme.accent, theme.p2], size: 0.18, speed: 0.6, rise: true })
    root.add(notes.points)
    return {
      cameraPos: V(0, 4.2, 10.5), lookAt: V(0, 1.4, 0), spin: 0.03,
      update (t, dt) {
        eq.forEach((b, i) => { const h = 0.3 + Math.abs(Math.sin(t * 6 + i * 0.7) * Math.cos(t * 2.3 + i)) * 2.2; b.scale.y = h; b.position.y = 0.5 + h / 2 })
        beams.forEach((c, i) => { c.rotation.z = Math.sin(t * 1.4 + i * 2) * 0.35 })
        crowd.forEach((p, i) => { p.position.y = Math.abs(Math.sin(t * 4.5 + i * 0.6)) * 0.3 })
        mira.rotation.y = Math.sin(t * 1.2) * 0.4
        you.position.y = 0.5 + Math.abs(Math.sin(t * 4.5)) * 0.08
        notes.update(dt, t)
      }
    }
  },

  night ({ root, theme, scene }) {
    root.add(ground(theme, 40, false))
    const vit = mesh(new THREE.ConeGeometry(12, 6, 7), mat(theme.dark ? 0x1e2a4a : 0x90a4c8), 0, 3, -22); root.add(vit)
    const snow = mesh(new THREE.ConeGeometry(3.6, 1.8, 7), mat(0xffffff), 0, 5.1, -22); root.add(snow)
    for (let i = 0; i < 26; i++) {
      const h = 1 + Math.random() * 4
      const b = mesh(new THREE.BoxGeometry(0.8 + Math.random(), h, 0.8 + Math.random()), new THREE.MeshStandardMaterial({ map: windowsTexture(4, Math.ceil(h * 3), '#ffd36b', theme.dark ? '#262c52' : '#7986cb', 0.35), emissive: 0xffffff, emissiveMap: windowsTexture(4, Math.ceil(h * 3), '#ffd36b', '#000', 0.35), emissiveIntensity: theme.dark ? 0.8 : 0.15 }), -12 + i, h / 2, -9 - Math.random() * 4)
      root.add(b)
    }
    // the roof
    root.add(mesh(new THREE.BoxGeometry(8, 0.4, 5), mat(0x546e7a), 0, 0.2, 1.5))
    const people = [pawn(theme.p1), pawn(theme.teal), pawn(theme.p2), pawn(theme.violet)]
    people.forEach((p, i) => { p.position.set(-1.8 + i * 1.2, 0.4, 2); p.rotation.y = Math.PI; root.add(p) })
    const moon = mesh(new THREE.SphereGeometry(1.2, 20, 14), glowMat(theme.dark ? 0xfff3c4 : 0xffe082, theme.dark ? 1 : 0.6), 8, 10, -20); root.add(moon)
    const st = stars(500, 45, 0xffffff, theme.dark ? 0.12 : 0.05); if (theme.dark) root.add(st)
    return {
      cameraPos: V(0, 3.5, 10), lookAt: V(0, 2, -4), spin: 0.02,
      update (t) { people.forEach((p, i) => { p.rotation.y = Math.PI + Math.sin(t * 0.5 + i) * 0.25 }); if (theme.dark) st.rotation.y = t * 0.01 }
    }
  },

  expo ({ root, theme }) {
    root.add(ground(theme, 34))
    const banners = [theme.p1, theme.p2, theme.teal, theme.accent, theme.violet, theme.warm]
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      const booth = new THREE.Group()
      booth.add(mesh(new THREE.BoxGeometry(3, 0.2, 2), mat(shade(theme.wall, -0.05)), 0, 0.1, 0))
      booth.add(mesh(new THREE.BoxGeometry(3, 2.4, 0.15), mat(banners[i]), 0, 1.3, -1))
      booth.add(mesh(new THREE.BoxGeometry(1.4, 0.9, 0.08), glowMat(0x90caf9, 0.8), 0, 1.4, -0.9))
      booth.add(mesh(new THREE.BoxGeometry(1.4, 0.8, 0.6), mat(0xeceff1), 0, 0.5, 0.4))
      booth.position.set(Math.cos(a) * 7, 0, Math.sin(a) * 7)
      booth.lookAt(0, 0, 0)
      root.add(booth)
    }
    const crowd = []
    for (let i = 0; i < 24; i++) {
      const p = pawn([theme.p1, theme.p2, theme.teal, theme.accent, theme.violet][i % 5], 0.65)
      p.userData = { r: 2 + Math.random() * 3.5, a: Math.random() * Math.PI * 2, s: (Math.random() - 0.5) * 0.5 }
      crowd.push(p); root.add(p)
    }
    const lamps = []
    for (let i = 0; i < 8; i++) {
      const l = mesh(new THREE.CylinderGeometry(0.3, 0.5, 0.3, 10), glowMat(theme.glow, 1), Math.cos(i) * 5, 7, Math.sin(i) * 5)
      lamps.push(l); root.add(l)
    }
    const sign = label('LEVEL · НИВО', theme, { size: 70, color: theme.dark ? '#ffc23d' : '#d81b60' }); sign.position.set(0, 6, 0); root.add(sign)
    return {
      cameraPos: V(0, 8, 14), lookAt: V(0, 1, 0), spin: 0.06,
      update (t, dt) {
        crowd.forEach((p, i) => {
          const u = p.userData; u.a += u.s * dt
          p.position.set(Math.cos(u.a) * u.r, Math.abs(Math.sin(t * 3 + i)) * 0.08, Math.sin(u.a) * u.r)
          p.rotation.y = -u.a + (u.s > 0 ? 0 : Math.PI)
        })
        sign.position.y = 6 + Math.sin(t) * 0.2
      }
    }
  },

  trophy ({ root, theme }) {
    root.add(ground(theme, 20))
    const pts = []
    const prof = [[0, 0], [0.9, 0], [0.9, 0.2], [0.35, 0.35], [0.25, 1.2], [0.3, 1.4], [0.95, 1.8], [1.2, 2.8], [1.25, 3.2], [1.1, 3.2], [0.0, 2.2]]
    prof.forEach(([x, y]) => pts.push(new THREE.Vector2(x, y)))
    const gold = new THREE.MeshStandardMaterial({ color: 0xffc107, metalness: 0.85, roughness: 0.25, emissive: 0x6b4a00, emissiveIntensity: 0.25 })
    const cup = mesh(new THREE.LatheGeometry(pts, 32), gold, 0, 0.6, 0)
    root.add(cup)
    root.add(mesh(new THREE.BoxGeometry(2.2, 0.6, 2.2), mat(0x37474f), 0, 0.3, 0))
    ;[-1, 1].forEach(s => { const h = mesh(new THREE.TorusGeometry(0.45, 0.08, 8, 20, Math.PI), gold, s * 1.25, 2.9, 0); h.rotation.z = s * Math.PI / 2; root.add(h) })
    const star = mesh(new THREE.OctahedronGeometry(0.4), glowMat(0xfff59d, 1.2), 0, 4.4, 0); root.add(star)
    const conf = particles(260, { area: 12, height: 9, size: 0.14, speed: 1.1 })
    root.add(conf.points)
    const team = trio(theme, root, 2.8, 1.5)
    return {
      cameraPos: V(0, 4, 10), lookAt: V(0, 2, 0), spin: 0.3,
      update (t, dt) {
        star.rotation.y = t * 2; star.position.y = 4.4 + Math.sin(t * 2) * 0.15
        conf.update(dt, t)
        team.forEach((p, i) => { p.position.y = Math.abs(Math.sin(t * 4 + i)) * 0.5 })
      }
    }
  }
}
