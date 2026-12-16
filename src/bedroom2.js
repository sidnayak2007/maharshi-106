import * as THREE from 'three';
import {
  createCreamWallTexture,
  createGuestLilacWallTexture,
  createWindowScreenTexture,
  createDustyTileFloorTexture,
  createGraniteSkirtingTexture,
  createTeakWardrobeTexture,
  createDoorWoodTexture,
  createPlasterBumpMap,
  createTileBumpMap
} from './textures.js';

export function buildGuestBedroom(scene, addCollider) {
  const group = new THREE.Group();

  const plasterBump = createPlasterBumpMap(2, 2);
  const matCream = new THREE.MeshStandardMaterial({ map: createCreamWallTexture('plain'), bumpMap: plasterBump, bumpScale: 0.005, roughness: 0.90, envMapIntensity: 0.28 });
  const matLilac = new THREE.MeshStandardMaterial({ map: createGuestLilacWallTexture(), bumpMap: plasterBump, bumpScale: 0.005, roughness: 0.92, envMapIntensity: 0.28 });
  const matMaroon = new THREE.MeshStandardMaterial({ color: 0x3b1721, roughness: 0.72, envMapIntensity: 0.35 });
  const matCeiling = new THREE.MeshStandardMaterial({ color: 0xd8d3c8, bumpMap: plasterBump, bumpScale: 0.004, roughness: 0.92, envMapIntensity: 0.22 });
  const matFloor = new THREE.MeshStandardMaterial({ map: createDustyTileFloorTexture('main', 4, 4), bumpMap: createTileBumpMap(4, 4, 2), bumpScale: 0.004, roughness: 0.45, envMapIntensity: 0.55 });
  const matSkirting = new THREE.MeshStandardMaterial({ map: createGraniteSkirtingTexture(), roughness: 0.36, envMapIntensity: 0.72 });
  const matTeak = new THREE.MeshStandardMaterial({ map: createTeakWardrobeTexture(), roughness: 0.44, envMapIntensity: 0.68 });
  const matDarkWood = new THREE.MeshStandardMaterial({ map: createDoorWoodTexture('#331c13', false), roughness: 0.7 });
  const matGreyDoor = new THREE.MeshStandardMaterial({ map: createDoorWoodTexture('#8a8176', true), roughness: 0.82 });
  const matWhiteGrille = new THREE.MeshStandardMaterial({ color: 0xc9c6bc, roughness: 0.6, metalness: 0.25 });
  const matIron = new THREE.MeshStandardMaterial({ color: 0x1e1d1c, roughness: 0.55, metalness: 0.68 });
  const matSwitch = new THREE.MeshStandardMaterial({ color: 0xc9c3b6, roughness: 0.65 });
  const matFrostedGlass = new THREE.MeshPhysicalMaterial({
    color: 0xdce4e8,
    emissive: 0x5c6870,
    emissiveIntensity: 0.52,
    roughness: 0.42,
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
  // 1. SHELL: x = -3.60..-0.46 (3.14m), z = -5.20..-2.30 (2.90m), H = 2.90m
  // =========================================================================
  makeBox(3.14, 0.08, 2.90, -2.03, -0.04, -3.75, matFloor, { cast: false });
  makeBox(3.16, 0.10, 2.92, -2.03, 2.95, -3.75, matCeiling, { cast: false });

  // South Wall (z = -2.30, cream wall sharing boundary with Living Room)
  makeBox(3.14, 2.90, 0.08, -2.03, 1.45, -2.26, matCream, { collide: true });
  makeBox(3.14, 0.11, 0.02, -2.03, 0.055, -2.29, matSkirting, { cast: false });

  // Built-in Teakwood Wardrobe + Loft Storage on South Cream Wall (x = -3.48..-2.46)
  makeBox(1.02, 1.94, 0.06, -2.97, 1.08, -2.30, matDarkWood);
  makeBox(0.47, 1.88, 0.025, -3.22, 1.07, -2.33, matTeak);
  makeBox(0.47, 1.88, 0.025, -2.72, 1.07, -2.33, matTeak);
  makeBox(0.015, 0.10, 0.02, -3.02, 1.05, -2.35, matIron);
  makeBox(0.015, 0.10, 0.02, -2.92, 1.05, -2.35, matIron);
  // 2 Loft doors above wardrobe (y = 2.15..2.85)
  makeBox(1.02, 0.72, 0.06, -2.97, 2.50, -2.30, matDarkWood);
  makeBox(0.47, 0.66, 0.025, -3.22, 2.50, -2.33, matTeak);
  makeBox(0.47, 0.66, 0.025, -2.72, 2.50, -2.33, matTeak);
  makeBox(0.015, 0.08, 0.02, -3.02, 2.34, -2.35, matIron);
  makeBox(0.015, 0.08, 0.02, -2.92, 2.34, -2.35, matIron);

  // East Wall North of Entrance Doorway (x = -0.46, z = -5.20..-3.35)
  makeBox(0.10, 2.90, 1.85, -0.44, 1.45, -4.275, matCream, { collide: true });
  makeBox(0.02, 0.11, 1.85, -0.50, 0.055, -4.275, matSkirting, { cast: false });
  makeBox(0.02, 0.11, 0.25, -0.50, 0.055, -2.42, matSkirting, { cast: false });

  // =========================================================================
  // 2. WEST LILAC WALL (x = -3.60): MAROON FASCIA, CROOKED TUBE LIGHT, SOCKET
  // =========================================================================
  // Use rotated plane/box so texture u=0 is South (-2.30) and u=1 is North (-5.20)
  makeBox(0.16, 2.90, 2.90, -3.68, 1.45, -3.75, matLilac, { collide: true });
  makeBox(0.02, 0.11, 2.90, -3.59, 0.055, -3.75, matSkirting, { cast: false });
  makeBox(0.08, 0.24, 2.90, -3.56, 2.78, -3.75, matMaroon); // Dark maroon ceiling beam

  // Crooked dangling tube light tilted down toward North/window side (Photo 2)
  const crookedTube = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.15, 10), matSwitch);
  crookedTube.rotation.x = Math.PI / 2 + 0.24;
  crookedTube.position.set(-3.57, 2.18, -3.65);
  crookedTube.castShadow = true;
  group.add(crookedTube);

  // 2-gang socket on lower-North side of West Lilac wall (Photo 2 & 3)
  makeBox(0.025, 0.08, 0.12, -3.58, 0.72, -4.62, matSwitch);

  // =========================================================================
  // 3. NORTH EXTERIOR WALL (z = -5.20): 3-BAY WINDOW, BALCONY DOOR, COT (Photo 3)
  // =========================================================================
  // Extrude along X (-3.60..-0.46), Window cutout: x = -3.32..-1.82 (1.50m), y = 0.78..2.02 (1.24m)
  const northShape = new THREE.Shape();
  northShape.moveTo(-3.60, 0);
  northShape.lineTo(-0.46, 0);
  northShape.lineTo(-0.46, 2.90);
  northShape.lineTo(-3.60, 2.90);
  northShape.closePath();

  const nHole = new THREE.Path();
  nHole.moveTo(-3.32, 0.78);
  nHole.lineTo(-3.32, 2.02);
  nHole.lineTo(-1.82, 2.02);
  nHole.lineTo(-1.82, 0.78);
  nHole.closePath();
  northShape.holes.push(nHole);

  const northExt = new THREE.ExtrudeGeometry(northShape, { depth: 0.18, bevelEnabled: false });
  const northMesh = new THREE.Mesh(northExt, matCream);
  northMesh.position.set(0, 0, -5.38);
  northMesh.castShadow = true;
  northMesh.receiveShadow = true;
  group.add(northMesh);

  addCollider(-3.60, -0.46, -5.38, -5.20);
  makeBox(3.14, 0.11, 0.02, -2.03, 0.055, -5.19, matSkirting, { cast: false });

  // 3-Bay Window Frame, White Arched Grilles, Frosted Glass & Sill Items (Photo 3)
  makeBox(1.54, 0.05, 0.10, -2.57, 0.80, -5.24, matSwitch);
  makeBox(1.54, 0.05, 0.10, -2.57, 2.00, -5.24, matSwitch);
  for (const wx of [-3.30, -2.81, -2.33, -1.84]) {
    makeBox(0.05, 1.24, 0.10, wx, 1.40, -5.24, matSwitch);
  }
  makeBox(1.46, 1.18, 0.02, -2.57, 1.40, -5.28, matFrostedGlass, { cast: false });

  // Mesh screens cover the centre and right bays in the west bedroom.
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.93, 1.16),
    new THREE.MeshStandardMaterial({
      map: createWindowScreenTexture(), transparent: true, depthWrite: false,
      roughness: 0.94, side: THREE.DoubleSide
    })
  );
  screen.position.set(-2.33, 1.40, -5.247);
  group.add(screen);

  // White security grilles + arched tops across all 3 bays
  for (let gx = -3.20; gx <= -1.94; gx += 0.13) {
    if (Math.abs(gx + 2.81) < 0.04 || Math.abs(gx + 2.33) < 0.04) continue;
    makeBox(0.014, 1.18, 0.014, gx, 1.40, -5.22, matWhiteGrille);
  }
  for (let gy = 0.96; gy <= 1.82; gy += 0.22) {
    makeBox(1.46, 0.014, 0.014, -2.57, gy, -5.22, matWhiteGrille);
  }
  for (const cx of [-3.055, -2.57, -2.085]) {
    const ba = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.008, 6, 14, Math.PI), matWhiteGrille);
    ba.position.set(cx, 1.72, -5.22);
    group.add(ba);
  }

  // Dark wooden pelmet above window + sticker on left bay + small jar/box on sill
  makeBox(1.74, 0.14, 0.12, -2.57, 2.11, -5.16, matDarkWood);
  makeBox(0.09, 0.14, 0.01, -3.04, 1.46, -5.25, matIron);
  makeBox(0.14, 0.09, 0.06, -3.14, 0.87, -5.22, matDarkWood);

  // Small 1-gang switchboard & Closed Dusty Grey Balcony Door (x = -1.62..-0.92)
  makeBox(0.09, 0.09, 0.025, -1.72, 1.24, -5.19, matSwitch);
  makeBox(0.74, 2.04, 0.05, -1.27, 1.02, -5.19, matDarkWood);
  makeBox(0.66, 2.00, 0.04, -1.27, 1.00, -5.18, matGreyDoor);
  makeBox(0.14, 0.02, 0.02, -1.50, 0.96, -5.15, matIron);

  // =========================================================================
  // 4. FOLDED METAL COT FRAME LEANING IN NORTH-EAST CORNER (Photo 3 right)
  // =========================================================================
  const cotGroup = new THREE.Group();
  cotGroup.position.set(-0.68, 0, -4.96);
  cotGroup.rotation.x = 0.24;
  cotGroup.rotation.y = -0.22;
  const cotFrame1 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.18, 0.03), matIron);
  cotFrame1.position.set(0, 0.59, 0);
  const cotCutout = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 1.06, 0.035),
    new THREE.MeshStandardMaterial({ color: 0x3b3834, roughness: 0.88 })
  );
  cotCutout.position.set(0, 0.59, 0);
  cotGroup.add(cotFrame1, cotCutout);
  group.add(cotGroup);
  addCollider(-0.95, -0.46, -5.20, -4.72);

  // =========================================================================
  // 5. CEILING FAN & ENTRANCE DOOR (Swung Inward against South Wall)
  // =========================================================================
  const fan = new THREE.Group();
  fan.position.set(-2.05, 2.90, -3.75);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.30, 8), matIron);
  rod.position.y = -0.15;
  const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.09, 0.07, 16), matIron);
  motor.position.y = -0.32;
  fan.add(rod, motor);
  for (let i = 0; i < 3; i++) {
    const bp = new THREE.Group();
    bp.position.y = -0.32;
    bp.rotation.y = (i * Math.PI * 2) / 3 + 0.5;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.01, 0.11), matIron);
    blade.position.x = 0.31;
    bp.add(blade);
    fan.add(bp);
  }
  group.add(fan);

  // Swung-inward bedroom door leaf on South jamb (x = -0.46, z = -2.54, Photo 2 bottom-left)
  const doorPivot = new THREE.Group();
  doorPivot.position.set(-0.46, 0, -2.54);
  doorPivot.rotation.y = 1.46; // Swings -Z leaf INWARD (-X) into West Bedroom!
  const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.045, 2.02, 0.78), matGreyDoor);
  doorLeaf.position.set(0, 1.01, -0.39);
  doorLeaf.castShadow = true;
  doorPivot.add(doorLeaf);
  const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.025), matIron);
  handleBar.position.set(0.035, 1.04, -0.68);
  const boltBar = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.022, 0.16), matIron);
  boltBar.position.set(0.032, 0.92, -0.64);
  doorPivot.add(handleBar, boltBar);
  group.add(doorPivot);

  scene.add(group);
  return { group };
}
