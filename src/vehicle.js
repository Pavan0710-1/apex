import * as THREE from 'three'
import { choices } from './content.js'

const profiles = {
  Coupe: { length: 1, width: 1, roof: 0.91, cabin: 0.82, wheels: 0.98 },
  Sedan: { length: 1.12, width: 0.98, roof: 1.04, cabin: 1.03, wheels: 0.98 },
  SUV: { length: 1.1, width: 1.09, roof: 1.35, cabin: 1.2, wheels: 1.14 },
  Ute: { length: 1.19, width: 1.03, roof: 1.17, cabin: 0.77, wheels: 1.08 }
}

function shell(sections, corner) {
  const geometry = new THREE.BufferGeometry()
  const vertices = []
  const indices = []
  // Interpolate the body lines between the measured cross-sections.
  const outline = new THREE.CatmullRomCurve3(sections.map(([z, width, , high]) => new THREE.Vector3(width, high, z)))
  const sill = new THREE.CatmullRomCurve3(sections.map(([z, , low]) => new THREE.Vector3(0, low, z)))
  const rings = (sections.length - 1) * 5
  for (let i = 0; i <= rings; i++) {
    const { x: width, y: high, z } = outline.getPoint(i / rings)
    const low = sill.getPoint(i / rings).y
    const mid = low + (high - low) * corner
    for (const [x, y] of [
      [-0.78, low],
      [-1, mid],
      [-0.94, high - 0.04],
      [-0.65, high],
      [0.65, high],
      [0.94, high - 0.04],
      [1, mid],
      [0.78, low]
    ]) {
      vertices.push(x * width, y, z)
    }
  }
  for (let ring = 0; ring < rings; ring++) {
    for (let edge = 0; edge < 8; edge++) {
      const a = ring * 8 + edge
      const b = ring * 8 + ((edge + 1) % 8)
      indices.push(a, b, a + 8, b, b + 8, a + 8)
    }
  }
  const last = rings * 8
  for (let i = 1; i < 7; i++) {
    indices.push(0, i, i + 1, last, last + i + 1, last + i)
  }
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

export function mountVehicle(container) {
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 65)
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6))
  renderer.setClearColor(0x111117, 0)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.5
  const canvas = renderer.domElement
  container.append(canvas)

  const turntable = new THREE.Group()
  turntable.rotation.y = -0.62
  scene.add(turntable)
  const body = new THREE.Group()
  const cabin = new THREE.Group()
  turntable.add(body, cabin)
  const paint = new THREE.MeshPhysicalMaterial({
    color: 0x30333a,
    metalness: 0.48,
    roughness: 0.27,
    clearcoat: 0.65,
    side: THREE.DoubleSide
  })
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x394b61,
    metalness: 0.45,
    roughness: 0.24,
    clearcoat: 1,
    side: THREE.DoubleSide
  })
  const tyres = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.9 })
  const rims = new THREE.MeshStandardMaterial({ color: 0xaeb1b8, metalness: 0.65, roughness: 0.27 })
  const grille = new THREE.MeshStandardMaterial({ color: 0x141419, metalness: 0.2, roughness: 0.5 })
  const whiteLight = new THREE.MeshBasicMaterial({ color: 0xe6f0ff })
  const redLight = new THREE.MeshBasicMaterial({ color: 0xfc2843 })
  const film = new THREE.MeshBasicMaterial({
    color: 0x72c7ff,
    transparent: true,
    opacity: 0.3,
    side: THREE.DoubleSide,
    depthWrite: false
  })

  const block = (parent, material, size, position) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material)
    mesh.position.set(...position)
    parent.add(mesh)
    return mesh
  }
  const shape = (parent, sections, material, corner) => {
    const mesh = new THREE.Mesh(shell(sections, corner), material)
    parent.add(mesh)
    return mesh
  }
  shape(
    body,
    [
      [-2.08, 0.75, 0.35, 0.64],
      [-1.83, 0.92, 0.31, 0.81],
      [-1.27, 0.95, 0.32, 0.84],
      [-0.48, 0.88, 0.3, 0.75],
      [0.56, 0.87, 0.3, 0.73],
      [1.3, 0.94, 0.32, 0.71],
      [1.81, 0.87, 0.34, 0.59],
      [2.02, 0.72, 0.37, 0.51]
    ],
    paint,
    0.52
  )
  shape(
    cabin,
    [
      [-1.25, 0.74, 0.69, 0.76],
      [-0.8, 0.72, 0.73, 1.14],
      [-0.42, 0.67, 0.73, 1.29],
      [0.25, 0.63, 0.72, 1.27],
      [0.74, 0.69, 0.69, 0.91],
      [1.03, 0.72, 0.67, 0.72]
    ],
    glass,
    0.32
  )
  shape(
    cabin,
    [
      [-0.63, 0.68, 1.19, 1.21],
      [-0.37, 0.66, 1.24, 1.31],
      [0.21, 0.625, 1.23, 1.29],
      [0.44, 0.61, 1.12, 1.2]
    ],
    paint,
    0.4
  )
  block(body, grille, [1.18, 0.135, 0.045], [0, 0.412, 2.01])
  const protectedPanels = [
    shape(
      body,
      [
        [0.58, 0.58, 0.727, 0.748],
        [1.25, 0.67, 0.708, 0.731],
        [1.71, 0.63, 0.615, 0.636],
        [1.93, 0.55, 0.546, 0.565]
      ],
      film,
      0.5
    ),
    shape(
      body,
      [
        [-1.94, 0.65, 0.63, 0.74],
        [-1.45, 0.81, 0.81, 0.86],
        [-0.49, 0.69, 0.745, 0.772]
      ],
      film,
      0.5
    )
  ]
  const wheels = []
  for (const side of [-1, 1]) {
    const head = block(body, whiteLight, [0.27, 0.053, 0.14], [side * 0.62, 0.593, 1.81])
    head.rotation.x = 0.45
    block(body, redLight, [0.32, 0.047, 0.035], [side * 0.53, 0.65, -2.065])
    block(cabin, grille, [0.17, 0.06, 0.16], [side * 0.77, 0.84, 0.55])
    for (const axle of [-1.28, 1.26]) {
      const wheel = new THREE.Group()
      wheel.userData = { side, axle }
      const tyre = new THREE.Mesh(new THREE.CylinderGeometry(0.374, 0.374, 0.24, 32), tyres)
      tyre.rotation.z = Math.PI / 2
      wheel.add(tyre)
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.265, 0.265, 0.024, 28), rims)
      rim.rotation.z = Math.PI / 2
      rim.position.x = 0.124 * side
      wheel.add(rim)
      for (let i = 0; i < 5; i++) {
        const angle = (i / 5) * Math.PI * 2
        const spoke = block(
          wheel,
          grille,
          [0.02, 0.21, 0.035],
          [0.14 * side, Math.cos(angle) * 0.137, Math.sin(angle) * 0.137]
        )
        spoke.rotation.x = angle
      }
      wheels.push(wheel)
      turntable.add(wheel)
    }
  }

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(7, 64),
    new THREE.MeshStandardMaterial({ color: 0x17151c, roughness: 0.95, transparent: true, opacity: 0.64 })
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -0.02
  scene.add(floor, new THREE.HemisphereLight(0xede8f5, 0x413544, 3))
  for (const [color, strength, position] of [
    [0xfff3ea, 5, [4, 5, 4]],
    [0xaec9ff, 3, [-4, 4, 1]],
    [0xff314c, 3, [1, 3, -4]]
  ]) {
    const light = new THREE.DirectionalLight(color, strength)
    light.position.set(...position)
    scene.add(light)
  }
  let frame
  const draw = () => {
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = undefined
      renderer.render(scene, camera)
    })
  }
  const resize = () => {
    const { width, height } = container.getBoundingClientRect()
    const ratio = Math.max(width, 1) / Math.max(height, 1)
    const distance = Math.max(1, 1.34 / ratio)
    camera.aspect = ratio
    camera.position.set(3.85 * distance, 2.45 * distance, 5.65 * distance)
    camera.lookAt(0, 0.57, 0)
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
    draw()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(container)

  let drag
  const stopDrag = () => {
    drag = undefined
  }
  canvas.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return
    drag = event.clientX
    canvas.setPointerCapture(event.pointerId)
  })
  canvas.addEventListener('pointermove', (event) => {
    if (!event.isPrimary || drag === undefined) return
    turntable.rotation.y += (event.clientX - drag) * 0.012
    drag = event.clientX
    draw()
  })
  canvas.addEventListener('lostpointercapture', stopDrag)

  return {
    rotate(angle) {
      turntable.rotation.y += angle
      draw()
    },
    update(selection) {
      const profile = profiles[selection.type] ?? profiles.Coupe
      const size = selection.size === 'Extra large' ? 1.09 : selection.size === 'Large' ? 1.045 : 1
      turntable.scale.setScalar(size)
      body.scale.set(profile.width, profile.wheels, profile.length)
      cabin.scale.set(profile.width, profile.roof, profile.cabin)
      cabin.position.set(0, 0.72 * (profile.wheels - profile.roof), selection.type === 'Ute' ? 0.29 : 0)
      for (const wheel of wheels) {
        wheel.scale.setScalar(profile.wheels)
        wheel.position.set(
          wheel.userData.side * 0.86 * profile.width,
          0.38 * profile.wheels,
          wheel.userData.axle * profile.length
        )
      }
      const colour =
        choices
          .find((choice) => choice.id === 'colour')
          .values.find(([name]) => name === selection.colour)?.[2] || '#30333a'
      paint.color.set(colour)
      paint.clearcoat = selection.ceramic && selection.ceramic !== 'None' ? 1 : 0.6
      paint.roughness = selection.ceramic && selection.ceramic !== 'None' ? 0.18 : 0.29
      glass.color.set(
        { Light: 0x536177, Medium: 0x293545, 'Dark preview': 0x10131a }[selection.tint] ?? 0x43546c
      )
      protectedPanels[0].visible = Boolean(selection.protection && selection.protection !== 'None')
      protectedPanels[1].visible = selection.protection === 'Full body'
      film.opacity = selection.protection === 'High-impact areas' ? 0.16 : 0.32
      draw()
    }
  }
}
