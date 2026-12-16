import * as THREE from 'three';
import {
  createCreamWallTexture,
  createLilacWallTexture,
  createDustyTileFloorTexture,
  createGraniteSkirtingTexture,
  createBrocadeCurtainTexture,
  createTeakWardrobeTexture,
  createDoorWoodTexture,
  createSoftSmudgeTexture,
  createPlasterBumpMap,
  createTileBumpMap
} from './textures.js';

export function buildMasterBedroom(scene, addCollider) {
  const group = new THREE.Group();

  const plasterBump = createPlasterBumpMap(2, 2);
  const matCream = new THREE.MeshStandardMaterial({ map: createCreamWallTexture('plain'), bumpMap: plasterBump, bumpScale: 0.005, roughness: 0.90, envMapIntensity: 0.28 });
  const matLilac = new THREE.MeshStandardMaterial({ map: createLilacWallTexture(), bumpMap: plasterBump, bumpScale: 0.005, roughness: 0.90, envMapIntensity: 0.28 });
  const matCeiling = new THREE.MeshStandardMaterial({ color: 0xd8d3c8, bumpMap: plasterBump, bumpScale: 0.004, roughness: 0.92, envMapIntensity: 0.22 });
  const matFloor = new THREE.MeshStandardMaterial({ map: createDustyTileFloorTexture('main', 4, 4), bumpMap: createTileBumpMap(4, 4, 2), bumpScale: 0.004, roughness: 0.45, envMapIntensity: 0.56 });
  const matSkirting = new THREE.MeshStandardMaterial({ map: createGraniteSkirtingTexture(), roughness: 0.36, envMapIntensity: 0.72 });
  const matTeak = new THREE.MeshStandardMaterial({ map: createTeakWardrobeTexture(), roughness: 0.44, envMapIntensity: 0.68 });
  const matDarkWood = new THREE.MeshStandardMaterial({ map: createDoorWoodTexture('#331c13', false), roughness: 0.68 });
  const matGreyDoor = new THREE.MeshStandardMaterial({ map: createDoorWoodTexture('#8a8176', true), roughness: 0.8 });
  const matYellowFrame = new THREE.MeshStandardMaterial({ color: 0xc7922c, roughness: 0.68 });
  const matWhiteGrille = new THREE.MeshStandardMaterial({ color: 0xc9c6bc, roughness: 0.6, metalness: 0.25 });
  const matIron = new THREE.MeshStandardMaterial({ color: 0x1e1d1c, roughness: 0.55, metalness: 0.68 });
  const matChrome = new THREE.MeshStandardMaterial({ color: 0x9aa0a3, roughness: 0.35, metalness: 0.75 });
  const matSwitch = new THREE.MeshStandardMaterial({ color: 0xc9c3b6, roughness: 0.65 });
  const matSmudge = new THREE.MeshStandardMaterial({
    map: createSoftSmudgeTexture(),
    transparent: true,
    depthWrite: false,
    roughness: 0.95
  });
  const matCurtain = new THREE.MeshStandardMaterial({
    map: createBrocadeCurtainTexture(),
    roughness: 0.85,
    side: THREE.DoubleSide
  });
  const matFrostedGlass = new THREE.MeshPhysicalMaterial({
    color: 0xdce4e8,
    emissive: 0x5c6870,
    emissiveIntensity: 0.55,
    roughness: 0.35,
    transparent: true,
    opacity: 0.75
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
  // 1. SHELL: x = 1.12..4.45 (3.33m), z = -5.40..-2.26 (3.14m), H = 2.90m
  // =========================================================================
  makeBox(3.33, 0.08, 3.14, 2.785, -0.04, -3.83, matFloor, { cast: false });
  makeBox(3.35, 0.10, 3.16, 2.785, 2.95, -3.83, matCeiling, { cast: false });

  // North Wall (z = -5.40)
  makeBox(3.33, 2.90, 0.16, 2.785, 1.45, -5.48, matCream, { collide: true });
  makeBox(3.33, 0.11, 0.02, 2.785, 0.055, -5.39, matSkirting, { cast: false });

  // South Wall (z = -2.26) with Master Washroom doorway cutout (x = 2.90..3.58, y = 0..2.04)
  makeBox(1.78, 2.90, 0.08, 2.01, 1.45, -2.22, matCream, { collide: true }); // Left/West of door (1.12..2.90)
  makeBox(0.87, 2.90, 0.08, 4.015, 1.45, -2.22, matCream, { collide: true }); // Right/East of door (3.58..4.45)
  makeBox(0.68, 0.86, 0.08, 3.24, 2.47, -2.22, matCream); // Above door (2.04..2.90)
  makeBox(1.78, 0.11, 0.02, 2.01, 0.055, -2.25, matSkirting, { cast: false });
  makeBox(0.87, 0.11, 0.02, 4.015, 0.055, -2.25, matSkirting, { cast: false });

  // West Wall North of Entrance Doorway (x = 1.12, z = -5.40..-3.35)
  makeBox(0.10, 2.90, 2.05, 1.09, 1.45, -4.375, matCream, { collide: true });
  makeBox(0.02, 0.11, 2.05, 1.15, 0.055, -4.375, matSkirting, { cast: false });
  // South-West corner skirting behind entrance door
  makeBox(0.02, 0.11, 0.25, 1.15, 0.055, -2.385, matSkirting, { cast: false });

  // =========================================================================
  // 2. EAST LILAC WALL WITH 3-BAY WINDOW (x = +4.45) — Photos 2, 3, 4
  // =========================================================================
  // Shape spans z = -5.40..-2.26 (3.14m), window cutout z = -4.62..-2.68, y = 0.74..2.02
  const eastShape = new THREE.Shape();
  eastShape.moveTo(-5.40, 0);
  eastShape.lineTo(-2.26, 0);
  eastShape.lineTo(-2.26, 2.90);
  eastShape.lineTo(-5.40, 2.90);
  eastShape.closePath();

  const winHole = new THREE.Path();
  winHole.moveTo(-4.62, 0.74);
  winHole.lineTo(-4.62, 2.02);
  winHole.lineTo(-2.68, 2.02);
  winHole.lineTo(-2.68, 0.74);
  winHole.closePath();
  eastShape.holes.push(winHole);

  const eastExt = new THREE.ExtrudeGeometry(eastShape, { depth: 0.18, bevelEnabled: false });
  const ep = eastExt.attributes.position;
  const eu = eastExt.attributes.uv;
  for (let i = 0; i < ep.count; i++) {
    eu.setXY(i, (ep.getX(i) + 5.40) / 3.14, ep.getY(i) / 2.90);
  }
  const eastMesh = new THREE.Mesh(eastExt, matLilac);
  eastMesh.rotation.y = -Math.PI / 2;
  eastMesh.position.set(4.63, 0, 0);
  eastMesh.castShadow = true;
  eastMesh.receiveShadow = true;
  group.add(eastMesh);

  addCollider(4.45, 4.63, -5.40, -2.26);
  makeBox(0.02, 0.11, 3.14, 4.44, 0.055, -3.83, matSkirting, { cast: false });

  // 3-Bay Window Frame (Cream outer + Yellow inner casements + White arched grilles)
  makeBox(0.10, 0.05, 1.98, 4.48, 0.76, -3.65, matSwitch);
  makeBox(0.10, 0.05, 1.98, 4.48, 2.00, -3.65, matSwitch);
  for (const wz of [-4.60, -3.97, -3.33, -2.70]) {
    makeBox(0.10, 1.28, 0.05, 4.48, 1.38, wz, matSwitch);
  }
  // Yellow inner casement strips inside each of the 3 bays
  for (const bayCenter of [-4.285, -3.65, -3.015]) {
    makeBox(0.06, 0.04, 0.56, 4.50, 0.81, bayCenter, matYellowFrame);
    makeBox(0.06, 0.04, 0.56, 4.50, 1.95, bayCenter, matYellowFrame);
    makeBox(0.06, 1.18, 0.035, 4.50, 1.38, bayCenter - 0.27, matYellowFrame);
    makeBox(0.06, 1.18, 0.035, 4.50, 1.38, bayCenter + 0.27, matYellowFrame);
  }
  makeBox(0.02, 1.22, 1.90, 4.52, 1.38, -3.65, matFrostedGlass, { cast: false });

  // White security grilles + arched tops across all 3 bays
  for (let gz = -4.50; gz <= -2.80; gz += 0.16) {
    if (Math.abs(gz + 3.97) < 0.05 || Math.abs(gz + 3.33) < 0.05) continue;
    makeBox(0.014, 1.22, 0.014, 4.46, 1.38, gz, matWhiteGrille);
  }
  for (let gy = 0.92; gy <= 1.84; gy += 0.22) {
    makeBox(0.014, 0.014, 1.90, 4.46, gy, -3.65, matWhiteGrille);
  }
  for (const cz of [-4.285, -3.65, -3.015]) {
    const ba = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.008, 6, 14, Math.PI), matWhiteGrille);
    ba.rotation.y = Math.PI / 2;
    ba.position.set(4.46, 1.72, cz);
    group.add(ba);
  }

  // Thin curtain rod + 2 Brown-Gold Brocade Curtains on 3-Bay Window
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 2.08, 8), matIron);
  rod.rotation.x = Math.PI / 2;
  rod.position.set(4.36, 2.05, -3.65);
  group.add(rod);

  function addPleatedCurtain(x, y, z, width, height, rotY) {
    const geo = new THREE.PlaneGeometry(width, height, 10, 8);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      pos.setZ(i, Math.sin(pos.getX(i) * 28) * 0.022);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, matCurtain);
    m.rotation.y = rotY;
    m.position.set(x, y, z);
    m.castShadow = true;
    group.add(m);
  }
  addPleatedCurtain(4.35, 1.36, -4.54, 0.34, 1.40, -Math.PI / 2);
  addPleatedCurtain(4.35, 1.36, -2.74, 0.34, 1.40, -Math.PI / 2);

  // Tube light high on Lilac wall + sockets + red diamond hook/sticker
  makeBox(0.04, 0.04, 1.18, 4.42, 2.38, -3.65, matSwitch);
  makeBox(0.10, 0.08, 0.025, 4.43, 0.56, -5.02, matSwitch);
  makeBox(0.025, 0.08, 0.12, 4.43, 0.42, -2.42, matSwitch);
  const redDiamond = new THREE.Mesh(
    new THREE.BoxGeometry(0.01, 0.06, 0.06),
    new THREE.MeshStandardMaterial({ color: 0xa3262a, roughness: 0.7 })
  );
  redDiamond.rotation.x = Math.PI / 4;
  redDiamond.position.set(4.44, 1.54, -5.02);
  group.add(redDiamond);

  // =========================================================================
  // 3. NORTH WALL FEATURES: TEAK WARDROBE, BALCONY DOOR & WINDOW (z = -5.40)
  // =========================================================================
  // Built-in Teak Wardrobe (x = 1.20..2.18, y = 0.11..2.02) + 2 Loft Doors above
  makeBox(1.02, 1.94, 0.06, 1.69, 1.08, -5.38, matDarkWood);
  makeBox(0.47, 1.88, 0.025, 1.44, 1.07, -5.35, matTeak);
  makeBox(0.47, 1.88, 0.025, 1.94, 1.07, -5.35, matTeak);
  makeBox(0.015, 0.10, 0.02, 1.64, 1.05, -5.33, matIron);
  makeBox(0.015, 0.10, 0.02, 1.74, 1.05, -5.33, matIron);
  // Loft above wardrobe (y = 2.15..2.85)
  makeBox(1.02, 0.72, 0.06, 1.69, 2.50, -5.38, matDarkWood);
  makeBox(0.47, 0.66, 0.025, 1.44, 2.50, -5.35, matTeak);
  makeBox(0.47, 0.66, 0.025, 1.94, 2.50, -5.35, matTeak);
  makeBox(0.015, 0.08, 0.02, 1.64, 2.34, -5.33, matIron);
  makeBox(0.015, 0.08, 0.02, 1.74, 2.34, -5.33, matIron);

  // Small 1-gang switchboard right of wardrobe
  makeBox(0.10, 0.10, 0.025, 2.38, 1.18, -5.39, matSwitch);

  // Balcony / Utility Door (x = 2.58..3.30, y = 0..2.02) with sliding bolt & padlock
  makeBox(0.76, 2.04, 0.05, 2.94, 1.02, -5.38, matDarkWood);
  makeBox(0.68, 2.00, 0.04, 2.94, 1.00, -5.36, matGreyDoor);
  makeBox(0.14, 0.02, 0.02, 3.16, 0.96, -5.33, matIron); // Bolt
  const pad1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.045, 0.055, 0.02),
    new THREE.MeshStandardMaterial({ color: 0x9aa0a3, metalness: 0.75, roughness: 0.35 })
  );
  pad1.position.set(3.16, 0.90, -5.32);
  group.add(pad1);

  // Tall Grilled Balcony Window right of Balcony Door (x = 3.34..3.90, y = 0.65..2.02)
  makeBox(0.56, 1.38, 0.04, 3.62, 1.34, -5.38, matDarkWood);
  makeBox(0.50, 1.32, 0.02, 3.62, 1.34, -5.39, matFrostedGlass, { cast: false });
  for (let bx = 3.44; bx <= 3.80; bx += 0.12) {
    makeBox(0.012, 1.32, 0.012, bx, 1.34, -5.36, matIron);
  }
  for (let by = 0.85; by <= 1.85; by += 0.25) {
    makeBox(0.50, 0.012, 0.012, 3.62, by, -5.36, matIron);
  }
  const bGrilleArch = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.008, 6, 14, Math.PI), matIron);
  bGrilleArch.position.set(3.62, 1.72, -5.36);
  group.add(bGrilleArch);

  // Dark cushioned/board panel below balcony window & brocade curtain (Photo 2 & 3)
  makeBox(0.56, 0.32, 0.06, 3.62, 0.54, -5.36, new THREE.MeshStandardMaterial({ color: 0x6b6458, roughness: 0.9 }));
  addPleatedCurtain(3.84, 1.34, -5.32, 0.28, 1.36, 0);

  // Dark-brown wooden pelmet above Balcony Door + Window & white wall sconce
  makeBox(1.56, 0.15, 0.12, 3.24, 2.11, -5.34, matDarkWood);
  const sconceN = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.16, 12), matSwitch);
  sconceN.position.set(2.88, 2.48, -5.36);
  group.add(sconceN);

  // =========================================================================
  // 4. SOUTH WALL FEATURES: ATTACHED WASHROOM DOOR, SCONCE, SWITCHBOARD, LOFT
  // =========================================================================
  // Door jambs (x = 2.90..3.58)
  makeBox(0.04, 2.06, 0.10, 2.90, 1.03, -2.24, matDarkWood);
  makeBox(0.04, 2.06, 0.10, 3.58, 1.03, -2.24, matDarkWood);
  makeBox(0.72, 0.04, 0.10, 3.24, 2.06, -2.24, matDarkWood);

  // Interactive Master Washroom Door (hinged at West jamb x=2.92, swings INWARD +Z along West wall)
  const attachedDoorPivot = new THREE.Group();
  attachedDoorPivot.position.set(2.92, 0, -2.22);
  const aLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.64, 2.01, 0.04), matGreyDoor);
  aLeaf.position.set(0.32, 1.005, 0);
  aLeaf.castShadow = true;
  attachedDoorPivot.add(aLeaf);
  // Master Bedroom side bolt, padlock & handle (-Z local)
  const aBoltOut = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.02, 0.02), matIron);
  aBoltOut.position.set(0.52, 0.96, -0.028);
  const aPadOut = new THREE.Mesh(
    new THREE.BoxGeometry(0.045, 0.055, 0.02),
    new THREE.MeshStandardMaterial({ color: 0x9aa0a3, metalness: 0.75, roughness: 0.35 })
  );
  aPadOut.position.set(0.52, 0.90, -0.036);
  const aHandleOut = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.12, 0.028), matIron);
  aHandleOut.position.set(0.56, 1.12, -0.032);
  // Washroom side handle & sliding bolt (+Z local, visible on right edge when open!)
  const aBoltIn = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.02, 0.02), matChrome);
  aBoltIn.position.set(0.52, 0.96, 0.028);
  const aHandleIn = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.12, 0.028), matChrome);
  aHandleIn.position.set(0.56, 1.12, 0.032);
  attachedDoorPivot.add(aBoltOut, aPadOut, aHandleOut, aBoltIn, aHandleIn);
  group.add(attachedDoorPivot);

  const attachedDoorCollider = { minX: 2.88, maxX: 3.60, minZ: -2.28, maxZ: -2.16, enabled: true };

  // Pink plastic/cloth wrapper tucked into top-right corner (West side, closer to switchboard) of closed door frame (Photo 4)
  const pinkTag = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.10, 0.03),
    new THREE.MeshStandardMaterial({ color: 0xc93b76, roughness: 0.8 })
  );
  pinkTag.position.set(2.89, 1.98, -2.31);
  pinkTag.rotation.z = -0.25;
  group.add(pinkTag);

  // Vertical white capsule wall sconce above closed door
  const sconceS = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.16, 12), matSwitch);
  sconceS.position.set(3.22, 2.46, -2.30);
  group.add(sconceS);

  // Smudged 2-gang switchboard & black hanging strap on hook (Photo 4)
  const sbSmudge = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.28), matSmudge);
  sbSmudge.position.set(2.44, 1.18, -2.265);
  sbSmudge.rotation.y = Math.PI;
  group.add(sbSmudge);
  makeBox(0.16, 0.09, 0.025, 2.44, 1.18, -2.28, matSwitch);

  const strapLoop = new THREE.Mesh(new THREE.TorusGeometry(0.10, 0.012, 6, 18), matIron);
  strapLoop.scale.set(0.48, 1.5, 1);
  strapLoop.position.set(2.04, 1.58, -2.29);
  group.add(strapLoop);

  // 2 Teak Loft Doors high above South-West corner (above Bedroom Entrance Door)
  makeBox(1.02, 0.72, 0.06, 1.69, 2.50, -2.27, matDarkWood);
  makeBox(0.47, 0.66, 0.025, 1.44, 2.50, -2.30, matTeak);
  makeBox(0.47, 0.66, 0.025, 1.94, 2.50, -2.30, matTeak);
  makeBox(0.015, 0.08, 0.02, 1.64, 2.42, -2.32, matIron);
  makeBox(0.015, 0.08, 0.02, 1.74, 2.42, -2.32, matIron);

  // =========================================================================
  // 5. SCATTERED FLOOR DEBRIS
  // =========================================================================
  const chipMat = new THREE.MeshStandardMaterial({ color: 0x3b3228, roughness: 0.95 });
  for (let i = 0; i < 36; i++) {
    const chip = new THREE.Mesh(new THREE.DodecahedronGeometry(0.012, 0), chipMat);
    chip.scale.set(1.3, 0.35, 1.0);
    chip.position.set(1.4 + Math.random() * 2.8, 0.005, -5.1 + Math.random() * 2.6);
    group.add(chip);
  }

  scene.add(group);
  return { group, attachedDoorPivot, attachedDoorCollider };
}
