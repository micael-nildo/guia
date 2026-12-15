import * as THREE from 'three';

export type Preset3DType =
  | 'house'
  | 'memory-palace'
  | 'headquarters'
  | 'character-studio'
  | 'aircraft'
  | 'formula'
  | 'rocket'
  | 'cubesat'
  | 'motorcycle';

export interface ProceduralBuildResult {
  group: THREE.Group;
  partCount: number;
  label: string;
}

function tagPart(obj: THREE.Object3D, explodeDir: [number, number, number]) {
  obj.userData.basePos = obj.position.clone();
  obj.userData.explodeDir = new THREE.Vector3(explodeDir[0], explodeDir[1], explodeDir[2]);
  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

function makeMat(
  color: number,
  roughness: number,
  metalness: number,
  extra?: Partial<THREE.MeshStandardMaterialParameters>
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    ...extra,
  });
}

function createSolarTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0e2954';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 3;
    for (let i = 0; i <= 256; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 256);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(256, i);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.35)';
    ctx.lineWidth = 1;
    for (let i = 16; i < 256; i += 16) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 256);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildProceduralPreset(preset: Preset3DType): ProceduralBuildResult {
  const root = new THREE.Group();
  let label = 'Modelo 3D Interativo';

  if (preset === 'aircraft') {
    label = 'Aeronave RC NACA 2412 (b = 1,10 m)';
    const whiteFoam = makeMat(0xf4f6f8, 0.78, 0.05);
    const prussian = makeMat(0x12263a, 0.35, 0.25);
    const orangeAccent = makeMat(0xd9531e, 0.42, 0.15);
    const carbon = makeMat(0x1e242b, 0.28, 0.72);
    const canopy = makeMat(0x284b63, 0.12, 0.35, { transparent: true, opacity: 0.78 });

    // 1. Fuselage
    const fuse = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.08, 2.2, 16), whiteFoam);
    fuse.rotation.z = Math.PI / 2;
    fuse.position.set(0, 0.55, 0);
    tagPart(fuse, [0, 0, 0]);
    root.add(fuse);

    // 2. Nose cowl + spinner
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.36, 16), orangeAccent);
    nose.rotation.z = -Math.PI / 2;
    nose.position.set(1.28, 0.55, 0);
    tagPart(nose, [0.55, 0, 0]);
    root.add(nose);

    // 3. Canopy
    const canopyMesh = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), canopy);
    canopyMesh.scale.set(2.2, 0.85, 0.9);
    canopyMesh.position.set(0.35, 0.68, 0);
    tagPart(canopyMesh, [0.1, 0.45, 0]);
    root.add(canopyMesh);

    // 4. Trapezoidal main wing (left & right with 3 deg dihedral)
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, -0.32);
    wingShape.lineTo(0, 0.32);
    wingShape.lineTo(1.55, 0.16);
    wingShape.lineTo(1.55, -0.16);
    wingShape.closePath();
    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });

    const leftWing = new THREE.Mesh(wingGeo, whiteFoam);
    leftWing.rotation.x = Math.PI / 2;
    leftWing.rotation.y = Math.PI / 2;
    leftWing.rotation.z = -0.052;
    leftWing.position.set(0.28, 0.48, 0.05);
    tagPart(leftWing, [0, -0.15, 0.48]);
    root.add(leftWing);

    const rightWing = new THREE.Mesh(wingGeo, whiteFoam);
    rightWing.rotation.x = Math.PI / 2;
    rightWing.rotation.y = -Math.PI / 2;
    rightWing.rotation.z = 0.052;
    rightWing.position.set(0.28, 0.48, -0.05);
    tagPart(rightWing, [0, -0.15, -0.48]);
    root.add(rightWing);

    // 5. Carbon main spar (8x6 mm)
    const spar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 3.0, 12), carbon);
    spar.rotation.x = Math.PI / 2;
    spar.position.set(0.32, 0.49, 0);
    tagPart(spar, [0, 0.55, 0]);
    root.add(spar);

    // 6. Tail horizontal & vertical stabilizers
    const hStab = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 1.05), prussian);
    hStab.position.set(-0.98, 0.58, 0);
    tagPart(hStab, [-0.45, 0.18, 0]);
    root.add(hStab);

    const vStab = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.46, 0.035), orangeAccent);
    vStab.position.set(-0.95, 0.8, 0);
    tagPart(vStab, [-0.5, 0.42, 0]);
    root.add(vStab);

    // 7. Propeller
    const prop = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.62, 0.06), carbon);
    prop.position.set(1.48, 0.55, 0);
    tagPart(prop, [0.9, 0, 0]);
    root.add(prop);

    // 8. Tail-dragger landing gear
    const gear = new THREE.Group();
    const strutL = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.45, 8), carbon);
    strutL.position.set(0.55, 0.25, 0.22);
    strutL.rotation.x = -0.35;
    const strutR = strutL.clone();
    strutR.position.z = -0.22;
    strutR.rotation.x = 0.35;
    const wheelGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.045, 16);
    const wheelL = new THREE.Mesh(wheelGeo, carbon);
    wheelL.rotation.x = Math.PI / 2;
    wheelL.position.set(0.55, 0.09, 0.32);
    const wheelR = wheelL.clone();
    wheelR.position.z = -0.32;
    gear.add(strutL, strutR, wheelL, wheelR);
    tagPart(gear, [0.15, -0.3, 0]);
    root.add(gear);
  } else if (preset === 'formula') {
    label = 'Monoposto Formula Student (CV / EV / H2 / DV)';
    const carbon = makeMat(0x1f262e, 0.32, 0.65);
    const prussian = makeMat(0x12263a, 0.24, 0.45);
    const accent = makeMat(0x1e5f8a, 0.3, 0.4);
    const rubber = makeMat(0x14171a, 0.88, 0.05);
    const alloy = makeMat(0xcbd5e1, 0.22, 0.88);
    const safetyOrange = makeMat(0xea580c, 0.4, 0.2);

    // 1. Monocoque chassis
    const tub = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.42, 0.72), prussian);
    tub.position.set(0, 0.44, 0);
    tagPart(tub, [0, 0, 0]);
    root.add(tub);

    // 2. Nose cone
    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.22, 0.44), accent);
    nose.position.set(1.42, 0.34, 0);
    tagPart(nose, [0.55, 0.05, 0]);
    root.add(nose);

    // 3. Front Wing Multi-element
    const frontWing = new THREE.Group();
    const fwMain = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.04, 1.56), carbon);
    fwMain.position.set(1.72, 0.16, 0);
    const fwEndL = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.26, 0.03), accent);
    fwEndL.position.set(1.72, 0.26, 0.78);
    const fwEndR = fwEndL.clone();
    fwEndR.position.z = -0.78;
    frontWing.add(fwMain, fwEndL, fwEndR);
    tagPart(frontWing, [0.85, -0.05, 0]);
    root.add(frontWing);

    // 4. Rear Wing + Endplates
    const rearWing = new THREE.Group();
    const rwMain = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 1.24), carbon);
    rwMain.position.set(-1.18, 1.05, 0);
    rwMain.rotation.z = 0.18;
    const rwEndL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.56, 0.035), prussian);
    rwEndL.position.set(-1.16, 0.92, 0.62);
    const rwEndR = rwEndL.clone();
    rwEndR.position.z = -0.62;
    rearWing.add(rwMain, rwEndL, rwEndR);
    tagPart(rearWing, [-0.75, 0.45, 0]);
    root.add(rearWing);

    // 5. Sidepods & Floor Diffuser
    const floor = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.05, 1.32), carbon);
    floor.position.set(-0.08, 0.18, 0);
    tagPart(floor, [0, -0.25, 0]);
    root.add(floor);

    const podL = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.34, 0.3), accent);
    podL.position.set(-0.22, 0.4, 0.5);
    tagPart(podL, [0, 0.1, 0.48]);
    root.add(podL);

    const podR = podL.clone();
    podR.position.z = -0.5;
    tagPart(podR, [0, 0.1, -0.48]);
    root.add(podR);

    // 6. Main Roll Hoop & TSAL Beacon
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.032, 10, 20, Math.PI), alloy);
    hoop.rotation.y = Math.PI / 2;
    hoop.position.set(-0.35, 0.66, 0);
    tagPart(hoop, [-0.1, 0.55, 0]);
    root.add(hoop);

    const tsal = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.1, 12), safetyOrange);
    tsal.position.set(-0.35, 1.04, 0);
    tagPart(tsal, [-0.1, 0.72, 0]);
    root.add(tsal);

    // 7. Four Slick Tires + Wishbone Arms
    const wheelCoords: [number, number][] = [
      [1.05, 0.72],
      [1.05, -0.72],
      [-0.95, 0.74],
      [-0.95, -0.74],
    ];
    wheelCoords.forEach(([x, z]) => {
      const wGroup = new THREE.Group();
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.24, 24), rubber);
      tire.rotation.x = Math.PI / 2;
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.25, 16), alloy);
      rim.rotation.x = Math.PI / 2;
      wGroup.add(tire, rim);
      wGroup.position.set(x, 0.28, z);
      tagPart(wGroup, [x > 0 ? 0.25 : -0.25, 0, z > 0 ? 0.48 : -0.48]);
      root.add(wGroup);
    });
  } else if (preset === 'rocket') {
    label = 'Foguete Líquido Mojave Sphinx (Tanque Único + Pistão)';
    const tankGlass = makeMat(0xe2e8f0, 0.15, 0.25, { transparent: true, opacity: 0.42 });
    const whiteThermal = makeMat(0xf8fafc, 0.55, 0.15);
    const safetyOrange = makeMat(0xea580c, 0.35, 0.15);
    const pistonAl = makeMat(0x94a3b8, 0.2, 0.9);
    const n2oBlue = makeMat(0x0284c7, 0.25, 0.1, { transparent: true, opacity: 0.65 });
    const ipaAmber = makeMat(0xd97706, 0.25, 0.1, { transparent: true, opacity: 0.65 });
    const graphite = makeMat(0x1e293b, 0.65, 0.55);

    // Horizontal presentation elevated on launch cradle for better viewport fill
    // 1. Cutaway Al 6061-T6 tank shell
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.0, 24, 1, true), tankGlass);
    tank.rotation.z = Math.PI / 2;
    tank.position.set(0, 0.55, 0);
    tagPart(tank, [0, 0.35, 0]);
    root.add(tank);

    // 2. Oxidizer N2O volume
    const n2o = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 1.05, 20), n2oBlue);
    n2o.rotation.z = Math.PI / 2;
    n2o.position.set(0.42, 0.55, 0);
    tagPart(n2o, [0.25, 0, 0]);
    root.add(n2o);

    // 3. Internal Mobile Piston (Al 6061)
    const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.14, 24), pistonAl);
    piston.rotation.z = Math.PI / 2;
    piston.position.set(-0.15, 0.55, 0);
    tagPart(piston, [0, 0.58, 0]);
    root.add(piston);

    // 4. Fuel IPA volume
    const ipa = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.68, 20), ipaAmber);
    ipa.rotation.z = Math.PI / 2;
    ipa.position.set(-0.6, 0.55, 0);
    tagPart(ipa, [-0.25, 0, 0]);
    root.add(ipa);

    // 5. Recovery Bay + Nose Cone
    const recBay = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.55, 24), whiteThermal);
    recBay.rotation.z = Math.PI / 2;
    recBay.position.set(1.28, 0.55, 0);
    tagPart(recBay, [0.55, 0, 0]);
    root.add(recBay);

    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.72, 24), safetyOrange);
    nose.rotation.z = -Math.PI / 2;
    nose.position.set(1.91, 0.55, 0);
    tagPart(nose, [0.95, 0, 0]);
    root.add(nose);

    // 6. Combustion chamber + Graphite nozzle
    const chamber = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.45, 20), pistonAl);
    chamber.rotation.z = Math.PI / 2;
    chamber.position.set(-1.24, 0.55, 0);
    tagPart(chamber, [-0.6, 0, 0]);
    root.add(chamber);

    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.11, 0.28, 20), graphite);
    nozzle.rotation.z = Math.PI / 2;
    nozzle.position.set(-1.6, 0.55, 0);
    tagPart(nozzle, [-0.95, 0, 0]);
    root.add(nozzle);

    // 7. 4 Fiberglass Fins
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2 + Math.PI / 4;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.34, 0.03), safetyOrange);
      fin.position.set(-1.24, 0.55 + Math.cos(angle) * 0.32, Math.sin(angle) * 0.32);
      fin.rotation.x = angle;
      tagPart(fin, [-0.55, Math.cos(angle) * 0.45, Math.sin(angle) * 0.45]);
      root.add(fin);
    }

    // 8. Ground support cradle stands
    const stand1 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.32, 0.52), graphite);
    stand1.position.set(0.65, 0.16, 0);
    tagPart(stand1, [0, -0.2, 0]);
    const stand2 = stand1.clone();
    stand2.position.set(-0.65, 0.16, 0);
    tagPart(stand2, [0, -0.2, 0]);
    root.add(stand1, stand2);
  } else if (preset === 'cubesat') {
    label = 'Satélite CubeSat 1U (CDS Rev. 14.1 — 100×100×113,5 mm)';
    const anodized = makeMat(0x273444, 0.28, 0.85);
    const pcbGreen = makeMat(0x1b6b46, 0.55, 0.2);
    const goldChip = makeMat(0xd4a017, 0.22, 0.92);
    const rbfRed = makeMat(0xb91c1c, 0.45, 0.15);
    const solarTex = createSolarTexture();
    const solarMat = new THREE.MeshStandardMaterial({
      map: solarTex,
      color: 0xffffff,
      roughness: 0.18,
      metalness: 0.55,
    });

    // 1. 4 Corner Anodized Rails (113.5 mm scaled to 1.36 units tall)
    const railGroup = new THREE.Group();
    const railPositions: [number, number][] = [
      [-0.56, -0.56],
      [0.56, -0.56],
      [-0.56, 0.56],
      [0.56, 0.56],
    ];
    railPositions.forEach(([x, z]) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.36, 0.1), anodized);
      rail.position.set(x, 0.68, z);
      railGroup.add(rail);
    });
    const topFrame = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.08, 1.22), anodized);
    topFrame.position.set(0, 1.32, 0);
    const botFrame = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.08, 1.22), anodized);
    botFrame.position.set(0, 0.04, 0);
    railGroup.add(topFrame, botFrame);
    tagPart(railGroup, [0, 0, 0]);
    root.add(railGroup);

    // 2. Internal PC/104 Stack (EPS, OBC, ADCS, COMMS, Payload)
    const stackY = [0.28, 0.52, 0.76, 1.0];
    stackY.forEach((y, idx) => {
      const pcb = new THREE.Group();
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.04, 0.92), pcbGreen);
      const ic = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.28), goldChip);
      ic.position.set(0.12 * (idx % 2 === 0 ? 1 : -1), 0.04, 0);
      pcb.add(board, ic);
      pcb.position.set(0, y, 0);
      tagPart(pcb, [0, (idx - 1.5) * 0.26, 0]);
      root.add(pcb);
    });

    // 3. Four Exterior GaAs Solar Panels
    const panelSpecs: { pos: [number, number, number]; rot: [number, number, number]; exp: [number, number, number] }[] = [
      { pos: [0, 0.68, 0.61], rot: [0, 0, 0], exp: [0, 0, 0.65] },
      { pos: [0, 0.68, -0.61], rot: [0, Math.PI, 0], exp: [0, 0, -0.65] },
      { pos: [0.61, 0.68, 0], rot: [0, Math.PI / 2, 0], exp: [0.65, 0, 0] },
      { pos: [-0.61, 0.68, 0], rot: [0, -Math.PI / 2, 0], exp: [-0.65, 0, 0] },
    ];
    panelSpecs.forEach((p) => {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.98, 1.12, 0.03), solarMat);
      panel.position.set(...p.pos);
      panel.rotation.set(...p.rot);
      tagPart(panel, p.exp);
      root.add(panel);
    });

    // 4. Deployable UHF Tape-Spring Antennas
    const antGroup = new THREE.Group();
    const ant1 = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.95, 0.04), goldChip);
    ant1.position.set(0.2, 1.75, 0.1);
    ant1.rotation.z = -0.25;
    const ant2 = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.85, 0.04), goldChip);
    ant2.position.set(-0.2, 1.7, -0.1);
    ant2.rotation.z = 0.28;
    antGroup.add(ant1, ant2);
    tagPart(antGroup, [0, 0.55, 0]);
    root.add(antGroup);

    // 5. Remove-Before-Flight (RBF) Safety Pin
    const rbf = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.09, 0.04), rbfRed);
    rbf.position.set(0.82, 0.92, 0.35);
    tagPart(rbf, [0.95, 0.1, 0.2]);
    root.add(rbf);
  } else if (preset === 'motorcycle') {
    label = 'Motocicleta Esportiva Trellis (Rake 24° · Trail 102,9 mm)';
    const trellisRed = makeMat(0xa61c1c, 0.3, 0.55);
    const fairingBlue = makeMat(0x12263a, 0.22, 0.45);
    const rubber = makeMat(0x16181c, 0.86, 0.06);
    const alloy = makeMat(0xcbd5e1, 0.22, 0.88);
    const forkGold = makeMat(0xc99a2e, 0.2, 0.88);
    const engineDark = makeMat(0x334155, 0.45, 0.72);

    // 1. Front & Rear Wheels (1380 mm wheelbase)
    const wheelGeo = new THREE.TorusGeometry(0.38, 0.1, 14, 28);
    const frontWheel = new THREE.Mesh(wheelGeo, rubber);
    frontWheel.position.set(1.05, 0.48, 0);
    const fHub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.14, 16), alloy);
    fHub.rotation.x = Math.PI / 2;
    frontWheel.add(fHub);
    tagPart(frontWheel, [0.5, 0, 0]);
    root.add(frontWheel);

    const rearWheel = new THREE.Mesh(wheelGeo, rubber);
    rearWheel.position.set(-1.05, 0.48, 0);
    const rHub = fHub.clone();
    rearWheel.add(rHub);
    tagPart(rearWheel, [-0.5, 0, 0]);
    root.add(rearWheel);

    // 2. Inverted Front Forks (24 deg rake)
    const forkGroup = new THREE.Group();
    const fL = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.98, 12), forkGold);
    fL.position.set(0.84, 0.92, 0.14);
    fL.rotation.z = 0.42;
    const fR = fL.clone();
    fR.position.z = -0.14;
    const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.34), alloy);
    clamp.position.set(0.65, 1.32, 0);
    forkGroup.add(fL, fR, clamp);
    tagPart(forkGroup, [0.42, 0.32, 0]);
    root.add(forkGroup);

    // 3. Steel 4130 Trellis Frame
    const trellis = new THREE.Group();
    const tubeSpecs: { pos: [number, number, number]; rot: [number, number, number]; len: number }[] = [
      { pos: [0.15, 0.98, 0.16], rot: [0, 0, 0.15], len: 1.05 },
      { pos: [0.15, 0.98, -0.16], rot: [0, 0, 0.15], len: 1.05 },
      { pos: [0.1, 0.72, 0.16], rot: [0, 0, -0.25], len: 1.0 },
      { pos: [0.1, 0.72, -0.16], rot: [0, 0, -0.25], len: 1.0 },
    ];
    tubeSpecs.forEach((t) => {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, t.len, 10), trellisRed);
      tube.rotation.z = Math.PI / 2 + t.rot[2];
      tube.position.set(...t.pos);
      trellis.add(tube);
    });
    tagPart(trellis, [0, 0.35, 0]);
    root.add(trellis);

    // 4. Engine / Electric Pack Core
    const engine = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.48, 0.38), engineDark);
    engine.position.set(0.05, 0.62, 0);
    tagPart(engine, [0, -0.15, 0]);
    root.add(engine);

    // 5. Rear Swingarm
    const swing = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.32), alloy);
    swing.position.set(-0.62, 0.5, 0);
    tagPart(swing, [-0.35, -0.12, 0]);
    root.add(swing);

    // 6. Aerodynamic Fairing, Tank & Tail
    const tank = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.32, 0.42), fairingBlue);
    tank.position.set(0.25, 1.15, 0);
    tagPart(tank, [0.1, 0.58, 0]);
    root.add(tank);

    const noseFairing = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.78, 12), fairingBlue);
    noseFairing.rotation.z = -Math.PI / 2 + 0.25;
    noseFairing.position.set(0.95, 1.18, 0);
    tagPart(noseFairing, [0.62, 0.45, 0]);
    root.add(noseFairing);

    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.18, 0.28), fairingBlue);
    tail.position.set(-0.65, 1.12, 0);
    tail.rotation.z = 0.22;
    tagPart(tail, [-0.55, 0.48, 0]);
    root.add(tail);
  } else if (preset === 'house' || preset === 'headquarters') {
    const isHq = preset === 'headquarters';
    label = isHq
      ? 'Sede Empresarial 3D — Fluxos e ABNT NBR 9050'
      : 'Modelo da Casa 3D — Escritório e Oficina (Escala 1:1)';
    const slab = makeMat(0x475569, 0.78, 0.12);
    const wall = makeMat(0xd5d0c5, 0.74, 0.06);
    const trim = makeMat(0x1e293b, 0.4, 0.55);
    const oak = makeMat(0x9c6b3b, 0.62, 0.08);
    const blueZone = makeMat(0x1e5f8a, 0.45, 0.15);
    const amberZone = makeMat(0xd97706, 0.45, 0.15);
    const glass = makeMat(0x93c5fd, 0.14, 0.25, { transparent: true, opacity: 0.42 });

    // 1. Concrete base slab
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.16, 2.4), slab);
    base.position.set(0, 0.08, 0);
    tagPart(base, [0, -0.22, 0]);
    root.add(base);

    // 2. Floor zone overlays (offset +0.02 Y against Z-fighting)
    const zone1 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.03, 2.1), blueZone);
    zone1.position.set(-0.78, 0.18, 0);
    tagPart(zone1, [-0.25, -0.05, 0]);
    root.add(zone1);

    const zone2 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.03, 2.1), isHq ? amberZone : oak);
    zone2.position.set(0.78, 0.18, 0);
    tagPart(zone2, [0.25, -0.05, 0]);
    root.add(zone2);

    // 3. Structural perimeter walls (cutaway L-shape)
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(3.16, 1.15, 0.12), wall);
    backWall.position.set(0, 0.74, -1.12);
    tagPart(backWall, [0, 0.25, -0.45]);
    root.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.15, 2.24), wall);
    leftWall.position.set(-1.52, 0.74, 0);
    tagPart(leftWall, [-0.45, 0.25, 0]);
    root.add(leftWall);

    const divider = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.0, 1.4), wall);
    divider.position.set(0, 0.66, -0.4);
    tagPart(divider, [0, 0.35, 0]);
    root.add(divider);

    // 4. Accessibility ramp (NBR 9050 8.33%) or entrance deck
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.5), slab);
    ramp.position.set(-0.95, 0.06, 1.42);
    ramp.rotation.x = 0.083;
    tagPart(ramp, [0, -0.15, 0.45]);
    root.add(ramp);

    // 5. Workbench & Studio Desks
    const bench = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.44, 0.55), oak);
    bench.position.set(0.82, 0.41, -0.62);
    tagPart(bench, [0.35, 0.22, -0.15]);
    root.add(bench);

    const desk = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 0.5), oak);
    desk.position.set(-0.82, 0.4, -0.62);
    tagPart(desk, [-0.35, 0.22, -0.15]);
    root.add(desk);

    // 6. Roof skylight + dark steel perimeter beam (lifts up in exploded view)
    const roofGroup = new THREE.Group();
    const roofGlass = new THREE.Mesh(new THREE.BoxGeometry(3.12, 0.05, 2.32), glass);
    const beamF = new THREE.Mesh(new THREE.BoxGeometry(3.26, 0.09, 0.08), trim);
    beamF.position.set(0, 0, 1.2);
    const beamB = beamF.clone();
    beamB.position.set(0, 0, -1.2);
    const beamL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 2.48), trim);
    beamL.position.set(-1.59, 0, 0);
    const beamR = beamL.clone();
    beamR.position.set(1.59, 0, 0);
    roofGroup.add(roofGlass, beamF, beamB, beamL, beamR);
    roofGroup.position.set(0, 1.38, 0);
    tagPart(roofGroup, [0, 0.82, 0]);
    root.add(roofGroup);
  } else if (preset === 'character-studio') {
    label = 'Estúdio 3D — Busto / Armature Turntable PBR';
    const clay = makeMat(0xe2e0dc, 0.72, 0.05);
    const prussian = makeMat(0x12263a, 0.25, 0.6);
    const brass = makeMat(0xc99a2e, 0.22, 0.88);
    const studioDark = makeMat(0x27313d, 0.45, 0.5);

    // 1. Turntable plinth
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.18, 32), studioDark);
    plinth.position.set(0, 0.09, 0);
    tagPart(plinth, [0, -0.25, 0]);
    root.add(plinth);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.025, 10, 32), brass);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 0.19, 0);
    tagPart(ring, [0, -0.12, 0]);
    root.add(ring);

    // 2. Sculpted articulated torso + shoulders + head
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.28, 0.72, 20), clay);
    torso.position.set(0, 0.62, 0);
    tagPart(torso, [0, 0.1, 0]);
    root.add(torso);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 20), clay);
    head.scale.set(0.88, 1.12, 0.95);
    head.position.set(0, 1.26, 0);
    tagPart(head, [0, 0.58, 0]);
    root.add(head);

    // 3. PBR calibration spheres (Roughness vs Metallic reference)
    const matSphere = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 18), brass);
    matSphere.position.set(0.68, 0.33, 0.25);
    tagPart(matSphere, [0.45, 0.15, 0.25]);
    root.add(matSphere);

    const chromeSphere = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 18), prussian);
    chromeSphere.position.set(-0.68, 0.33, 0.25);
    tagPart(chromeSphere, [-0.45, 0.15, 0.25]);
    root.add(chromeSphere);

    // 4. Armature rig shoulder rings
    const rigRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.02, 8, 24), brass);
    rigRing.rotation.x = Math.PI / 2;
    rigRing.position.set(0, 0.92, 0);
    tagPart(rigRing, [0, 0.35, 0]);
    root.add(rigRing);
  } else {
    // memory-palace (Chapter 2 spatial FSRS knowledge architecture)
    label = 'Palácio Espacial FSRS — Hierarquia de Retenção';
    const baseMat = makeMat(0x12263a, 0.35, 0.45);
    const nodeBlue = makeMat(0x1e5f8a, 0.28, 0.5);
    const nodeGreen = makeMat(0x1b6b46, 0.3, 0.45);
    const brass = makeMat(0xc99a2e, 0.22, 0.85);

    const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.15, 0.12, 32), baseMat);
    disc.position.set(0, 0.06, 0);
    tagPart(disc, [0, -0.2, 0]);
    root.add(disc);

    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), brass);
    core.position.set(0, 0.85, 0);
    tagPart(core, [0, 0.55, 0]);
    root.add(core);

    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const col = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.42 + (i % 3) * 0.18, 0.24),
        i % 2 === 0 ? nodeBlue : nodeGreen
      );
      col.position.set(Math.cos(a) * 0.72, 0.38, Math.sin(a) * 0.72);
      tagPart(col, [Math.cos(a) * 0.55, 0.2, Math.sin(a) * 0.55]);
      root.add(col);
    }
  }

  return { group: root, partCount: root.children.length, label };
}
