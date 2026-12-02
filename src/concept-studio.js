import { buildWheelStyles } from './wheel-styles.js'
import { choices } from './content.js'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'

const clamp = THREE.MathUtils.clamp
const smooth = THREE.MathUtils.smoothstep

// Position, camera target and lens distance for each treatment close-up.
const shots = [
  [0, 3.4,1.65,4.6, 0,.55,.1],
  [.22, 3.6,1.5,3.8, 0,.6,.35],
  [.35, 2.5,2.4,3, 0,.65,.94],
  [.49, 2.1,2.25,3.2, 0,.6,.94],
  [.65, 3.3,2.05,3.35, 0,.78,.8],
  [.76, 4.1,1.6,3.4, 0,.56,.3],
  [1, 4.8,1.7,-3.65, 0,.52,0]
]

export async function mountConcept(host, reduced) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  const { scene: car } = await loader.loadAsync('./models/concept.glb')
  const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true, powerPreference:'low-power'})
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 760 ? 1.3 : 1.65))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(37, 1, .05, 80)
  const room = new RoomEnvironment()
  const generator = new THREE.PMREMGenerator(renderer)
  scene.environment = generator.fromScene(room, .025).texture
  generator.dispose()
  room.dispose()
  const bounds = new THREE.Box3().setFromObject(car)
  const scale = 4.4 / (bounds.max.z - bounds.min.z)
  car.scale.multiplyScalar(scale)
  car.position.set(-(bounds.max.x+bounds.min.x)*scale/2,-bounds.min.y*scale,-(bounds.max.z+bounds.min.z)*scale/2)
  const turntable = new THREE.Group()
  turntable.add(car)
  scene.add(turntable)
  car.updateMatrixWorld(true)
  const hood = car.getObjectByName('BodyHood')
  const panels = []
  const paints = new Set()
  const sideGlass = new Set()
  let switchWheels
  let cameraView = 'Exterior'
  const framing = {
    Exterior: [4.0,1.6,3.7,0,.55,.1],
    Wheels: [2.2,.68,1.95,.81,.35,1.2],
    Glass: [2.75,1.65,1.35,0,.97,.03]
  }
  const shotState = [...framing.Exterior]
  for (const name of ['BodyDoorLWindow','BodyDoorRWindow','BodyWindowsRearSides','BodyRearwindow']) {
    car.getObjectByName(name)?.traverse(mesh => {
      if (!mesh.isMesh) return
      mesh.material = mesh.material.clone()
      sideGlass.add(mesh.material)
    })
  }
  car.traverse(mesh => {
    if (!mesh.isMesh) return
    for (const mat of [].concat(mesh.material)) {
      if (/paint/i.test(mat.name)) paints.add(mat)
      if (mat.transmission > 0) {
        mat.transmission = 0
        mat.transparent = true
        mat.opacity = .25
        mat.depthWrite = false
      }
    }
  })
  const film = new THREE.MeshPhysicalMaterial({color:0x8ee9ff,metalness:.28,roughness:.14,transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false})
  hood.traverse(mesh => {
    if (mesh.isMesh && [].concat(mesh.material).some(mat => paints.has(mat))) panels.push(mesh)
  })
  const sheet = new THREE.Group()
  for (const panel of panels) {
    const layer = new THREE.Mesh(panel.geometry,film)
    panel.matrixWorld.decompose(layer.position,layer.quaternion,layer.scale)
    sheet.add(layer)
  }
  turntable.add(sheet)
  const coverageUniform = {value:0}
  const coverageMat = new THREE.ShaderMaterial({
    transparent:true, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-1, polygonOffsetUnits:-2,
    uniforms:{level:coverageUniform},
    vertexShader:`varying float longitudinal; uniform mat4 inverseOrbit;
      void main(){vec4 world=modelMatrix*vec4(position,1.0); longitudinal=(inverseOrbit*world).z;
      gl_Position=projectionMatrix*viewMatrix*world;}`,
    fragmentShader:`varying float longitudinal; uniform float level;
      void main(){float edge=level<1.5?1.45:(level<2.5?.52:-3.);
      if(longitudinal<edge)discard;float line=1.-smoothstep(.0,.025,longitudinal-edge);
      gl_FragColor=vec4(.65,.8,.88,.23+line*.55);}`
  })
  coverageMat.uniforms.inverseOrbit={value:new THREE.Matrix4()}
  let coverage
  function prepareCoverage() {
    coverage = new THREE.Group()
    car.traverse(mesh => {
      if (!mesh.isMesh || !paints.has(mesh.material)) return
      const overlay = new THREE.Mesh(mesh.geometry,coverageMat)
      mesh.matrixWorld.decompose(overlay.position,overlay.quaternion,overlay.scale)
      coverage.add(overlay)
    })
    turntable.add(coverage)
  }
  const hoodBox = new THREE.Box3().setFromObject(hood)
  const hoodCenter = hoodBox.getCenter(new THREE.Vector3())
  const hoodSize = hoodBox.getSize(new THREE.Vector3())
  const tool = new THREE.Group()
  const rubber = new THREE.MeshStandardMaterial({color:0x17191c,roughness:.48})
  const alloy = new THREE.MeshStandardMaterial({color:0xb3b5b7,metalness:.85,roughness:.24})
  function part(geometry, material, x,y,z) {
    const mesh = new THREE.Mesh(geometry,material)
    mesh.position.set(x,y,z)
    tool.add(mesh)
  }
  part(new THREE.CylinderGeometry(.13,.14,.04,32),new THREE.MeshStandardMaterial({color:0xeda645}),0,.02,0)
  part(new THREE.CylinderGeometry(.115,.12,.052,32),rubber,0,.055,0)
  part(new THREE.CapsuleGeometry(.065,.14,6,16),alloy,0,.14,0)
  part(new THREE.BoxGeometry(.085,.08,.32),rubber,0,.17,-.13)
  turntable.add(tool)
  const beam = new THREE.PointLight(0xe0ecff,14,5,2)
  scene.add(beam, new THREE.HemisphereLight(0xf0f3ff,0x443d44,1.1))
  const rim = new THREE.DirectionalLight(0xffb6a9,2.2)
  rim.position.set(-4,3,-2)
  scene.add(rim)
  const textureCanvas = document.createElement('canvas')
  textureCanvas.width = textureCanvas.height = 128
  const ctx = textureCanvas.getContext('2d')
  const shade = ctx.createRadialGradient(64,64,12,64,64,64)
  shade.addColorStop(0,'rgba(0,0,0,.95)')
  shade.addColorStop(.64,'rgba(0,0,0,.65)')
  shade.addColorStop(1,'transparent')
  ctx.fillStyle = shade
  ctx.fillRect(0,0,128,128)
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.35,5.7),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(textureCanvas),transparent:true,depthWrite:false}))
  shadow.rotation.x = -Math.PI/2
  shadow.position.y = -.007
  turntable.add(shadow)
  const ray = new THREE.Raycaster()
  const down = new THREE.Vector3(0,-1,0)
  const eye = new THREE.Vector3(), focus = new THREE.Vector3()
  const door = car.getObjectByName('BodyDoorLColor1')
  const closed = door.quaternion.clone()
  const hinge = new THREE.Quaternion(), up = new THREE.Vector3(0,0,1)
  let custom = null
  let target = 0, t = 0, frame = 0, visible = false, orbit = 0, drag = null, last = 0
  function draw(now) {
    frame = 0
    if (!visible || document.hidden) return
    const delta = Math.min(.05,(now-last)/1000)
    last = now
    t = reduced.matches ? target : THREE.MathUtils.damp(t,target,9,delta)
    if (Math.abs(t-target)<.0001) t = target
    const end = shots.findIndex((shot,i) => i>0 && t<=shot[0])
    const a = shots[end-1], b = shots[end]
    const f = smooth(t,a[0],b[0])
    let moving = false
    if (custom) framing[cameraView].forEach((goal,i) => {
      shotState[i] = reduced.matches ? goal : THREE.MathUtils.damp(shotState[i],goal,7,delta)
      moving ||= Math.abs(goal-shotState[i]) > .001
    })
    const v = i => custom ? shotState[i-1] : THREE.MathUtils.lerp(a[i],b[i],f)
    focus.set(v(4),v(5),v(6))
    eye.set(v(1),v(2),v(3)).sub(focus).multiplyScalar(Math.max(1,1.58/camera.aspect)).add(focus)
    camera.position.copy(eye)
    camera.lookAt(focus)
    const correction = smooth(t,.24,.49)
    paints.forEach(mat => {
      mat.roughness = custom ? {Gloss:.17,Satin:.4,Matte:.78}[custom.finish] ?? .17 : .7 - .52*correction
      mat.clearcoat = custom ? (custom.finish === 'Matte' ? .04 : 1) : .18 + .82*correction
      if (custom) mat.color.set(custom.colour)

    })
    beam.position.set(-2 + smooth(t,0,.25)*4,1.6,1.8)
    const lift = Math.sin(Math.PI*clamp((t-.5)*4,0,1))
    sheet.visible = !custom && t>=.5 && t<.75
    sheet.position.y = .012 + lift*.48
    film.opacity = .16+lift*.32
    tool.visible = !custom && t>=.25 && t<.5
    if (tool.visible) {
      turntable.rotation.y = 0
      turntable.updateMatrixWorld(true)
      const phase = reduced.matches ? 0 : Math.sin(now*.007)*.022
      const x = hoodCenter.x + Math.sin(correction*4*Math.PI)*hoodSize.x*.22 + phase
      const z = hoodCenter.z + (correction-.5)*hoodSize.z*.42
      ray.set(new THREE.Vector3(x,hoodBox.max.y+1,z),down)
      const hit = ray.intersectObjects(panels,false)[0]
      tool.position.set(x,hit?.point.y ?? hoodBox.max.y,z)
    }
    door.quaternion.copy(closed).multiply(hinge.setFromAxisAngle(up,custom ? 0 : -.78*smooth(t,.8,.98)))
    turntable.rotation.y = orbit
    coverageMat.uniforms.inverseOrbit.value.makeRotationY(-orbit)
    renderer.render(scene,camera)
    if (moving || t!==target || (tool.visible && !reduced.matches)) request()
  }
  function request() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw)
  }
  const canvas = renderer.domElement
  host.append(canvas)
  canvas.addEventListener('pointerdown', e => {
    drag = e.clientX
    canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove', e => {
    if (drag===null) return
    orbit += (e.clientX-drag)*.012
    drag = e.clientX
    request()
  })
  canvas.addEventListener('lostpointercapture', () => { drag = null })
  new ResizeObserver(() => {
    const {width,height} = host.getBoundingClientRect()
    camera.aspect = width/Math.max(1,height)
    camera.updateProjectionMatrix()
    renderer.setSize(width,height,false)
    request()
  }).observe(host)
  new IntersectionObserver(([entry]) => {visible = entry.isIntersecting; request()}).observe(host)
  document.addEventListener('visibilitychange',request)
  return {
    setView(view) {
      if (framing[view]) cameraView = view
      orbit = 0
      request()
    },
    update(selection) {
      if (!switchWheels) switchWheels = buildWheelStyles(car,turntable)
      switchWheels(selection.wheels)
      const opacity = {None:.25,Light:.38,Medium:.54,'Dark preview':.74}[selection.tint] ?? .25
      sideGlass.forEach(material => {
        material.transparent = true
        material.opacity = opacity
        material.color.set(selection.tint === 'None' ? '#d5e0e6' : '#283340')
      })
      if (!coverage) prepareCoverage()
      coverageUniform.value = ['None','High-impact areas','Full front','Full body'].indexOf(selection.protection)
      coverage.visible = coverageUniform.value > 0
      custom = {
        colour: choices.find(choice => choice.id === 'colour').values.find(([name]) => name === selection.colour)?.[2] ?? '#30333a',
        finish:selection.finish,
        protection:selection.protection
      }
      target = .78
      request()
    },
    rotate(angle) { orbit += angle; request() }, treat(value) { target = clamp(value,0,1); request() } }
}
