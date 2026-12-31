import * as THREE from 'three'
import { palette } from './kit'
import { concepts } from './scenes/concepts'

const SCENES = { ...concepts }
export const sceneNames = Object.keys(SCENES)

/**
 * Creates a self-contained three.js view inside `el`.
 * Returns { setData, setDark, dispose }.
 */
export function createEngine (el, { scene: name = 'matrix', dark = false, data = null, motion = true, interactive = true } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
  // phones get a lower cap: big savings in fill rate for a barely visible difference
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 600 ? 1.5 : 1.75))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.domElement.style.display = 'block'
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
  renderer.domElement.style.touchAction = 'pan-y'
  el.appendChild(renderer.domElement)

  const theme = palette(dark)
  const scene = new THREE.Scene()
  scene.fog = new THREE.Fog(theme.bg, 22, 55)
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200)
  camera.position.set(0, 5, 12)

  const hemi = new THREE.HemisphereLight(dark ? 0x8da2ff : 0xffffff, dark ? 0x1a1030 : 0xb9c2e8, dark ? 1.1 : 1.4)
  const sun = new THREE.DirectionalLight(0xffffff, dark ? 1.3 : 2.0)
  sun.position.set(6, 10, 7)
  const rim = new THREE.DirectionalLight(dark ? 0xff6fa5 : 0xffe1ec, dark ? 0.8 : 0.5)
  rim.position.set(-8, 4, -6)
  scene.add(hemi, sun, rim)

  const root = new THREE.Group()
  scene.add(root)

  const def = SCENES[name] || SCENES.matrix
  const inst = def({ THREE, scene, root, camera, theme, data }) || {}
  const look = inst.lookAt || new THREE.Vector3(0, 1, 0)
  camera.lookAt(look)

  // --- drag to rotate --------------------------------------------------
  let targetY = 0, targetX = 0, rotY = 0, rotX = 0, dragging = false, lastX = 0, lastY = 0
  const onDown = e => { dragging = true; lastX = e.clientX; lastY = e.clientY }
  const onMove = e => {
    if (!dragging) return
    targetY += (e.clientX - lastX) * 0.008
    targetX = Math.max(-0.35, Math.min(0.35, targetX + (e.clientY - lastY) * 0.004))
    lastX = e.clientX; lastY = e.clientY
  }
  const onUp = () => { dragging = false }
  if (interactive) {
    renderer.domElement.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  // --- sizing ------------------------------------------------------------
  const resize = () => {
    const w = el.clientWidth || 1, h = el.clientHeight || 1
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // pull camera back on narrow screens so the scene fits
    const fit = w / h < 1 ? 1.35 : w / h < 1.4 ? 1.12 : 1
    camera.position.copy(inst.cameraPos || new THREE.Vector3(0, 5, 12)).multiplyScalar(fit)
    camera.lookAt(look)
    camera.updateProjectionMatrix()
    inst.onResize?.(w / h)
  }
  const ro = new ResizeObserver(resize)
  ro.observe(el)
  resize()

  // --- visibility (pause when off-screen) ----------------------------------
  let visible = true
  const io = new IntersectionObserver(entries => { visible = entries[0]?.isIntersecting ?? true })
  io.observe(el)

  const clock = new THREE.Clock()
  let raf = 0, t = 0
  const tick = () => {
    raf = requestAnimationFrame(tick)
    if (!visible || document.hidden) { clock.getDelta(); return }
    const dt = Math.min(clock.getDelta(), 0.05)
    if (motion) t += dt
    if (!dragging && motion) targetY += dt * (inst.spin ?? 0.06)
    rotY += (targetY - rotY) * 0.08
    rotX += (targetX - rotX) * 0.08
    root.rotation.y = rotY
    root.rotation.x = rotX
    inst.update?.(t, motion ? dt : 0)
    renderer.render(scene, camera)
  }
  tick()

  return {
    setData (d) { inst.setData?.(d) },
    dispose () {
      cancelAnimationFrame(raf)
      ro.disconnect(); io.disconnect()
      renderer.domElement.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      scene.traverse(o => {
        o.geometry?.dispose?.()
        const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []
        ms.forEach(m => { m.map?.dispose?.(); m.dispose?.() })
      })
      renderer.dispose()
      renderer.forceContextLoss?.()
      renderer.domElement.remove()
    }
  }
}
