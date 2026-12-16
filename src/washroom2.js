import * as THREE from 'three';
import {
  createTerracottaTilesTexture,
  createCreamStreakedTilesTexture,
  createLilacWallTexture,
  createDampCeilingTexture,
  createPlasterBumpMap,
  createTileBumpMap
} from './textures.js';

export function buildMasterWashroom(scene, addCollider) {
  const group = new THREE.Group();

  const plasterBump = createPlasterBumpMap(2, 2);
  const matUpperLilac = new THREE.MeshStandardMaterial({ map: createLilacWallTexture(), bumpMap: plasterBump, bumpScale: 0.005, roughness: 0.92 });
  const matCreamTiles = new THREE.MeshStandardMaterial({ map: createCreamStreakedTilesTexture(4, 2.5), bumpMap: createTileBumpMap(4, 2.5, 2), bumpScale: 0.008, roughness: 0.20, envMapIntensity: 1.0 });
  const matCreamTilesSide = new THREE.MeshStandardMaterial({ map: createCreamStreakedTilesTexture(2.25, 2.5), bumpMap: createTileBumpMap(2.25, 2.5, 2), bumpScale: 0.008, roughness: 0.20, envMapIntensity: 1.0 });
  const matTerraTiles = new THREE.MeshStandardMaterial({ map: createTerracottaTilesTexture(4, 1.5), bumpMap: createTileBumpMap(4, 1.5, 2), bumpScale: 0.008, roughness: 0.22, envMapIntensity: 1.0 });
  const matTerraTilesSide = new THREE.MeshStandardMaterial({ map: createTerracottaTilesTexture(2.25, 1.5), bumpMap: createTileBumpMap(2.25, 1.5, 2), bumpScale: 0.008, roughness: 0.22, envMapIntensity: 1.0 });
  const matFloorTiles = new THREE.MeshStandardMaterial({ map: createTerracottaTilesTexture(4, 3), bumpMap: createTileBumpMap(4, 3, 2), bumpScale: 0.008, roughness: 0.40, envMapIntensity: 0.65 });
  const matCeiling = new THREE.MeshStandardMaterial({ map: createDampCeilingTexture(), bumpMap: plasterBump, bumpScale: 0.007, roughness: 0.94 });

  const matCeramic = new THREE.MeshStandardMaterial({ color: 0xc2b9aa, roughness: 0.24, envMapIntensity: 0.9 });
  const matGeyserCream = new THREE.MeshStandardMaterial({ color: 0xbeb59e, roughness: 0.34, envMapIntensity: 0.75 });
  const matChrome = new THREE.MeshStandardMaterial({ color: 0xa4aaad, roughness: 0.20, metalness: 0.88, envMapIntensity: 1.25 });
  const matIron = new THREE.MeshStandardMaterial({ color: 0x1e1d1c, roughness: 0.55, metalness: 0.68 });
  const matHose = new THREE.MeshStandardMaterial({ color: 0xbfb092, roughness: 0.65 });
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
  // 1. SHELL: x = 2.86..4.85 (1.99m), z = -2.26..-1.12 (1.14m), H = 2.75m
  // =========================================================================
  makeBox(2.00, 0.08, 1.16, 3.855, -0.04, -1.69, matFloorTiles, { cast: false });
  makeBox(2.02, 0.08, 1.18, 3.855, 2.79, -1.69, matCeiling, { cast: false });

  // South Wall (Main Fixture Wall, z = -1.12, backs onto Dining Room North wall)
  makeBox(2.00, 0.72, 0.06, 3.855, 0.36, -1.11, matTerraTiles, { collide: true });
  makeBox(2.00, 1.33, 0.06, 3.855, 1.385, -1.11, matCreamTiles);
  makeBox(2.00, 0.70, 0.06, 3.855, 2.40, -1.11, matUpperLilac);

  // West Wall (x = 2.86..2.90, clears Maroon Cupboard x<=2.85 & Pooja x<=2.74)
  makeBox(0.04, 0.72, 1.14, 2.88, 0.36, -1.69, matTerraTilesSide, { collide: true });
  makeBox(0.04, 1.33, 1.14, 2.88, 1.385, -1.69, matCreamTilesSide);
  makeBox(0.04, 0.70, 1.14, 2.88, 2.40, -1.69, matUpperLilac);

  // East Wall (x = 4.85)
  makeBox(0.14, 0.72, 1.14, 4.92, 0.36, -1.69, matTerraTilesSide, { collide: true });
  makeBox(0.14, 1.33, 1.14, 4.92, 1.385, -1.69, matCreamTilesSide);
  makeBox(0.14, 0.70, 1.14, 4.92, 2.40, -1.69, matUpperLilac);

  // =========================================================================
  // 2. PROJECTED STRUCTURAL PILLAR & FLOOR DRAIN (Photo 2 center-left)
  // =========================================================================
  // Projects from South wall at x = 4.18..4.42, z = -1.44..-1.12
  makeBox(0.24, 0.72, 0.32, 4.30, 0.36, -1.28, matTerraTilesSide, { collide: true });
  makeBox(0.24, 1.33, 0.32, 4.30, 1.385, -1.28, matCreamTilesSide);
  makeBox(0.24, 0.70, 0.32, 4.30, 2.40, -1.28, matUpperLilac);

  // Crusty plaster stain & broken valve stub on pillar front/left face (Photo 2)
  makeBox(0.01, 0.22, 0.18, 4.175, 1.48, -1.28, new THREE.MeshStandardMaterial({ color: 0x9e978b, roughness: 0.96 }));
  const valveStub = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.04, 8), matChrome);
  valveStub.rotation.z = Math.PI / 2;
  valveStub.position.set(4.16, 1.50, -1.25);
  group.add(valveStub);

  // Floor drain grate near base of pillar
  const drain = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.008, 16), matIron);
  drain.position.set(4.24, 0.004, -1.56);
  group.add(drain);

  // =========================================================================
  // 3. WESTERN TOILET (COMMODE) IN EAST BAY (x = 4.44..4.84, Photo 2 left)
  // =========================================================================
  const toilet = new THREE.Group();
  toilet.position.set(4.64, 0, -1.42);
  const tBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.30, 16), matCeramic);
  tBase.position.set(0, 0.15, -0.06);
  const tBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.15, 0.14, 18), matCeramic);
  tBowl.scale.set(0.95, 1, 1.22);
  tBowl.position.set(0, 0.33, -0.08);
  const tDark = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.13, 0.02, 16),
    new THREE.MeshStandardMaterial({ color: 0x3b352e, roughness: 0.8 })
  );
  tDark.scale.set(0.92, 1, 1.20);
  tDark.position.set(0, 0.395, -0.08);
  const tSeat = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 18), matCeramic);
  tSeat.rotation.x = 0.18;
  tSeat.position.set(0, 0.56, 0.09);
  const tLid = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.02, 18), matCeramic);
  tLid.rotation.x = Math.PI / 2 - 0.18;
  tLid.position.set(0, 0.57, 0.12);
  const tTank = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.17), matCeramic);
  tTank.position.set(0, 0.72, 0.19);
  tTank.castShadow = true;
  toilet.add(tBase, tBowl, tDark, tSeat, tLid, tTank);
  group.add(toilet);
  addCollider(4.42, 4.85, -1.72, -1.12);

  // Curved side hose from tank
  const tankHose = new THREE.CatmullRomCurve3([
    new THREE.Vector3(4.46, 0.70, -1.26),
    new THREE.Vector3(4.44, 0.48, -1.36),
    new THREE.Vector3(4.52, 0.35, -1.30)
  ]);
  group.add(new THREE.Mesh(new THREE.TubeGeometry(tankHose, 16, 0.008, 6, false), matHose));

  // =========================================================================
  // 4. GEYSER (WATER HEATER), SHOWER, MIXERS, TAPS & WASHBASIN (Photo 2 & 3)
  // =========================================================================
  // Cylindrical Cream Geyser with black horizontal ring & curved pipes (high on South wall)
  const geyser = new THREE.Group();
  geyser.position.set(3.96, 2.38, -1.28);
  const gBody = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.44, 20), matGeyserCream);
  gBody.castShadow = true;
  const gBand = new THREE.Mesh(new THREE.CylinderGeometry(0.173, 0.173, 0.028, 20), matIron);
  gBand.position.y = -0.10;
  const gCap = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.10, 0.07, 18), matGeyserCream);
  gCap.position.y = -0.24;
  geyser.add(gBody, gBand, gCap);
  group.add(geyser);

  // Two beige curved inlet/outlet hoses + dangling black power wire loop under geyser (Photo 2)
  const gPipe1 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(3.92, 2.12, -1.28),
    new THREE.Vector3(3.98, 1.94, -1.24),
    new THREE.Vector3(4.10, 2.08, -1.15)
  ]);
  const gPipe2 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(4.00, 2.12, -1.28),
    new THREE.Vector3(4.06, 1.98, -1.22),
    new THREE.Vector3(4.14, 2.08, -1.15)
  ]);
  const gWire = new THREE.CatmullRomCurve3([
    new THREE.Vector3(3.95, 2.12, -1.26),
    new THREE.Vector3(3.90, 1.80, -1.25),
    new THREE.Vector3(3.98, 1.84, -1.24),
    new THREE.Vector3(3.94, 2.06, -1.22)
  ]);
  group.add(
    new THREE.Mesh(new THREE.TubeGeometry(gPipe1, 16, 0.008, 6, false), matHose),
    new THREE.Mesh(new THREE.TubeGeometry(gPipe2, 16, 0.008, 6, false), matHose),
    new THREE.Mesh(new THREE.TubeGeometry(gWire, 18, 0.005, 6, false), matIron)
  );

  // Geyser socket high on lilac wall (left of geyser in Photo 3)
  makeBox(0.09, 0.09, 0.025, 3.68, 2.62, -1.14, matSwitch);

  // Square Chrome Shower Head + Arm (x = 3.82, y = 1.96, Photo 2 & 3)
  const shArm = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.20, 8), matChrome);
  shArm.rotation.x = Math.PI / 2 - 0.30;
  shArm.position.set(3.82, 1.96, -1.23);
  const shHead = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.018, 0.11), matChrome);
  shHead.rotation.x = -0.38;
  shHead.position.set(3.82, 1.91, -1.32);
  group.add(shArm, shHead);

  // Recessed Ceramic Soap Dish (x = 3.92, y = 1.06, Photo 2)
  makeBox(0.16, 0.11, 0.06, 3.94, 1.06, -1.15, matCeramic);

  // Two Concealed Mixer Knobs + Two Lower Bibcock Taps (x = 3.55 & 3.74, Photo 2 & 3)
  for (const kx of [3.55, 3.74]) {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.06, 12), matChrome);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(kx, 1.04, -1.16);
    group.add(knob);

    const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.10, 8), matChrome);
    tap.rotation.x = Math.PI / 2;
    tap.position.set(kx, 0.64, -1.17);
    group.add(tap);
  }

  // Bare Wall Light Bulb & Holder high on center-right (x = 3.30, y = 1.94, Photo 3)
  const bulbHolder = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.04, 12), matCeramic);
  bulbHolder.rotation.x = Math.PI / 2;
  bulbHolder.position.set(3.30, 1.94, -1.15);
  const bulbGlass = new THREE.Mesh(
    new THREE.SphereGeometry(0.032, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0xe6e2d8, emissive: 0xffe4b5, emissiveIntensity: 0.25, roughness: 0.2 })
  );
  bulbGlass.position.set(3.30, 1.92, -1.19);
  group.add(bulbHolder, bulbGlass);

  // Pedestal Washbasin (x = 3.16, z = -1.30, Photo 3)
  const basinTop = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.34), matCeramic);
  basinTop.position.set(3.14, 0.78, -1.30);
  const basinBowl = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.04, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x7a7366, roughness: 0.65 })
  );
  basinBowl.position.set(3.14, 0.83, -1.31);
  const basinTap = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.012, 0.11, 8), matChrome);
  basinTap.position.set(3.14, 0.89, -1.19);
  const basinPed = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.075, 0.72, 14), matCeramic);
  basinPed.position.set(3.14, 0.36, -1.28);
  group.add(basinTop, basinBowl, basinTap, basinPed);
  addCollider(2.90, 3.36, -1.48, -1.12);

  // Towel Rack on West Wall near doorway (x = 2.93, z = -1.44, Photo 3 right)
  makeBox(0.07, 0.02, 0.34, 2.93, 1.54, -1.44, matIron);
  for (const hz of [-1.56, -1.32]) {
    makeBox(0.07, 0.04, 0.02, 2.93, 1.51, hz, matIron);
  }

  scene.add(group);
  return { group };
}
