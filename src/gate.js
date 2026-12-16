import * as THREE from 'three';
import {
  createCreamWallTexture,
  createDustyTileFloorTexture,
  createGaneshaPlaqueTexture,
  createStainedGlassTexture,
  createDoorWoodTexture
} from './textures.js';

export function buildExteriorGate(scene, addCollider) {
  const group = new THREE.Group();

  const matWall = new THREE.MeshStandardMaterial({ map: createCreamWallTexture('plain'), roughness: 0.92 });
  const matCorridorWall = new THREE.MeshStandardMaterial({ color: 0x76746e, roughness: 0.94 });
  const matLandingFloor = new THREE.MeshStandardMaterial({ map: createDustyTileFloorTexture('corridor', 2, 2), roughness: 0.85 });
  const matIron = new THREE.MeshStandardMaterial({ color: 0x1c1d1f, roughness: 0.45, metalness: 0.72 });
  const matBrass = new THREE.MeshStandardMaterial({ color: 0xc59a3a, roughness: 0.34, metalness: 0.78 });
  const matDarkWood = new THREE.MeshStandardMaterial({ map: createDoorWoodTexture('#452719', true), roughness: 0.72 });
  const matSwitch = new THREE.MeshStandardMaterial({ color: 0xc9c3b6, roughness: 0.65 });
  const matStainedGlass = new THREE.MeshStandardMaterial({
    map: createStainedGlassTexture(),
    emissiveMap: createStainedGlassTexture(),
    emissive: new THREE.Color(0xffdcb8),
    emissiveIntensity: 0.6,
    roughness: 0.35
  });

  function makeBox(w, h, d, x, y, z, mat, { cast = true, receive = true, collide = false, parent = group } = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = receive;
    parent.add(m);
    if (collide) addCollider(x - w / 2, x + w / 2, z - d / 2, z + d / 2);
    return m;
  }

  // =========================================================================
  // 1. EXTERIOR STAIRCASE LANDING (x = -4.70..-2.60, z = +2.40..+4.55)
  // =========================================================================
  makeBox(2.10, 0.08, 2.15, -3.65, -0.04, 3.475, matLandingFloor, { cast: false });
  makeBox(2.10, 0.10, 2.15, -3.65, 2.98, 3.475, matCorridorWall, { cast: false });

  // Corner pier between Gate right post and Living Room South wall (leaves z = +2.56..+4.55 OPEN to Staircase!)
  makeBox(0.24, 2.95, 0.22, -2.64, 1.475, 2.46, matWall, { collide: true });
  // South Landing Wall (z = +4.55) with Neighbor Home Entrance opposite the Exterior Gate
  makeBox(2.10, 2.95, 0.16, -3.65, 1.475, 4.62, matWall, { collide: true });

  // Neighbor Home Entrance Doorway on South Landing Wall (x = -3.95..-3.02, z = +4.53)
  makeBox(0.06, 2.05, 0.06, -3.95, 1.025, 4.53, matDarkWood);
  makeBox(0.06, 2.05, 0.06, -3.02, 1.025, 4.53, matDarkWood);
  makeBox(0.98, 0.06, 0.06, -3.485, 2.05, 4.53, matDarkWood);
  makeBox(0.88, 2.02, 0.04, -3.485, 1.01, 4.54, matDarkWood);
  // Brass handle & bolt on neighbor door + oval maroon nameplate
  makeBox(0.025, 0.14, 0.03, -3.14, 1.04, 4.51, matBrass);
  makeBox(0.14, 0.02, 0.025, -3.16, 0.94, 4.51, matBrass);
  const nPlaque = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 0.018, 16),
    new THREE.MeshStandardMaterial({ color: 0x6e1f24, roughness: 0.45 })
  );
  nPlaque.rotation.x = Math.PI / 2;
  nPlaque.scale.set(1.4, 0.85, 1);
  nPlaque.position.set(-3.485, 1.56, 4.51);
  group.add(nPlaque);
  // Arched stained-glass transom above neighbor door (facing -Z toward landing)
  matStainedGlass.side = THREE.DoubleSide;
  const nTransom = new THREE.Mesh(new THREE.CircleGeometry(0.44, 20, 0, Math.PI), matStainedGlass);
  nTransom.rotation.y = Math.PI;
  nTransom.position.set(-3.485, 2.07, 4.522);
  group.add(nTransom);
  const nArch = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.03, 8, 20, Math.PI), matDarkWood);
  nArch.position.set(-3.485, 2.07, 4.52);
  group.add(nArch);
  // Bell button beside neighbor door
  makeBox(0.08, 0.08, 0.025, -2.88, 1.24, 4.53, matSwitch);

  // Left concrete parapet wall (x = -4.70, z = +1.55..+2.65 only — leaves z = +2.65..+4.45 OPEN to corridor bridge!)
  makeBox(0.16, 1.00, 1.10, -4.70, 0.50, 2.10, matWall, { collide: true });
  // Return parapet corner connecting West railing (x = -4.70) to Gate left post (x = -4.08)
  makeBox(0.66, 1.00, 0.90, -4.39, 0.50, 1.98, matWall, { collide: true });

  // Angled black handrail on left parapet foreground (bottom-left of gate photo)
  const railBar = makeBox(0.05, 0.05, 1.15, -4.55, 0.96, 2.25, matIron);
  railBar.rotation.x = 0.32;

  // =========================================================================
  // 2. SIDE RETURN SQUARE-GRID GRILLE (x = -4.08, z = +1.55..+2.40, y = 1.00..2.84)
  // =========================================================================
  for (let gz = 1.60; gz <= 2.38; gz += 0.15) {
    makeBox(0.018, 1.84, 0.018, -4.08, 1.92, gz, matIron);
  }
  for (let gy = 1.15; gy <= 2.75; gy += 0.22) {
    makeBox(0.018, 0.018, 0.85, -4.08, gy, 1.975, matIron);
  }

  // =========================================================================
  // 3. GATE OUTER FRAME, TOP FIXED TRANSOM GRILLE & GANESHA PLAQUE (z = +2.40)
  // =========================================================================
  makeBox(0.05, 2.86, 0.06, -4.08, 1.43, 2.40, matIron); // Left post
  makeBox(0.05, 2.86, 0.06, -2.76, 1.43, 2.40, matIron); // Right post
  makeBox(1.36, 0.04, 0.05, -3.42, 2.08, 2.40, matIron); // Transom divider bar
  makeBox(1.36, 0.04, 0.05, -3.42, 2.84, 2.40, matIron); // Top lintel bar

  // Top Fixed Transom Square-Grid Bars (y = 2.08..2.84)
  for (let tx = -3.92; tx <= -2.90; tx += 0.16) {
    makeBox(0.015, 0.74, 0.015, tx, 2.46, 2.40, matIron);
  }
  for (const ty of [2.34, 2.60]) {
    makeBox(1.30, 0.015, 0.015, -3.42, ty, 2.40, matIron);
  }

  // Hanging Lord Ganesha Framed Picture on upper-right transom (exact match to photo!)
  const ganesha = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.30, 0.012),
    new THREE.MeshStandardMaterial({ map: createGaneshaPlaqueTexture(), roughness: 0.55 })
  );
  ganesha.position.set(-3.16, 2.38, 2.42);
  ganesha.rotation.z = -0.06;
  ganesha.castShadow = true;
  group.add(ganesha);

  // =========================================================================
  // 4. INTERACTIVE COLLAPSIBLE DIAMOND-LATTICE GATE (z = +2.40, x = -4.06..-2.78)
  // =========================================================================
  const gateSlidePivot = new THREE.Group();
  gateSlidePivot.position.set(-4.06, 0, 2.40);

  const gateWidth = 1.28;
  const cols = 7;
  const stepX = gateWidth / cols;

  // Vertical channel pickets
  for (let i = 0; i <= cols; i++) {
    makeBox(0.022, 2.05, 0.028, i * stepX, 1.03, 0, matIron, { parent: gateSlidePivot });
  }

  // Criss-crossing diagonal diamond-lattice scissor bars + brass rivets
  const diagLen = Math.hypot(stepX, 0.44);
  const diagAng = Math.atan2(0.44, stepX);
  for (let i = 0; i < cols; i++) {
    const cx = (i + 0.5) * stepX;
    for (let row = 0; row < 4; row++) {
      const cy = 0.30 + row * 0.44;
      const barA = makeBox(diagLen, 0.012, 0.01, cx, cy, 0.012, matIron, { parent: gateSlidePivot });
      barA.rotation.z = diagAng;
      const barB = makeBox(diagLen, 0.012, 0.01, cx, cy, -0.012, matIron, { parent: gateSlidePivot });
      barB.rotation.z = -diagAng;
      const rivet = makeBox(0.016, 0.016, 0.032, cx, cy, 0, matBrass, { parent: gateSlidePivot, cast: false });
      rivet.rotation.z = 0;
    }
  }

  // Curved iron pull handle & Brass Padlock on right locking stile
  makeBox(0.015, 0.14, 0.03, gateWidth - 0.04, 1.02, 0.03, matIron, { parent: gateSlidePivot });
  makeBox(0.045, 0.058, 0.022, gateWidth - 0.01, 1.12, 0.032, matBrass, { parent: gateSlidePivot });
  const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.004, 6, 12, Math.PI), matBrass);
  shackle.position.set(gateWidth - 0.01, 1.15, 0.032);
  gateSlidePivot.add(shackle);

  group.add(gateSlidePivot);

  const gateCollider = { minX: -4.12, maxX: -2.74, minZ: 2.34, maxZ: 2.48, enabled: true };

  scene.add(group);
  return { group, gateSlidePivot, gateCollider };
}
