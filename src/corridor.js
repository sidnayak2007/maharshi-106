import * as THREE from 'three';
import {
  createCreamWallTexture,
  createDustyTileFloorTexture,
  createStainedGlassTexture,
  createDoorWoodTexture,
  createPlasterBumpMap,
  createConcreteBumpMap
} from './textures.js';

export function buildAtriumCorridor(scene, addCollider) {
  const group = new THREE.Group();

  const plasterBump = createPlasterBumpMap(3, 2);
  const matWall = new THREE.MeshStandardMaterial({ map: createCreamWallTexture('plain'), bumpMap: plasterBump, bumpScale: 0.005, roughness: 0.92, envMapIntensity: 0.28 });
  const matGreyWall = new THREE.MeshStandardMaterial({ color: 0x86847d, bumpMap: plasterBump, bumpScale: 0.006, roughness: 0.90, envMapIntensity: 0.30 });
  const matCeiling = new THREE.MeshStandardMaterial({ color: 0xd4d0c6, bumpMap: plasterBump, bumpScale: 0.004, roughness: 0.92, envMapIntensity: 0.25 });
  const matFloor = new THREE.MeshStandardMaterial({ map: createDustyTileFloorTexture('corridor', 12, 2), bumpMap: createConcreteBumpMap(12, 2), bumpScale: 0.007, roughness: 0.42, envMapIntensity: 0.75 });
  const matIron = new THREE.MeshStandardMaterial({ color: 0x1b1c1e, roughness: 0.38, metalness: 0.78, envMapIntensity: 0.95 });
  const matDarkWood = new THREE.MeshStandardMaterial({ map: createDoorWoodTexture('#3f2316', true), roughness: 0.72 });
  const matStainedGlass = new THREE.MeshStandardMaterial({
    map: createStainedGlassTexture(),
    emissiveMap: createStainedGlassTexture(),
    emissive: new THREE.Color(0xffdcb8),
    emissiveIntensity: 0.55,
    roughness: 0.35
  });
  const matBlackCab = new THREE.MeshStandardMaterial({ color: 0x1e1e20, roughness: 0.6 });
  const matYellowFrame = new THREE.MeshStandardMaterial({ color: 0xc7922c, roughness: 0.68 });
  const matFrostedGlass = new THREE.MeshPhysicalMaterial({
    color: 0xdce4e8,
    emissive: 0x6c7880,
    emissiveIntensity: 0.65,
    roughness: 0.35,
    transparent: true,
    opacity: 0.78
  });

  function makeBox(w, h, d, x, y, z, mat, { cast = true, receive = true, collide = false } = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = receive;
    group.add(m);
    if (collide) addCollider(x - w / 2, x + w / 2, z - d / 2, z + d / 2);
    return m;
  }

  // =========================================================================
  // 1. CENTRAL BRIDGE FLOOR & STEPPED CEILING SOFFIT (x = -14.80..-4.70, z = 2.65..4.35)
  // =========================================================================
  makeBox(10.10, 0.08, 1.70, -9.75, -0.04, 3.50, matFloor, { cast: false });
  // Stepped ceiling soffit over bridge with open lightwell bays on sides (matching top of photo!)
  makeBox(3.40, 0.14, 1.80, -6.40, 2.86, 3.50, matCeiling, { cast: false });
  makeBox(7.20, 0.12, 1.85, -11.40, 2.94, 3.50, matCeiling, { cast: false });
  // Cross-beams across bridge ceiling
  for (const bx of [-7.85, -10.80, -13.60]) {
    makeBox(0.24, 0.36, 4.40, bx, 2.84, 3.50, matGreyWall);
  }

  // Side corridor alcove floors at neighbor doors (x = -8.4..-5.0)
  makeBox(3.40, 0.08, 1.05, -6.70, -0.04, 2.15, matFloor, { cast: false });
  makeBox(3.40, 0.08, 1.05, -6.70, -0.04, 4.88, matFloor, { cast: false });

  // =========================================================================
  // 2. WROUGHT-IRON ARCHED RAILINGS ALONG BOTH SHAFTS (z = 2.65 & z = 4.35)
  // =========================================================================
  function buildRailingSpan(xStart, xEnd, zPos) {
    const len = Math.abs(xEnd - xStart);
    const cx = (xStart + xEnd) / 2;
    // Top handrail, bottom rail, mid rails
    makeBox(len, 0.04, 0.045, cx, 0.98, zPos, matIron);
    makeBox(len, 0.025, 0.03, cx, 0.12, zPos, matIron);
    makeBox(len, 0.018, 0.02, cx, 0.56, zPos, matIron);
    // Vertical pickets + alternating arched motifs (exact match to photo!)
    let idx = 0;
    for (let rx = Math.min(xStart, xEnd); rx <= Math.max(xStart, xEnd); rx += 0.18) {
      makeBox(0.018, 0.96, 0.018, rx, 0.50, zPos, matIron);
      if (idx % 2 === 1 && rx + 0.18 <= Math.max(xStart, xEnd)) {
        const arch = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.009, 6, 12, Math.PI), matIron);
        arch.position.set(rx + 0.09, 0.72, zPos);
        group.add(arch);
      }
      idx++;
    }
  }

  // Foreground railing spans (North z=2.65, South z=4.35)
  buildRailingSpan(-7.40, -4.75, 2.66);
  buildRailingSpan(-7.40, -4.75, 4.34);
  // Concrete wing piers at end of foreground railings
  makeBox(0.32, 1.02, 0.55, -7.45, 0.51, 2.40, matWall, { collide: true });
  makeBox(0.32, 1.02, 0.55, -7.45, 0.51, 4.60, matWall, { collide: true });
  // Mid-corridor railing spans
  buildRailingSpan(-10.80, -7.65, 4.34);
  buildRailingSpan(-10.80, -7.65, 2.66);

  // Invisible bridge colliders along railings so player stays cleanly on walkway
  addCollider(-14.60, -4.70, 2.45, 2.70);
  addCollider(-14.60, -4.70, 4.30, 4.55);

  // =========================================================================
  // 3. LEFT & RIGHT NEIGHBOR APARTMENT WALLS & ARCHED DOORWAYS
  // =========================================================================
  // Left (South) facade wall (z = 5.45) & Right (North) facade wall (z = 1.55)
  makeBox(9.80, 3.00, 0.18, -9.60, 1.50, 5.55, matGreyWall);
  makeBox(9.80, 3.00, 0.18, -9.60, 1.50, 1.45, matGreyWall);

  // Left neighbor apartment arched entrance (x = -6.30, z = 5.42)
  makeBox(0.95, 2.05, 0.06, -6.30, 1.025, 5.44, matDarkWood);
  const leftTransom = new THREE.Mesh(new THREE.CircleGeometry(0.42, 18, 0, Math.PI), matStainedGlass);
  leftTransom.position.set(-6.30, 2.06, 5.43);
  group.add(leftTransom);
  // Small framed deity picture & brown meter box on left wall (matching photo!)
  makeBox(0.45, 0.28, 0.03, -5.55, 1.25, 5.44, matDarkWood);
  makeBox(0.18, 0.24, 0.02, -5.55, 1.72, 5.44, new THREE.MeshStandardMaterial({ color: 0x9e3b2e, roughness: 0.6 }));

  // Right neighbor apartment arched entrance (x = -6.30, z = 1.58) + oval maroon nameplate
  makeBox(0.95, 2.05, 0.06, -6.30, 1.025, 1.56, matDarkWood);
  const rightTransom = new THREE.Mesh(new THREE.CircleGeometry(0.42, 18, 0, Math.PI), matStainedGlass);
  rightTransom.position.set(-6.30, 2.06, 1.57);
  group.add(rightTransom);
  const ovalPlaque = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.02, 16),
    new THREE.MeshStandardMaterial({ color: 0x6e1f24, roughness: 0.5 })
  );
  ovalPlaque.rotation.x = Math.PI / 2;
  ovalPlaque.scale.set(1.4, 0.85, 1);
  ovalPlaque.position.set(-7.10, 1.42, 1.58);
  group.add(ovalPlaque);

  // Open outward-swinging window further down on left wall (x = -9.60, z = 5.38)
  makeBox(0.82, 0.85, 0.06, -9.60, 1.55, 5.44, matFrostedGlass, { cast: false });
  const openCasement = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.80, 0.03), matCeiling);
  openCasement.position.set(-9.15, 1.55, 5.24);
  openCasement.rotation.y = 0.75;
  group.add(openCasement);

  // =========================================================================
  // 4. CORRIDOR PROPS: FLIP-FLOPS, CABINET, BIN, TRICYCLE, CCTV, RED BUCKET
  // =========================================================================
  // Pair of blue & red flip-flops near left railing (x = -6.25, z = 4.02)
  for (const [fx, fz, rot] of [[-6.25, 4.05, 0.15], [-6.35, 3.92, -0.08]]) {
    const sole = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.015, 0.095),
      new THREE.MeshStandardMaterial({ color: 0x203a68, roughness: 0.75 })
    );
    sole.position.set(fx, 0.01, fz);
    sole.rotation.y = rot;
    const strap = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.02, 0.08),
      new THREE.MeshStandardMaterial({ color: 0xb02828, roughness: 0.65 })
    );
    strap.position.set(fx + 0.02, 0.022, fz);
    strap.rotation.y = rot;
    group.add(sole, strap);
  }

  // Tall black shoe/storage cabinet along left railing (x = -8.55, z = 4.05) + grey trash bin
  makeBox(1.18, 1.15, 0.38, -8.55, 0.575, 4.10, matBlackCab, { collide: true });
  makeBox(0.24, 0.34, 0.24, -7.75, 0.17, 4.08, new THREE.MeshStandardMaterial({ color: 0x7a7e82, roughness: 0.6 }));

  // Kids' tricycle/stroller parked near left railing (x = -10.50, z = 3.95)
  const trike = new THREE.Group();
  trike.position.set(-10.55, 0, 3.95);
  for (const [wx, wz] of [[0, 0], [0.42, -0.14], [0.42, 0.14]]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.03, 12), matIron);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(wx, 0.12, wz);
    trike.add(wheel);
  }
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.68, 8), matIron);
  stem.position.set(0.12, 0.42, 0);
  stem.rotation.z = -0.35;
  trike.add(stem);
  group.add(trike);

  // Ceiling CCTV Dome Camera on mid-corridor cross-beam (x = -10.80, y = 2.62, z = 3.45)
  const cctvBase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.05, 14), matCeiling);
  cctvBase.position.set(-10.80, 2.63, 3.45);
  const cctvDome = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 10), matIron);
  cctvDome.position.set(-10.80, 2.59, 3.45);
  group.add(cctvBase, cctvDome);

  // =========================================================================
  // 5. FAR END WALL, SLOTTED PARAPET, CABINET WITH RED BUCKET & YELLOW WINDOWS
  // =========================================================================
  // Far end cabinet with bright RED plastic bucket on top (x = -13.60, z = 3.55)
  makeBox(0.55, 0.92, 0.50, -13.55, 0.46, 3.60, matBlackCab, { collide: true });
  const bucket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.17, 0.13, 0.30, 14),
    new THREE.MeshStandardMaterial({ color: 0xb82226, roughness: 0.45 })
  );
  bucket.position.set(-13.55, 1.07, 3.60);
  group.add(bucket);

  // Slotted vertical-cutout concrete parapet at far end of bridge (x = -14.15)
  for (let pz = 2.75; pz <= 4.25; pz += 0.36) {
    makeBox(0.16, 1.05, 0.20, -14.15, 0.525, pz, matGreyWall, { collide: true });
  }
  makeBox(0.16, 0.25, 1.70, -14.15, 0.95, 3.50, matGreyWall);

  // Far building exterior wall (x = -15.40) with 2 glowing yellow-framed grilled windows
  makeBox(0.20, 3.20, 4.80, -15.45, 1.60, 3.50, matWall, { collide: true });
  for (const wz of [2.75, 4.15]) {
    makeBox(0.08, 1.05, 0.95, -15.32, 1.68, wz, matYellowFrame);
    makeBox(0.02, 0.98, 0.88, -15.35, 1.68, wz, matFrostedGlass, { cast: false });
    for (let gz = wz - 0.34; gz <= wz + 0.34; gz += 0.17) {
      makeBox(0.015, 0.98, 0.015, -15.30, 1.68, gz, matIron);
    }
  }

  scene.add(group);
  return { group };
}
