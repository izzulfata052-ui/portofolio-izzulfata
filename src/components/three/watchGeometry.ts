import * as THREE from 'three';

export interface WatchOptions {
  caseColor: number;
  bandColor: number;
  accentColor: string;
  dialRingColor: string;
  secondHandColor?: string;
}

export interface WatchRig {
  group: THREE.Group;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D | null;
  dialTexture: THREE.CanvasTexture;
  drawDial: (timeSec: number) => void;
  caseMat: THREE.MeshPhysicalMaterial;
  bandMat: THREE.MeshPhysicalMaterial;
  accentMat: THREE.MeshStandardMaterial;
  setOpts: (next: { accentColor: string; dialRingColor: string; secondHandColor?: string }) => void;
}

export type WatchFinish = 'titanium' | 'obsidian' | 'alpine';

export const FINISH_PRESETS: Record<WatchFinish, WatchOptions> = {
  titanium: { caseColor: 0xd0c8be, bandColor: 0x6f9e95, accentColor: '#E57A35', dialRingColor: '#E57A35' },
  obsidian: { caseColor: 0x2f343d, bandColor: 0x1c1f26, accentColor: '#57D3F5', dialRingColor: '#57D3F5', secondHandColor: '#57D3F5' },
  alpine: { caseColor: 0xbcb3a7, bandColor: 0xd65b28, accentColor: '#F6CE46', dialRingColor: '#F6CE46', secondHandColor: '#F6CE46' }
};

function freezeStaticMesh(mesh: THREE.Mesh): THREE.Mesh {
  mesh.matrixAutoUpdate = false;
  mesh.updateMatrix();
  return mesh;
}

function roundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

export function createTitaniumWatchGroup(opts: WatchOptions): WatchRig {
  const group = new THREE.Group();

  // Main brushed-titanium rounded case (r188 physical anisotropic metal)
  const caseShape = roundedRectShape(1.56, 1.98, 0.42);
  const caseGeo = new THREE.ExtrudeGeometry(caseShape, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 5,
    curveSegments: 20
  });
  caseGeo.center();

  const caseMat = new THREE.MeshPhysicalMaterial({
    color: opts.caseColor,
    metalness: 0.9,
    roughness: 0.24,
    anisotropy: 0.45,
    clearcoat: 0.2,
    clearcoatRoughness: 0.32
  });
  group.add(freezeStaticMesh(new THREE.Mesh(caseGeo, caseMat)));

  // Raised titanium bezel lip
  const bezelShape = roundedRectShape(1.5, 1.92, 0.38);
  const holePath = new THREE.Path();
  const iw = 1.24;
  const ih = 1.66;
  const ir = 0.29;
  holePath.moveTo(-iw / 2 + ir, -ih / 2);
  holePath.lineTo(iw / 2 - ir, -ih / 2);
  holePath.quadraticCurveTo(iw / 2, -ih / 2, iw / 2, -ih / 2 + ir);
  holePath.lineTo(iw / 2, ih / 2 - ir);
  holePath.quadraticCurveTo(iw / 2, ih / 2, iw / 2 - ir, ih / 2);
  holePath.lineTo(-iw / 2 + ir, ih / 2);
  holePath.quadraticCurveTo(-iw / 2, ih / 2, -iw / 2, ih / 2 - ir);
  holePath.lineTo(-iw / 2, -ih / 2 + ir);
  holePath.quadraticCurveTo(-iw / 2, -ih / 2, -iw / 2 + ir, -ih / 2);
  bezelShape.holes.push(holePath);

  const bezelGeo = new THREE.ExtrudeGeometry(bezelShape, {
    depth: 0.07,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 3,
    curveSegments: 18
  });
  bezelGeo.center();
  const bezelMesh = new THREE.Mesh(bezelGeo, caseMat);
  bezelMesh.position.z = 0.258;
  group.add(freezeStaticMesh(bezelMesh));

  // Procedural OLED tactical dial texture
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');
  const dialTexture = new THREE.CanvasTexture(canvas);
  dialTexture.colorSpace = THREE.SRGBColorSpace;
  dialTexture.anisotropy = 4;

  let activeOpts = { ...opts };

  const drawDial = (timeSec: number) => {
    if (!ctx) return;
    const cw = canvas.width;
    const ch = canvas.height;
    const cx = cw / 2;
    const cy = ch / 2;

    const grad = ctx.createRadialGradient(cx, cy - 20, 20, cx, cy, 340);
    grad.addColorStop(0, '#141B25');
    grad.addColorStop(1, '#05070B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cw, ch);

    ctx.strokeStyle = 'rgba(138, 160, 184, 0.26)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 178, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI / 2;
      const major = i % 5 === 0;
      const r0 = major ? 150 : 162;
      const r1 = 176;
      ctx.strokeStyle = major ? activeOpts.accentColor : 'rgba(210, 224, 238, 0.32)';
      ctx.lineWidth = major ? 5 : 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx.stroke();
    }

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(timeSec * 0.08);
    ctx.setLineDash([14, 14]);
    ctx.strokeStyle = activeOpts.dialRingColor;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 0, 122, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#57D3F5';
    ctx.beginPath();
    ctx.arc(cx, cy - 220, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F6CE46';
    ctx.beginPath();
    ctx.arc(cx - 110, cy + 216, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#3BD693';
    ctx.beginPath();
    ctx.arc(cx + 110, cy + 216, 12, 0, Math.PI * 2);
    ctx.fill();

    const secAng = ((timeSec % 60) / 60) * Math.PI * 2 - Math.PI / 2;
    const minAng = ((10 + timeSec / 60) / 60) * Math.PI * 2 - Math.PI / 2;
    const hrAng = ((10 + 10 / 60) / 12) * Math.PI * 2 - Math.PI / 2;

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(hrAng) * 84, cy + Math.sin(hrAng) * 84);
    ctx.stroke();

    ctx.strokeStyle = '#E4ECF4';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(minAng) * 126, cy + Math.sin(minAng) * 126);
    ctx.stroke();

    ctx.strokeStyle = activeOpts.secondHandColor || activeOpts.accentColor || '#E57A35';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - Math.cos(secAng) * 24, cy - Math.sin(secAng) * 24);
    ctx.lineTo(cx + Math.cos(secAng) * 144, cy + Math.sin(secAng) * 144);
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = activeOpts.secondHandColor || activeOpts.accentColor || '#E57A35';
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.fill();

    dialTexture.needsUpdate = true;
  };
  drawDial(18);

  const screenShape = roundedRectShape(1.25, 1.67, 0.28);
  const screenGeo = new THREE.ShapeGeometry(screenShape, 18);
  const posAttr = screenGeo.attributes.position;
  const uvArr = new Float32Array(posAttr.count * 2);
  for (let i = 0; i < posAttr.count; i++) {
    uvArr[i * 2] = (posAttr.getX(i) + 1.25 / 2) / 1.25;
    uvArr[i * 2 + 1] = (posAttr.getY(i) + 1.67 / 2) / 1.67;
  }
  screenGeo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));

  const screenMat = new THREE.MeshStandardMaterial({
    map: dialTexture,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: dialTexture,
    emissiveIntensity: 0.72,
    roughness: 0.14,
    metalness: 0.08
  });
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.z = 0.272;
  group.add(freezeStaticMesh(screenMesh));

  // Sapphire clearcoat lens with subtle anti-reflective iridescence
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.14,
    roughness: 0.05,
    metalness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    iridescence: 0.24,
    iridescenceIOR: 1.4,
    iridescenceThicknessMinimum: 180,
    iridescenceThicknessMaximum: 380,
    reflectivity: 0.9
  });
  const glassMesh = new THREE.Mesh(screenGeo, glassMat);
  glassMesh.position.z = 0.292;
  group.add(freezeStaticMesh(glassMesh));

  // Side crown guard + fluted crown + anodized action button
  const guardMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.78, 0.26), caseMat);
  guardMesh.position.set(0.84, 0.06, 0);
  group.add(freezeStaticMesh(guardMesh));

  const orangeMat = new THREE.MeshStandardMaterial({
    color: opts.accentColor,
    metalness: 0.45,
    roughness: 0.3
  });
  const crownMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.16, 20), caseMat);
  crownMesh.rotation.z = Math.PI / 2;
  crownMesh.position.set(0.92, 0.24, 0.02);
  group.add(freezeStaticMesh(crownMesh));

  const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.018, 10, 20), orangeMat);
  crownRing.rotation.y = Math.PI / 2;
  crownRing.position.set(1.0, 0.24, 0.02);
  group.add(freezeStaticMesh(crownRing));

  const btnShape = roundedRectShape(0.1, 0.44, 0.04);
  const btnGeo = new THREE.ExtrudeGeometry(btnShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.015,
    bevelSegments: 2
  });
  btnGeo.center();
  const actionBtn = new THREE.Mesh(btnGeo, orangeMat);
  actionBtn.rotation.y = Math.PI / 2;
  actionBtn.position.set(-0.85, 0.05, 0.02);
  group.add(freezeStaticMesh(actionBtn));

  // Woven alpine loop band with matched physical fabric sheen (no chalky white wash)
  const bandColorObj = new THREE.Color(opts.bandColor);
  const bandMat = new THREE.MeshPhysicalMaterial({
    color: bandColorObj,
    metalness: 0.04,
    roughness: 0.84,
    sheen: 0.24,
    sheenRoughness: 0.72,
    sheenColor: bandColorObj.clone().lerp(new THREE.Color(0xffffff), 0.28)
  });

  const lugGeo = new THREE.BoxGeometry(0.92, 0.22, 0.2);
  const topLug = new THREE.Mesh(lugGeo, caseMat);
  topLug.position.set(0, 1.04, -0.02);
  group.add(freezeStaticMesh(topLug));
  const botLug = new THREE.Mesh(lugGeo, caseMat);
  botLug.position.set(0, -1.04, -0.02);
  group.add(freezeStaticMesh(botLug));

  const strapCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.06, -0.04),
    new THREE.Vector3(0, 1.38, -0.28),
    new THREE.Vector3(0, 1.24, -1.04),
    new THREE.Vector3(0, 0, -1.3),
    new THREE.Vector3(0, -1.24, -1.04),
    new THREE.Vector3(0, -1.38, -0.28),
    new THREE.Vector3(0, -1.06, -0.04)
  ]);

  const halfW = 0.42;
  const halfThick = 0.06;
  const profileSamples = 60;
  const outerPts: THREE.Vector2[] = [];
  const innerPts: THREE.Vector2[] = [];
  for (let i = 0; i <= profileSamples; i++) {
    const t = i / profileSamples;
    const p = strapCurve.getPoint(t);
    const tan = strapCurve.getTangent(t);
    const ny = tan.z;
    const nz = -tan.y;
    const nLen = Math.hypot(ny, nz) || 1;
    const uny = ny / nLen;
    const unz = nz / nLen;
    const ripple = Math.sin(t * Math.PI * 30) * 0.012;
    outerPts.push(new THREE.Vector2(p.z + unz * (halfThick + ripple), p.y + uny * (halfThick + ripple)));
    innerPts.push(new THREE.Vector2(p.z - unz * halfThick, p.y - uny * halfThick));
  }
  const strapShape = new THREE.Shape();
  strapShape.moveTo(outerPts[0].x, outerPts[0].y);
  for (let i = 1; i < outerPts.length; i++) strapShape.lineTo(outerPts[i].x, outerPts[i].y);
  for (let i = innerPts.length - 1; i >= 0; i--) strapShape.lineTo(innerPts[i].x, innerPts[i].y);
  strapShape.closePath();

  const strapGeo = new THREE.ExtrudeGeometry(strapShape, {
    depth: halfW * 2,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.018,
    bevelSegments: 2,
    curveSegments: 16
  });
  strapGeo.translate(0, 0, -halfW);
  strapGeo.rotateY(-Math.PI / 2);
  group.add(freezeStaticMesh(new THREE.Mesh(strapGeo, bandMat)));

  const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.14, 0.18), caseMat);
  clasp.position.set(0, 0, -1.32);
  group.add(freezeStaticMesh(clasp));

  return {
    group,
    canvas,
    ctx,
    dialTexture,
    drawDial,
    caseMat,
    bandMat,
    accentMat: orangeMat,
    setOpts: (next) => {
      activeOpts = { ...activeOpts, ...next };
      drawDial(18);
    }
  };
}

/** Grounded radial-gradient contact shadow plane (zero shadow-map render passes). */
export function createContactShadowMesh(width = 2.6, depth = 2.2, opacity = 0.52): THREE.Mesh {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
    g.addColorStop(0, `rgba(0, 0, 0, ${opacity})`);
    g.addColorStop(0.5, `rgba(0, 0, 0, ${opacity * 0.45})`);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
  );
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

export function disposeObjectTree(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if ('map' in m && m.map instanceof THREE.Texture) m.map.dispose();
        if ('emissiveMap' in m && m.emissiveMap instanceof THREE.Texture) m.emissiveMap.dispose();
        if ('normalMap' in m && m.normalMap instanceof THREE.Texture) m.normalMap.dispose();
        if ('roughnessMap' in m && m.roughnessMap instanceof THREE.Texture) m.roughnessMap.dispose();
        if ('metalnessMap' in m && m.metalnessMap instanceof THREE.Texture) m.metalnessMap.dispose();
        m.dispose();
      });
    }
  });
}
