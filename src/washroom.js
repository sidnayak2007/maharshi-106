import * as THREE from 'three';
import {
  createCreamWallTexture,
  createWashroomTilesTexture,
  createDampCeilingTexture,
  createDoorWoodTexture,
  createPlasterBumpMap,
  createTileBumpMap
} from './textures.js';

export function buildWashroom(scene, addCollider) {
  const group = new THREE.Group();

  const plasterBump = createPlasterBumpMap(2, 2);
  const matUpperCream = new THREE.MeshStandardMaterial({ map: createCreamWallTexture('plain'), bumpMap: plasterBump, bumpScale: 0.005, roughness: 0.90 });
  const matGreyTiles = new THREE.MeshStandardMaterial({
    map: createWashroomTilesTexture('#969fa6', 4, 4),
    bumpMap: createTileBumpMap(4, 4, 2),
    bumpScale: 0.008,
    roughness: 0.20,
    envMapIntensity: 1.0
  });
  const matGreyTilesSide = new THREE.MeshStandardMaterial({
    map: createWashroomTilesTexture('#969fa6', 6, 4),
    bumpMap: createTileBumpMap(6, 4, 2),
    bumpScale: 0.008,
    roughness: 0.20,
    envMapIntensity: 1.0
  });
  const matNavyTiles = new THREE.MeshStandardMaterial({
    map: createWashroomTilesTexture('#1a2a47', 4, 3),
    bumpMap: createTileBumpMap(4, 3, 2),
    bumpScale: 0.008,
    roughness: 0.18,
    envMapIntensity: 1.05
  });
  const matNavyTilesSide = new THREE.MeshStandardMaterial({
    map: createWashroomTilesTexture('#1a2a47', 6, 3),
    bumpMap: createTileBumpMap(6, 3, 2),
    bumpScale: 0.008,
    roughness: 0.18,
    envMapIntensity: 1.05
  });
  const matFloorTiles = new THREE.MeshStandardMaterial({
    map: createWashroomTilesTexture('#494f54', 4, 5),
    bumpMap: createTileBumpMap(4, 5, 2),
    bumpScale: 0.008,
    roughness: 0.42,
    envMapIntensity: 0.65
  });
  const matCeiling = new THREE.MeshStandardMaterial({ map: createDampCeilingTexture(), bumpMap: plasterBump, bumpScale: 0.007, roughness: 0.94 });
  const matCeramic = new THREE.MeshStandardMaterial({ color: 0xbbb4a6, roughness: 0.24, envMapIntensity: 0.9 });
  const matChrome = new THREE.MeshStandardMaterial({ color: 0xa4aaad, roughness: 0.20, metalness: 0.88, envMapIntensity: 1.25 });
  const matIron = new THREE.MeshStandardMaterial({ color: 0x201f1e, roughness: 0.55, metalness: 0.65 });
  const matWoodFrame = new THREE.MeshStandardMaterial({ map: createDoorWoodTexture('#8a735b', true), roughness: 0.78 });
  const matFrostedGlass = new THREE.MeshPhysicalMaterial({
    color: 0xdce4e8,
    emissive: 0x566166,
    emissiveIntensity: 0.55,
    roughness: 0.35,
    transparent: true,
    opacity: 0.76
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
  // 1. WASHROOM SHELL: x = -0.32..0.95 (1.27m wide), z = -5.75..-3.65 (2.10m)
  // =========================================================================
  // Front floor (z = -4.78..-3.65)
  makeBox(1.27, 0.08, 1.13, 0.315, -0.04, -4.215, matFloorTiles, { cast: false });
  // Back raised platform step (z = -5.75..-4.78, y = 0.11 high!)
  makeBox(1.27, 0.11, 0.97, 0.315, 0.055, -5.265, matFloorTiles, { cast: false });
  // Damp peeling ceiling (y = 2.70)
  makeBox(1.30, 0.08, 2.12, 0.315, 2.74, -4.70, matCeiling, { cast: false });

  // Left Wall (x = -0.32): Navy lower (0..0.72), Grey mid (0.72..2.05), Cream upper (2.05..2.70)
  makeBox(0.14, 0.72, 2.10, -0.39, 0.36, -4.70, matNavyTilesSide, { collide: true });
  makeBox(0.14, 1.33, 2.10, -0.39, 1.385, -4.70, matGreyTilesSide);
  makeBox(0.14, 0.65, 2.10, -0.39, 2.375, -4.70, matUpperCream);

  // Right Wall (x = +0.95)
  makeBox(0.14, 0.72, 2.10, 1.02, 0.36, -4.70, matNavyTilesSide, { collide: true });
  makeBox(0.14, 1.33, 2.10, 1.02, 1.385, -4.70, matGreyTilesSide);
  makeBox(0.14, 0.65, 2.10, 1.02, 2.375, -4.70, matUpperCream);

  // Back Wall (z = -5.75) with Ventilator Window (x = -0.22..+0.45, y = 1.65..2.18)
  makeBox(1.27, 0.72, 0.14, 0.315, 0.36, -5.82, matNavyTiles, { collide: true });
  makeBox(1.27, 0.93, 0.14, 0.315, 1.185, -5.82, matGreyTiles); // Below window (0.72..1.65)
  makeBox(0.50, 0.53, 0.14, 0.70, 1.915, -5.82, matGreyTiles);  // Right of window (0.45..0.95)
  makeBox(0.10, 0.53, 0.14, -0.27, 1.915, -5.82, matGreyTiles); // Left of window (-0.32..-0.22)
  makeBox(1.27, 0.52, 0.14, 0.315, 2.44, -5.82, matUpperCream); // Above window (2.18..2.70)

  // =========================================================================
  // 2. BACK VENTILATOR WINDOW WITH GEOMETRIC ARCHED GRILLE
  // =========================================================================
  makeBox(0.67, 0.04, 0.12, 0.115, 1.67, -5.78, matWoodFrame);
  makeBox(0.67, 0.04, 0.12, 0.115, 2.16, -5.78, matWoodFrame);
  makeBox(0.04, 0.53, 0.12, -0.20, 1.915, -5.78, matWoodFrame);
  makeBox(0.04, 0.53, 0.12, 0.43, 1.915, -5.78, matWoodFrame);
  makeBox(0.62, 0.46, 0.02, 0.115, 1.915, -5.82, matFrostedGlass, { cast: false });

  // Black curved geometric grille (overlapping arcs + vertical/horizontal bars)
  for (let gx = -0.10; gx <= 0.34; gx += 0.14) {
    makeBox(0.012, 0.46, 0.012, gx, 1.915, -5.75, matIron);
  }
  makeBox(0.60, 0.012, 0.012, 0.115, 1.91, -5.75, matIron);
  const archCenter = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.007, 6, 14, Math.PI), matIron);
  archCenter.position.set(0.115, 1.92, -5.75);
  group.add(archCenter);
  const archBig = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.007, 6, 16, Math.PI), matIron);
  archBig.position.set(0.115, 1.92, -5.75);
  group.add(archBig);

  // Chipped white plaster patch & small chrome cap below window
  makeBox(0.22, 0.14, 0.01, 0.10, 1.42, -5.745, new THREE.MeshStandardMaterial({ color: 0xd0c9be, roughness: 0.96 }));
  const pipeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.03, 10), matChrome);
  pipeCap.rotation.x = Math.PI / 2;
  pipeCap.position.set(0.26, 1.43, -5.73);
  group.add(pipeCap);

  // Health faucet (jet spray) & coiled white hose on back wall left
  const sprayer = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.11, 8), matChrome);
  sprayer.position.set(0.04, 1.00, -5.72);
  group.add(sprayer);
  const hoseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.04, 0.94, -5.72),
    new THREE.Vector3(-0.08, 0.56, -5.71),
    new THREE.Vector3(0.06, 0.42, -5.70),
    new THREE.Vector3(0.14, 0.58, -5.71),
    new THREE.Vector3(0.02, 0.65, -5.72)
  ]);
  group.add(new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 24, 0.007, 6, false), matCeramic));

  // =========================================================================
  // 3. WESTERN TOILET (COMMODE) & FLUSH TANK ON RAISED STEP (Back-Right)
  // =========================================================================
  const commode = new THREE.Group();
  commode.position.set(0.68, 0.11, -5.35);

  // Pedestal & oval bowl facing -X (into room)
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.30, 16), matCeramic);
  base.position.set(-0.08, 0.15, 0);
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.15, 0.14, 18), matCeramic);
  bowl.scale.set(1.25, 1, 0.95);
  bowl.position.set(-0.10, 0.33, 0);
  const rimDark = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.13, 0.02, 16),
    new THREE.MeshStandardMaterial({ color: 0x3b352e, roughness: 0.8 })
  );
  rimDark.scale.set(1.25, 1, 0.92);
  rimDark.position.set(-0.10, 0.395, 0);
  // Seat & lid propped UP against tank (exact match to photo!)
  const proppedSeat = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 18), matCeramic);
  proppedSeat.rotation.y = Math.PI / 2;
  proppedSeat.rotation.x = -0.18;
  proppedSeat.position.set(0.08, 0.56, 0);
  const proppedLid = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.02, 18), matCeramic);
  proppedLid.rotation.z = Math.PI / 2 - 0.18;
  proppedLid.position.set(0.11, 0.57, 0);

  // Cistern / flush tank against right wall
  const tank = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.38), matCeramic);
  tank.position.set(0.17, 0.72, 0);
  tank.castShadow = true;
  commode.add(base, bowl, rimDark, proppedSeat, proppedLid, tank);
  group.add(commode);
  addCollider(0.36, 0.95, -5.65, -5.05);

  // =========================================================================
  // 4. RIGHT WALL FIXTURES: GEYSER BRACKETS, SHOWER, MIXERS, TAPS, BASIN
  // =========================================================================
  // Two old geyser wall mounting brackets high on right wall
  for (const gz of [-5.22, -5.04]) {
    makeBox(0.16, 0.025, 0.025, 0.87, 2.34, gz, matIron);
  }

  // Angled chrome shower arm & head (y = 2.02, z = -4.65)
  const showerArm = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.22, 8), matChrome);
  showerArm.rotation.z = Math.PI / 2 + 0.32;
  showerArm.position.set(0.84, 1.98, -4.65);
  const showerHead = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.02, 0.05, 14), matChrome);
  showerHead.rotation.z = 0.55;
  showerHead.position.set(0.73, 1.92, -4.65);
  group.add(showerArm, showerHead);

  // Two round concealed valve knobs + two lower bibcock taps
  for (const kz of [-4.68, -4.48]) {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.06, 12), matChrome);
    knob.rotation.z = Math.PI / 2;
    knob.position.set(0.91, 1.06, kz);
    group.add(knob);

    const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.11, 8), matChrome);
    tap.rotation.z = Math.PI / 2;
    tap.position.set(0.89, 0.66, kz);
    group.add(tap);
  }

  // Recessed ceramic soap dish (y = 1.05, z = -4.18)
  makeBox(0.06, 0.11, 0.16, 0.92, 1.04, -4.18, matCeramic);

  // Corner / Right-Wall Washbasin (z = -3.96, x = 0.74)
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.14, 0.16, 16), matCeramic);
  basin.position.set(0.75, 0.76, -3.95);
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.06, 0.34, 12), matCeramic);
  pedestal.position.set(0.79, 0.54, -3.95);
  group.add(basin, pedestal);
  addCollider(0.54, 0.95, -4.18, -3.72);

  // =========================================================================
  // 5. LEFT WALL TOWEL RACK & FLOOR DRAIN GRATE
  // =========================================================================
  makeBox(0.08, 0.02, 0.42, -0.28, 1.56, -4.25, matChrome);
  for (const hz of [-4.40, -4.10]) {
    makeBox(0.08, 0.04, 0.02, -0.28, 1.53, hz, matChrome);
  }

  const drain = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.008, 16), matIron);
  drain.position.set(0.55, 0.004, -4.35);
  group.add(drain);

  scene.add(group);
  return { group };
}
