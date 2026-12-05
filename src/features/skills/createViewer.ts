import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

export interface Viewer {
  turn: (direction: number) => void
  reset: () => void
  // Orbit only: mark the selected node and dim (and stop picking) nodes outside `active`.
  highlight: (selected: string | null, active: string[]) => void
  dispose: () => void
}

export interface Orbit {
  nodes: { id: string; icon: string }[]
  onSelect: (id: string) => void
}

// Rings sized to the Figma Skills frame (inner : middle : outer = 280 : 510 : 660), clear of the core's collar.
const RINGS = [2.4, 4.4, 5.6]
const TILE = .075   // constant on-screen height, about 40px on a 325px stage, like the Figma tiles

// A node tile after the Figma orbit icons: a rounded dark key with a lavender glyph, filled when selected.
function tile(icon: string, selected: boolean) {
  const canvas = document.createElement('canvas'), draw = canvas.getContext('2d')!
  const font = '400 72px "JetBrains Mono", monospace'
  draw.font = font
  canvas.width = Math.max(172, Math.ceil(draw.measureText(icon).width) + 128)
  canvas.height = 160
  draw.font = font
  draw.lineWidth = 4
  draw.fillStyle = selected ? '#574e86' : '#181a29'
  draw.strokeStyle = selected ? '#9d93e0' : '#3a3d54'
  draw.beginPath()
  draw.roundRect(2, 2, canvas.width - 4, 156, 40)
  draw.fill()
  draw.stroke()
  draw.fillStyle = selected ? '#f5f5fa' : '#b8adff'
  draw.textAlign = 'center'
  draw.textBaseline = 'middle'
  draw.fillText(icon, canvas.width / 2, 84)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function freeModel(root: THREE.Object3D) {
  root.traverse(node => {
    if (!(node instanceof THREE.Mesh)) return
    node.geometry.dispose()
    const materials = Array.isArray(node.material) ? node.material : [node.material]
    for (const material of materials) material.dispose()
  })
}

export async function createViewer(
  canvas: HTMLCanvasElement, url: string, signal: AbortSignal, orbit?: Orbit,
): Promise<Viewer> {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('Model request failed')
  const bytes = await response.arrayBuffer()
  signal.throwIfAborted()
  const { scene: model } = await new GLTFLoader().parseAsync(bytes, '')
  if (signal.aborted) {
    freeModel(model)
    signal.throwIfAborted()
  }

  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  } catch (error) {
    freeModel(model)
    throw error
  }

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(34, 1, .1, 40)
  // The orbit view stands farther back and lower so the flat rings fit around a smaller core.
  const origin = orbit ? new THREE.Vector3(6.17, 2.29, 8.81) : new THREE.Vector3(3.4, 2.3, 4.8)
  camera.position.copy(origin)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
  renderer.setClearColor(0, 0)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.08
  const controls = new OrbitControls(camera, canvas)
  controls.enableDamping = false
  controls.enablePan = false
  controls.enableZoom = false
  controls.minPolarAngle = .2
  controls.maxPolarAngle = Math.PI - .2
  const studio = new RoomEnvironment()
  const generator = new THREE.PMREMGenerator(renderer)
  const environment = generator.fromScene(studio, .04)
  scene.environment = environment.texture
  studio.dispose()
  generator.dispose()
  const rim = new THREE.DirectionalLight(0xc7beff, 3.2)
  rim.position.set(-3, 4, 2)
  scene.add(rim, new THREE.HemisphereLight(0xe2ddff, 0x49416f, 1.2), model)
  model.rotation.set(.13, -.25, -.11)
  const render = () => renderer.render(scene, camera)

  const rings = (orbit ? RINGS : []).map(radius => new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(Array.from({ length: 160 }, (_, i) =>
      new THREE.Vector3(radius * Math.cos(i * Math.PI / 80), 0, radius * Math.sin(i * Math.PI / 80)))),
    new THREE.LineBasicMaterial({ color: 0xbdb7e6, transparent: true, opacity: .5, toneMapped: false })))
  if (orbit) await document.fonts.load('72px "JetBrains Mono"').catch(() => [])
  // Nodes spread from back-left, round the front, to back-right (angles in degrees around the rings),
  // leaving the 80° behind the core empty so no node hides there; they alternate outer and middle rings.
  const nodes = (orbit?.nodes ?? []).map(({ id, icon }, i, all) => {
    const normal = tile(icon, false), chosen = tile(icon, true)
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: normal, transparent: true, toneMapped: false, sizeAttenuation: false }))
    const angle = (195 - i * 280 / Math.max(1, all.length - 1)) * Math.PI / 180, radius = RINGS[i % 2 ? 1 : 2]
    sprite.position.set(radius * Math.cos(angle), 0, radius * Math.sin(angle))
    sprite.scale.set(TILE * normal.image.width / 160, TILE, 1)
    return { id, sprite, normal, chosen, active: true }
  })
  if (orbit) scene.add(...rings, ...nodes.map(node => node.sprite))

  // A click (a press that barely moves, unlike an orbit drag) on an active node selects it.
  const events = new AbortController()
  const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2()
  let pressed: { x: number; y: number } | null = null
  const nodeAt = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect()
    pointer.set((event.clientX - box.left) / box.width * 2 - 1, (box.top - event.clientY) / box.height * 2 + 1)
    raycaster.setFromCamera(pointer, camera)
    const hit = raycaster.intersectObjects([model, ...nodes.filter(node => node.active).map(node => node.sprite)], true)[0]
    return nodes.find(node => node.sprite === hit?.object)?.id
  }
  if (orbit) {
    const listen = { signal: events.signal }
    canvas.addEventListener('pointerdown', event => { pressed = { x: event.clientX, y: event.clientY } }, listen)
    canvas.addEventListener('pointerup', event => {
      const id = pressed && Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) < 5 ? nodeAt(event) : undefined
      pressed = null
      if (id) orbit.onSelect(id)
    }, listen)
    canvas.addEventListener('pointermove', event => { if (!event.buttons) canvas.style.cursor = nodeAt(event) ? 'pointer' : '' }, listen)
  }
  function resize() {
    const { width, height } = canvas.getBoundingClientRect()
    if (!width || !height) return
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    if (orbit) camera.zoom = Math.min(1, camera.aspect / 2.1)   // widen narrow stages so the outer ring fits
    camera.updateProjectionMatrix()
    render()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  controls.addEventListener('change', render)
  controls.update()
  resize()
  function dispose() {
    events.abort()
    observer.disconnect()
    for (const ring of rings) { ring.geometry.dispose(); ring.material.dispose() }
    for (const node of nodes) { node.sprite.material.dispose(); node.normal.dispose(); node.chosen.dispose() }
    controls.removeEventListener('change', render)
    controls.dispose()
    freeModel(model)
    environment.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
  }
  return {
    turn(direction) {
      camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), direction * Math.PI / 8)
      controls.update()
    },
    reset() { camera.position.copy(origin); controls.update() },
    highlight(selected, active) {
      for (const node of nodes) {
        node.active = active.includes(node.id)
        node.sprite.material.map = node.id === selected ? node.chosen : node.normal
        node.sprite.material.opacity = node.active ? 1 : .25
      }
      render()
    },
    dispose,
  }
}
