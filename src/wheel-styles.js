import * as THREE from 'three'

// Replacement faces use the measured radius and outer edge of each original rim.
export function buildWheelStyles(car, turntable) {
  const stock = []
  car.traverse(node => { if (/^Wheel(Front|Rear)[LR]Rim$/.test(node.name)) stock.push(node) })
  const mounts = stock.map(original => {
    const outward = new THREE.Vector3(original.name.includes('LRim') ? 1 : -1,0,0)
      .transformDirection(original.matrixWorld)
    const orientation = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),outward)
    const inverse = orientation.clone().invert()
    const point = new THREE.Vector3()
    const bounds = new THREE.Box3()
    original.traverse(mesh => {
      if (!mesh.isMesh) return
      const positions = mesh.geometry.attributes.position
      for (let i=0;i<positions.count;i++) {
        point.fromBufferAttribute(positions,i).applyMatrix4(mesh.matrixWorld).applyQuaternion(inverse)
        bounds.expandByPoint(point)
      }
    })
    const centre = bounds.getCenter(new THREE.Vector3())
    const radius = (bounds.max.y-bounds.min.y)/2
    centre.z = bounds.max.z - .09*radius
    return {centre:centre.applyQuaternion(orientation),orientation,radius}
  })
  const faces = new Map()
  const metal = new THREE.MeshStandardMaterial({color:0xb8bec4, metalness:.94, roughness:.23})
  const dark = new THREE.MeshStandardMaterial({color:0x4a5059, metalness:.87, roughness:.3})
  for (const [style, count, material] of [['Forged five-spoke',5,metal],['Touring turbine',14,dark]]) {
    const group = new THREE.Group()
    const profile = new THREE.Shape()
    profile.moveTo(-.12,.17)
    profile.lineTo(.065,.17)
    profile.lineTo(style === 'Touring turbine' ? .29 : .13,.94)
    profile.lineTo(style === 'Touring turbine' ? .15 : -.09,.96)
    profile.closePath()
    const spoke = new THREE.ExtrudeGeometry(profile,{depth:.045,bevelEnabled:true,bevelSegments:2,bevelSize:.022,bevelThickness:.023})
    const lip = new THREE.TorusGeometry(.94,.052,8,64)
    const hub = new THREE.CylinderGeometry(.21,.22,.11,28)
    for (const {centre,orientation,radius} of mounts) {
      const face = new THREE.Group()
      face.position.copy(centre)
      face.quaternion.copy(orientation)
      face.scale.setScalar(radius)
      face.add(new THREE.Mesh(lip,metal))
      const cap = new THREE.Mesh(hub,material)
      cap.rotation.x = Math.PI/2
      cap.position.z = .035
      face.add(cap)
      const bolts = new THREE.InstancedMesh(new THREE.CylinderGeometry(.026,.026,.025,6),metal,5)
      for (let i=0;i<5;i++) {
        const angle = i*2*Math.PI/5
        bolts.setMatrixAt(i,new THREE.Matrix4().makeRotationX(Math.PI/2)
          .setPosition(.14*Math.cos(angle),.14*Math.sin(angle),.095))
      }
      face.add(bolts)
      const spokes = new THREE.InstancedMesh(spoke,material,count)
      for (let i=0;i<count;i++) spokes.setMatrixAt(i,new THREE.Matrix4().makeRotationZ(i*2*Math.PI/count))
      face.add(spokes)
      group.add(face)
    }
    group.visible=false
    turntable.add(group)
    faces.set(style,group)
  }
  return style => {
    stock.forEach(node => { node.visible = !faces.has(style) })
    faces.forEach((group,name) => { group.visible = name === style })
  }
}
