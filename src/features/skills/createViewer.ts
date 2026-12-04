import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

export interface Viewer {
  turn: (direction: number) => void
  reset: () => void
  dispose: () => void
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
  canvas: HTMLCanvasElement, url: string, signal: AbortSignal,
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
  const origin = new THREE.Vector3(3.4, 2.3, 4.8)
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
  function resize() {
    const { width, height } = canvas.getBoundingClientRect()
    if (!width || !height) return
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    render()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  controls.addEventListener('change', render)
  controls.update()
  resize()
  function dispose() {
    observer.disconnect()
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
    dispose,
  }
}
