// Small toolkit of reusable low-poly building blocks for the scenes.
import * as THREE from 'three'

export function palette (dark) {
  return dark
    ? { dark, bg: 0x0e1122, ground: 0x171b33, groundLine: 0x2a3160, fg: 0xe8eaf6, text: '#e8eaf6', labelBg: 'rgba(20,24,48,.85)',
        p1: 0x5c7cff, p2: 0xff4f8b, accent: 0xffc23d, teal: 0x26c6b5, violet: 0x9575ff, warm: 0xff8a50, glow: 0xfff3b0, wall: 0x2b3157, sky: 0x0e1122 }
    : { dark, bg: 0xf3f4fb, ground: 0xe6e9f7, groundLine: 0xc9cfee, fg: 0x1a1f3d, text: '#1a1f3d', labelBg: 'rgba(255,255,255,.92)',
        p1: 0x3d5afe, p2: 0xf50057, accent: 0xffa000, teal: 0x00897b, violet: 0x7e57c2, warm: 0xf4511e, glow: 0xffd54f, wall: 0xdfe3f5, sky: 0xf3f4fb }
}

export const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.65, metalness: 0.05, ...o })
export const glowMat = (color, intensity = 0.9) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, flatShading: true })

export function mesh (geo, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, material)
  m.position.set(x, y, z)
  m.castShadow = false
  return m
}

/** A friendly low-poly person: capsule body + sphere head. */
export function pawn (color, scale = 1) {
  const g = new THREE.Group()
  const body = mesh(new THREE.CylinderGeometry(0.28, 0.4, 0.9, 8), mat(color), 0, 0.45, 0)
  const head = mesh(new THREE.IcosahedronGeometry(0.27, 1), mat(0xffe0c2), 0, 1.15, 0)
  const hair = mesh(new THREE.SphereGeometry(0.28, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2.2), mat(color === 0xffffff ? 0x333333 : shade(color, -0.45)), 0, 1.2, 0)
  g.add(body, head, hair)
  g.scale.setScalar(scale)
  return g
}

export function shade (hex, amt) {
  const c = new THREE.Color(hex)
  const hsl = {}
  c.getHSL(hsl)
  c.setHSL(hsl.h, hsl.s, Math.max(0, Math.min(1, hsl.l + amt)))
  return c.getHex()
}

export function ground (theme, size = 30, withGrid = true) {
  const g = new THREE.Group()
  const plane = mesh(new THREE.CircleGeometry(size / 2, 48), mat(theme.ground, { roughness: 1 }))
  plane.rotation.x = -Math.PI / 2
  g.add(plane)
  if (withGrid) {
    const grid = new THREE.GridHelper(size, size, theme.groundLine, theme.groundLine)
    grid.position.y = 0.01
    grid.material.transparent = true
    grid.material.opacity = 0.5
    g.add(grid)
  }
  return g
}

/** Text sprite drawn on a canvas. */
export function label (text, theme, { size = 64, color, bg = true, scale = 1, bold = true } = {}) {
  const cvs = document.createElement('canvas')
  const ctx = cvs.getContext('2d')
  const font = `${bold ? '700' : '500'} ${size}px "Manrope Variable", "Segoe UI", Roboto, sans-serif`
  ctx.font = font
  const w = Math.ceil(ctx.measureText(text).width) + size
  const h = Math.ceil(size * 1.6)
  cvs.width = w
  cvs.height = h
  ctx.font = font
  if (bg) {
    ctx.fillStyle = theme.labelBg
    const r = h / 2
    ctx.beginPath()
    ctx.moveTo(r, 0); ctx.lineTo(w - r, 0); ctx.arc(w - r, r, r, -Math.PI / 2, Math.PI / 2)
    ctx.lineTo(r, h); ctx.arc(r, r, r, Math.PI / 2, -Math.PI / 2); ctx.fill()
  }
  ctx.fillStyle = color || theme.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, w / 2, h / 2 + size * 0.04)
  const tex = new THREE.CanvasTexture(cvs)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }))
  const k = 0.006 * scale
  sp.scale.set(w * k, h * k, 1)
  return sp
}

export function stars (count, radius, color = 0xffffff, size = 0.08) {
  const pos = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const u = Math.random(), v = Math.random() * 0.5
    const th = u * Math.PI * 2, ph = Math.acos(1 - v)
    pos[i * 3] = radius * Math.sin(ph) * Math.cos(th)
    pos[i * 3 + 1] = radius * Math.cos(ph)
    pos[i * 3 + 2] = radius * Math.sin(ph) * Math.sin(th)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  return new THREE.Points(g, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.9, depthWrite: false }))
}

/** Falling confetti / floating particles. Returns {points, update(dt)} */
export function particles (count, { area = 10, height = 8, colors = [0xff4081, 0x3d5afe, 0xffc107, 0x00bfa5], size = 0.12, speed = 0.6, rise = false } = {}) {
  const pos = new Float32Array(count * 3)
  const col = new Float32Array(count * 3)
  const vel = new Float32Array(count)
  const c = new THREE.Color()
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * area
    pos[i * 3 + 1] = Math.random() * height
    pos[i * 3 + 2] = (Math.random() - 0.5) * area
    c.setHex(colors[i % colors.length])
    col.set([c.r, c.g, c.b], i * 3)
    vel[i] = (0.4 + Math.random()) * speed
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  const points = new THREE.Points(g, new THREE.PointsMaterial({ size, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false }))
  return {
    points,
    update (dt, t) {
      for (let i = 0; i < count; i++) {
        let y = pos[i * 3 + 1] + (rise ? 1 : -1) * vel[i] * dt
        if (y < 0) y = height
        if (y > height) y = 0
        pos[i * 3 + 1] = y
        pos[i * 3] += Math.sin(t * 1.3 + i) * 0.002
      }
      g.attributes.position.needsUpdate = true
    }
  }
}

/** Canvas texture with a grid of lit windows (for buildings). */
export function windowsTexture (cols, rows, litColor = '#ffd36b', wall = '#3a4170', litRatio = 0.45) {
  const cvs = document.createElement('canvas')
  cvs.width = cols * 16
  cvs.height = rows * 16
  const ctx = cvs.getContext('2d')
  ctx.fillStyle = wall
  ctx.fillRect(0, 0, cvs.width, cvs.height)
  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      ctx.fillStyle = Math.random() < litRatio ? litColor : 'rgba(0,0,0,.35)'
      ctx.fillRect(x * 16 + 4, y * 16 + 4, 8, 9)
    }
  }
  const t = new THREE.CanvasTexture(cvs)
  t.colorSpace = THREE.SRGBColorSpace
  t.magFilter = THREE.NearestFilter
  return t
}

/** Arrow (cylinder + cone) between two points. */
export function arrow (from, to, color, radius = 0.05) {
  const g = new THREE.Group()
  const dir = new THREE.Vector3().subVectors(to, from)
  const len = dir.length()
  const m = mat(color, { emissive: color, emissiveIntensity: 0.35 })
  const shaft = mesh(new THREE.CylinderGeometry(radius, radius, len * 0.82, 6), m)
  shaft.position.y = len * 0.41
  const head = mesh(new THREE.ConeGeometry(radius * 3, len * 0.18, 8), m)
  head.position.y = len * 0.91
  g.add(shaft, head)
  g.position.copy(from)
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize())
  return g
}

export function tree (x, z, s = 1, color = 0x43a047) {
  const g = new THREE.Group()
  g.add(mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.6, 6), mat(0x6d4c41), 0, 0.3, 0))
  g.add(mesh(new THREE.ConeGeometry(0.55, 1.2, 7), mat(color), 0, 1.1, 0))
  g.add(mesh(new THREE.ConeGeometry(0.42, 0.9, 7), mat(shade(color, 0.06)), 0, 1.6, 0))
  g.position.set(x, 0, z)
  g.scale.setScalar(s)
  return g
}
