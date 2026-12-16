import * as THREE from 'three';
import {
  createCreamWallTexture,
  createDustyTileFloorTexture,
  createGraniteSkirtingTexture,
  createPoojaTilesTexture,
  createKitchenFruitTileTexture,
  createAmarsalBoxTexture,
  createDoorWoodTexture,
  createPlasterBumpMap,
  createTileBumpMap
} from './textures.js';

export function buildKitchen(scene, addCollider) {
  const group = new THREE.Group();

  const plasterBump = createPlasterBumpMap(2, 2);
  const tileBump = createTileBumpMap(6, 3, 2);
  const tileEastBump = createTileBumpMap(5, 3, 2);

  const matCream = new THREE.MeshStandardMaterial({ map: createCreamWallTexture('plain'), bumpMap: plasterBump, bumpScale: 0.005, roughness: 0.90, envMapIntensity: 0.28 });
  const matCeiling = new THREE.MeshStandardMaterial({ color: 0xd8d3c8, bumpMap: plasterBump, bumpScale: 0.004, roughness: 0.92, envMapIntensity: 0.22 });
  const matFloor = new THREE.MeshStandardMaterial({ map: createDustyTileFloorTexture('main', 3, 2), bumpMap: createTileBumpMap(3, 2, 2), bumpScale: 0.004, roughness: 0.48, envMapIntensity: 0.52 });
  const matSkirting = new THREE.MeshStandardMaterial({ map: createGraniteSkirtingTexture(), roughness: 0.36, envMapIntensity: 0.72 });
  const matTile = new THREE.MeshStandardMaterial({ map: createPoojaTilesTexture(6, 3), bumpMap: tileBump, bumpScale: 0.007, roughness: 0.22, envMapIntensity: 0.95 });
  const matTileEast = new THREE.MeshStandardMaterial({ map: createPoojaTilesTexture(5, 3), bumpMap: tileEastBump, bumpScale: 0.007, roughness: 0.22, envMapIntensity: 0.95 });

  const matBlueFrame = new THREE.MeshStandardMaterial({ color: 0x164a8a, roughness: 0.65 });
  const matYellowDoor = new THREE.MeshStandardMaterial({
    map: createDoorWoodTexture('#c7922c', true),
    roughness: 0.72
  });
  const matYellowFrame = new THREE.MeshStandardMaterial({ color: 0xc7922c, roughness: 0.68 });
  const matDarkWood = new THREE.MeshStandardMaterial({ map: createDoorWoodTexture('#4c3626', true), roughness: 0.75 });
  const matCounter = new THREE.MeshStandardMaterial({ color: 0x999081, roughness: 0.86 });
  const matSinkSteel = new THREE.MeshStandardMaterial({ color: 0x8f9294, roughness: 0.36, metalness: 0.72 });
  const matIron = new THREE.MeshStandardMaterial({ color: 0x1e1d1c, roughness: 0.5, metalness: 0.7 });
  const matWhiteGrille = new THREE.MeshStandardMaterial({ color: 0xc9c6bc, roughness: 0.6, metalness: 0.25 });
  const matGlass = new THREE.MeshPhysicalMaterial({
    color: 0x201e1c,
    transparent: true,
    opacity: 0.62,
    roughness: 0.22
  });
  const matFrostedGlass = new THREE.MeshPhysicalMaterial({
    color: 0xdce4e8,
    emissive: 0x454f54,
    emissiveIntensity: 0.45,
    roughness: 0.35,
    transparent: true,
    opacity: 0.72
  });
  const matRedTray = new THREE.MeshStandardMaterial({ color: 0xc22227, roughness: 0.45 });
  const matSwitch = new THREE.MeshStandardMaterial({ color: 0xc9c3b6, roughness: 0.65 });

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
  // 1. KITCHEN SHELL: x = 2.20..4.95 (2.75m), z = 1.95..3.95 (2.00m)
  // =========================================================================
  makeBox(2.75, 0.08, 2.00, 3.575, -0.04, 2.95, matFloor, { cast: false });
  makeBox(2.75, 0.10, 2.00, 3.575, 2.98, 2.95, matCeiling, { cast: false });

  // North setback wall connecting Dining East wall (x=4.40) to Kitchen East wall (x=4.95)
  makeBox(0.55, 2.95, 0.16, 4.675, 1.475, 2.04, matCream, { collide: true });
  // Also fill Dining-to-Kitchen West pier at z = 1.95..2.13 (x = 2.20..3.05) already handled by Dining South wall,
  // but add West Kitchen wall (x = 2.20) with utility window (z = 2.45..3.35, y = 1.22..2.10)
  makeBox(0.16, 1.22, 2.00, 2.12, 0.61, 2.95, matCream, { collide: true });
  makeBox(0.16, 0.88, 2.00, 2.12, 2.54, 2.95, matCream);
  makeBox(0.16, 0.88, 0.50, 2.12, 1.66, 2.20, matCream, { collide: true });
  makeBox(0.16, 0.88, 0.60, 2.12, 1.66, 3.65, matCream, { collide: true });
  makeBox(0.02, 0.10, 2.00, 2.21, 0.05, 2.95, matSkirting, { cast: false });

  // South wall (z = 3.95)
  makeBox(2.75, 2.95, 0.18, 3.575, 1.475, 4.04, matCream, { collide: true });

  // East wall (x = 4.95) with Kitchen Window (z = 2.20..3.45, y = 1.15..2.05)
  makeBox(0.18, 1.15, 2.00, 5.04, 0.575, 2.95, matCream, { collide: true });
  makeBox(0.18, 0.95, 2.00, 5.04, 2.525, 2.95, matCream);
  makeBox(0.18, 0.90, 0.25, 5.04, 1.60, 2.075, matCream, { collide: true });
  makeBox(0.18, 0.90, 0.50, 5.04, 1.60, 3.70, matCream, { collide: true });

  // =========================================================================
  // 2. EAST YELLOW WINDOW & WEST "AMARSAL" UTILITY WINDOW
  // =========================================================================
  // East Yellow Window (Photo 2 left)
  makeBox(0.08, 0.90, 0.05, 4.96, 1.60, 2.22, matYellowFrame);
  makeBox(0.08, 0.90, 0.05, 4.96, 1.60, 2.82, matYellowFrame);
  makeBox(0.08, 0.90, 0.05, 4.96, 1.60, 3.43, matYellowFrame);
  makeBox(0.08, 0.05, 1.25, 4.96, 1.17, 2.825, matYellowFrame);
  makeBox(0.08, 0.05, 1.25, 4.96, 2.03, 2.825, matYellowFrame);
  makeBox(0.02, 0.84, 1.20, 5.00, 1.60, 2.825, matFrostedGlass, { cast: false });
  for (let gz = 2.34; gz <= 3.32; gz += 0.16) {
    if (Math.abs(gz - 2.82) < 0.05) continue;
    makeBox(0.014, 0.84, 0.014, 4.94, 1.60, gz, matWhiteGrille);
  }
  for (let gy = 1.32; gy <= 1.88; gy += 0.18) {
    makeBox(0.014, 0.014, 1.20, 4.94, gy, 2.825, matWhiteGrille);
  }
  for (const cz of [2.52, 3.12]) {
    const a = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.008, 6, 12, Math.PI), matWhiteGrille);
    a.rotation.y = Math.PI / 2;
    a.position.set(4.94, 1.76, cz);
    group.add(a);
  }

  // West Dark-Wood Utility Window + Black Arched Grille + 2 "AMARSAL" Boxes (Photo 3)
  makeBox(0.08, 0.88, 0.05, 2.19, 1.66, 2.47, matDarkWood);
  makeBox(0.08, 0.88, 0.05, 2.19, 1.66, 3.33, matDarkWood);
  makeBox(0.08, 0.05, 0.90, 2.19, 1.24, 2.90, matDarkWood);
  makeBox(0.08, 0.05, 0.90, 2.19, 2.08, 2.90, matDarkWood);
  makeBox(0.02, 0.82, 0.84, 2.15, 1.66, 2.90, matGlass, { cast: false });
  for (let wz = 2.58; wz <= 3.22; wz += 0.16) {
    makeBox(0.014, 0.82, 0.014, 2.21, 1.66, wz, matIron);
  }
  for (let wy = 1.38; wy <= 1.94; wy += 0.22) {
    makeBox(0.014, 0.014, 0.84, 2.21, wy, 2.90, matIron);
  }
  const wArch = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.009, 6, 14, Math.PI), matIron);
  wArch.rotation.y = Math.PI / 2;
  wArch.position.set(2.21, 1.76, 2.90);
  group.add(wArch);

  // 2 colorful "AMARSAL" / "MASTER" cardboard boxes wedged inside West window (Photo 3)
  const amarsalMat1 = new THREE.MeshStandardMaterial({ map: createAmarsalBoxTexture('MASTER'), roughness: 0.78 });
  const amarsalMat2 = new THREE.MeshStandardMaterial({ map: createAmarsalBoxTexture('AMARSAL'), roughness: 0.78 });
  const box1 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.56, 0.34), amarsalMat1);
  box1.position.set(2.18, 1.56, 3.08);
  box1.rotation.z = -0.05;
  group.add(box1);
  const box2 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.56, 0.34), amarsalMat2);
  box2.position.set(2.18, 1.54, 2.72);
  box2.rotation.z = -0.04;
  group.add(box2);

  // =========================================================================
  // 3. WHITE CERAMIC TILE BACKSPLASH + DECORATIVE FRUIT TILES
  // =========================================================================
  // South backsplash (behind counter, y = 0.86..1.48)
  makeBox(2.25, 0.62, 0.02, 3.82, 1.17, 3.94, matTile, { cast: false });
  // East backsplash (under window, y = 0.86..1.18)
  makeBox(0.02, 0.62, 1.90, 4.94, 1.17, 2.95, matTileEast, { cast: false });

  // Fruit/vegetable decorative tiles (Photos 1 & 2)
  const fruitPositions = [
    [4.45, 1.24, 3.925, 0, 1],
    [4.02, 1.24, 3.925, 0, 0],
    [3.56, 1.24, 3.925, 0, 1],
    [3.12, 1.24, 3.925, 0, 2]
  ];
  for (const [fx, fy, fz, ry, variant] of fruitPositions) {
    const ft = new THREE.Mesh(
      new THREE.PlaneGeometry(0.18, 0.14),
      new THREE.MeshStandardMaterial({ map: createKitchenFruitTileTexture(variant), roughness: 0.5 })
    );
    ft.position.set(fx, fy, fz);
    ft.rotation.y = Math.PI + ry;
    group.add(ft);
  }
  const eastFruit = new THREE.Mesh(
    new THREE.PlaneGeometry(0.18, 0.14),
    new THREE.MeshStandardMaterial({ map: createKitchenFruitTileTexture(2), roughness: 0.5 })
  );
  eastFruit.position.set(4.925, 1.04, 3.65);
  eastFruit.rotation.y = -Math.PI / 2;
  group.add(eastFruit);

  // =========================================================================
  // 4. L-SHAPED COUNTERTOP, SINK, RED TRAY & OPEN WING
  // =========================================================================
  // Main South Countertop (x = 2.20..4.95, z = 3.33..3.95, y = 0.85)
  // Leave the bowl opening clear through the stone and the cabinet below.
  makeBox(0.75, 0.04, 0.62, 2.575, 0.84, 3.64, matCounter);
  makeBox(1.68, 0.04, 0.62, 4.11, 0.84, 3.64, matCounter);
  for (const z of [3.405, 3.875]) {
    makeBox(0.32, 0.04, 0.15, 3.11, 0.84, z, matCounter);
  }
  addCollider(2.20, 4.95, 3.33, 3.95);
  // East L-Return Countertop (x = 4.33..4.95, z = 2.15..3.33, y = 0.85)
  makeBox(0.62, 0.04, 1.18, 4.64, 0.84, 2.74, matCounter, { collide: true });

  // Open Right Wing Support & Tiled Step Plinth (Photo 3)
  makeBox(0.08, 0.82, 0.60, 2.24, 0.41, 3.64, matCream, { collide: true });
  makeBox(0.54, 0.10, 0.56, 2.52, 0.05, 3.66, matTile);
  // Lower shelf holding 2 green Bisleri bottles (Photo 3)
  makeBox(0.50, 0.025, 0.42, 2.58, 0.24, 3.68, matDarkWood);
  for (const bx of [2.56, 2.66]) {
    const bottle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.036, 0.24, 10),
      new THREE.MeshStandardMaterial({ color: 0x3b6e52, transparent: true, opacity: 0.72, roughness: 0.25 })
    );
    bottle.position.set(bx, 0.37, 3.68);
    group.add(bottle);
  }
  // Low wall tap & floor drain under open counter (Photo 3)
  const lowTap = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.09, 8), matSinkSteel);
  lowTap.rotation.z = Math.PI / 2;
  lowTap.position.set(2.26, 0.34, 3.12);
  group.add(lowTap);

  // Stainless Steel Sink + Drainboard centered in front of doorway (x = 2.86..3.76)
  makeBox(0.46, 0.014, 0.46, 3.52, 0.867, 3.64, matSinkSteel);
  // A pressed steel bowl has narrow rolled lips and a darker recessed drain.
  for (const x of [2.928, 3.292]) makeBox(0.044, 0.016, 0.44, x, 0.868, 3.64, matSinkSteel);
  for (const z of [3.452, 3.828]) makeBox(0.32, 0.016, 0.056, 3.11, 0.868, z, matSinkSteel);
  for (const x of [2.955, 3.265]) makeBox(0.012, 0.14, 0.32, x, 0.80, 3.64, matSinkSteel);
  for (const z of [3.485, 3.795]) makeBox(0.32, 0.14, 0.012, 3.11, 0.80, z, matSinkSteel);
  makeBox(0.32, 0.015, 0.32, 3.11, 0.736, 3.64, matSinkSteel);
  const strainer = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.004, 16), matIron);
  strainer.position.set(3.11, 0.746, 3.64);
  group.add(strainer);
  // Drainboard grooves + dusty wooden stick on left (x = 3.36..3.74)
  for (let gx = 3.38; gx <= 3.72; gx += 0.04) {
    makeBox(0.012, 0.008, 0.36, gx, 0.875, 3.64, matSinkSteel);
  }
  const stick = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.016, 0.02), matDarkWood);
  stick.position.set(3.52, 0.885, 3.62);
  stick.rotation.y = 0.42;
  group.add(stick);

  // Red Plastic Tray propped behind sink taps + 2 metal faucets (Photos 1 & 3)
  makeBox(0.38, 0.26, 0.025, 3.14, 1.02, 3.91, matRedTray);
  for (const tx of [3.08, 3.20]) {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.16, 8), matSinkSteel);
    stem.position.set(tx, 1.00, 3.87);
    group.add(stem);
    const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.09, 8), matSinkSteel);
    spout.rotation.x = Math.PI / 2;
    spout.position.set(tx, 1.07, 3.83);
    group.add(spout);
  }

  // Inverted white plastic cup, green soap dish & red scrub brush right of sink (Photo 3)
  const whiteCup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.042, 0.11, 12),
    new THREE.MeshStandardMaterial({ color: 0xe6e3dc, roughness: 0.4 })
  );
  whiteCup.position.set(2.80, 0.915, 3.55);
  group.add(whiteCup);
  makeBox(0.11, 0.025, 0.08, 2.86, 0.875, 3.70, new THREE.MeshStandardMaterial({ color: 0x3b8c3b, roughness: 0.5 }));
  const redBrush = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.02), matRedTray);
  redBrush.position.set(2.82, 0.94, 3.82);
  redBrush.rotation.z = 0.15;
  group.add(redBrush);

  // Pink crumpled rag on L-counter corner (Photo 2)
  const rag = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.07, 1),
    new THREE.MeshStandardMaterial({ color: 0xd9a0a6, roughness: 0.95 })
  );
  rag.scale.set(1.5, 0.4, 1.2);
  rag.position.set(4.56, 0.88, 3.52);
  group.add(rag);

  // =========================================================================
  // 5. LOWER BLUE-FRAMED YELLOW CABINETS & 3-DRAWER STACK
  // =========================================================================
  // Blue base plinth & carcass under South counter (x = 2.80..4.95)
  makeBox(2.15, 0.82, 0.04, 3.875, 0.41, 3.39, matBlueFrame);
  makeBox(2.15, 0.06, 0.58, 3.875, 0.03, 3.66, matBlueFrame);
  // Blue carcass under East L-counter (x = 4.35..4.95, z = 2.15..3.35)
  makeBox(0.58, 0.82, 1.20, 4.65, 0.41, 2.75, matBlueFrame);

  // 2 Large Yellow Under-Sink Doors (x = 2.86..3.76)
  for (const dx of [3.08, 3.54]) {
    makeBox(0.41, 0.68, 0.025, dx, 0.41, 3.36, matYellowDoor);
    makeBox(0.015, 0.09, 0.025, dx + (dx < 3.3 ? 0.16 : -0.16), 0.62, 3.34, matIron);
  }
  // 3-Drawer Stack (x = 3.82..4.26): top drawer, open dark cubby, 2 lower drawers
  makeBox(0.38, 0.15, 0.025, 4.04, 0.68, 3.36, matYellowDoor);
  makeBox(0.08, 0.014, 0.02, 4.04, 0.68, 3.34, matIron);
  makeBox(0.36, 0.14, 0.45, 4.04, 0.50, 3.58, matIron); // Open dark cubby
  for (const dy of [0.31, 0.14]) {
    makeBox(0.38, 0.14, 0.025, 4.04, dy, 3.36, matYellowDoor);
    makeBox(0.08, 0.014, 0.02, 4.04, dy, 3.34, matIron);
  }
  // South-East yellow door & East L-counter yellow doors
  makeBox(0.40, 0.68, 0.025, 4.52, 0.41, 3.36, matYellowDoor);
  makeBox(0.025, 0.68, 0.46, 4.35, 0.41, 3.04, matYellowDoor);
  makeBox(0.025, 0.68, 0.46, 4.35, 0.41, 2.50, matYellowDoor);
  makeBox(0.025, 0.09, 0.015, 4.33, 0.62, 2.86, matIron);
  makeBox(0.025, 0.09, 0.015, 4.33, 0.62, 2.66, matIron);

  // =========================================================================
  // 6. UPPER BLUE-YELLOW GLASS CABINETS + OPEN SHELF + LOFT STORAGE
  // =========================================================================
  // Blue upper cabinet box along South wall (x = 2.78..4.95, y = 1.48..2.18, z = 3.60..3.95)
  for (const y of [1.50, 2.16]) makeBox(2.17, 0.04, 0.34, 3.865, y, 3.78, matBlueFrame);
  makeBox(2.17, 0.66, 0.025, 3.865, 1.83, 3.936, matDarkWood);
  makeBox(2.17, 0.018, 0.29, 3.865, 1.78, 3.78, matBlueFrame);
  for (const x of [2.79, 4.94]) makeBox(0.025, 0.66, 0.34, x, 1.83, 3.78, matBlueFrame);

  // Model the scalloped aperture so the recessed shelf is visible through the glass.
  function addArchedGlassDoor(cx, width) {
    const face = new THREE.Shape();
    const half = width / 2;
    face.moveTo(-half, -0.32);
    face.lineTo(half, -0.32);
    face.lineTo(half, 0.32);
    face.lineTo(-half, 0.32);
    face.closePath();
    const pane = new THREE.Shape();
    const edge = half - 0.052;
    pane.moveTo(-edge, -0.215);
    pane.lineTo(-edge, 0.185);
    pane.bezierCurveTo(-edge * 0.5, 0.18, -edge * 0.6, 0.252, 0, 0.252);
    pane.bezierCurveTo(edge * 0.6, 0.252, edge * 0.5, 0.18, edge, 0.185);
    pane.lineTo(edge, -0.215);
    pane.closePath();
    face.holes.push(pane);
    const geo = new THREE.ExtrudeGeometry(face, { depth: 0.018, bevelEnabled: false });
    // ExtrudeGeometry emits local XY as UVs. Map the front to the painted panel.
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / width + 0.5, uv.getY(i) / 0.64 + 0.5);
    const panel = new THREE.Mesh(geo, matYellowDoor);
    panel.position.set(cx, 1.83, 3.587);
    panel.receiveShadow = true;
    group.add(panel);
    const glass = new THREE.Mesh(new THREE.ShapeGeometry(pane), matGlass);
    glass.rotation.y = Math.PI;
    glass.position.set(cx, 1.83, 3.61);
    group.add(glass);
    makeBox(0.014, 0.08, 0.025, cx + half - 0.03, 1.59, 3.575, matIron);
  }
  const upperDoorX = [2.99, 3.41, 3.83, 4.25, 4.68];
  upperDoorX.forEach((ux) => addArchedGlassDoor(ux, 0.409));

  // Hanging Blue Spice Shelf under left upper cabinets (x = 3.72..4.95, y = 1.28)
  makeBox(1.22, 0.025, 0.22, 4.33, 1.28, 3.84, matBlueFrame);
  makeBox(0.03, 0.20, 0.22, 3.74, 1.38, 3.84, matBlueFrame);
  // Yellow container & white cup on spice shelf (Photos 1 & 2)
  makeBox(0.11, 0.055, 0.08, 4.08, 1.32, 3.82, matYellowFrame);
  const shelfCup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.022, 0.06, 10),
    new THREE.MeshStandardMaterial({ color: 0xe6e3dc, roughness: 0.5 })
  );
  shelfCup.position.set(3.84, 1.325, 3.82);
  group.add(shelfCup);

  // Overhead Loft Storage (y = 2.24..2.95) wrapping South wall, East wall, AND West wall (above AMARSAL window)
  makeBox(2.20, 0.72, 0.54, 3.85, 2.60, 3.68, matBlueFrame);
  makeBox(0.54, 0.72, 1.48, 4.68, 2.60, 2.68, matBlueFrame);
  // West wall concrete loft slab + peeling paint patches on underside (y = 2.24, x = 2.20..2.78)
  makeBox(0.58, 0.06, 1.96, 2.49, 2.24, 2.97, matCeiling);
  makeBox(0.56, 0.70, 1.92, 2.48, 2.62, 2.97, matBlueFrame);
  for (const [px, pz, sx, sz] of [[2.42, 2.75, 0.14, 0.09], [2.56, 3.10, 0.18, 0.10], [2.36, 2.42, 0.12, 0.08]]) {
    makeBox(sx, 0.005, sz, px, 2.207, pz, new THREE.MeshStandardMaterial({ color: 0x9e9280, roughness: 0.95 }));
  }

  for (const lx of [3.02, 3.44, 3.86, 4.28]) {
    makeBox(0.39, 0.60, 0.025, lx, 2.60, 3.40, matYellowDoor);
    makeBox(0.014, 0.09, 0.02, lx + 0.14, 2.42, 3.38, matIron);
  }
  // West loft doors (3 doors facing East into kitchen; middle door slightly ajar like photo!)
  makeBox(0.025, 0.60, 0.48, 2.77, 2.60, 3.38, matYellowDoor);
  makeBox(0.014, 0.09, 0.02, 2.79, 2.42, 3.20, matIron);
  const westMidLoft = new THREE.Group();
  westMidLoft.position.set(2.77, 2.60, 3.12);
  westMidLoft.rotation.y = -0.14; // Swings -Z leaf OUTWARD (+X) into Kitchen together with handle!
  const wmlDoor = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.60, 0.48), matYellowDoor);
  wmlDoor.position.set(0, 0, -0.24);
  const wmlHandle = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.09, 0.014), matIron);
  wmlHandle.position.set(0.02, -0.18, -0.42);
  westMidLoft.add(wmlDoor, wmlHandle);
  group.add(westMidLoft);
  makeBox(0.025, 0.60, 0.48, 2.77, 2.60, 2.34, matYellowDoor);
  makeBox(0.014, 0.09, 0.02, 2.79, 2.42, 2.52, matIron);

  // Thin silver rod right above the West "AMARSAL" utility window
  makeBox(0.02, 0.02, 0.96, 2.21, 2.11, 2.90, matSinkSteel);

  // East loft doors (leftmost door swung ajar/open like Photo 2 top-left!)
  makeBox(0.025, 0.60, 0.44, 4.40, 2.60, 3.05, matYellowDoor);
  const ajarLoft = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.60, 0.44), matYellowDoor);
  ajarLoft.position.set(4.24, 2.60, 2.38);
  ajarLoft.rotation.y = 0.75;
  group.add(ajarLoft);

  // =========================================================================
  // 7. ELECTRICAL SOCKETS & DRAPED ENTRY WIRE (Photos 1 & 3)
  // =========================================================================
  makeBox(0.10, 0.10, 0.025, 2.64, 1.48, 3.94, matSwitch);
  makeBox(0.025, 0.09, 0.12, 2.21, 1.35, 2.26, matSwitch);

  // Black wire hanging across top of Kitchen doorway (Photo 1)
  const entryWire = new THREE.CatmullRomCurve3([
    new THREE.Vector3(3.07, 1.98, 2.02),
    new THREE.Vector3(3.46, 1.88, 2.04),
    new THREE.Vector3(3.87, 2.04, 2.02)
  ]);
  group.add(new THREE.Mesh(new THREE.TubeGeometry(entryWire, 18, 0.004, 6, false), matIron));

  scene.add(group);
  return { group };
}
