function makeTex(baseHex, spotHex, count = 160) {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#" + baseHex.toString(16).padStart(6, "0");
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = "#" + spotHex.toString(16).padStart(6, "0");
  for (let i = 0; i < count; i++) {
    const x = ((Math.sin(i * 91.7) * 0.5) + 0.5) * 256;
    const y = ((Math.cos(i * 47.3) * 0.5) + 0.5) * 256;
    ctx.beginPath();
    ctx.arc(x, y, 3 + (i % 8), 0, Math.PI * 2);
    ctx.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function part(geo, mat, pos, rot = [0, 0, 0], scale = [1, 1, 1]) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(...pos);
  m.rotation.set(...rot);
  m.scale.set(...scale);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function addEyes(parent, x, y, z, col = 0xffeb3b) {
  const mat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 2.2 });
  const g = new THREE.SphereGeometry(0.11, 10, 10);
  parent.add(part(g, mat, [-x, y, z]), part(g, mat, [x, y, z]));
}

function buildAnimalMesh(team, cfg) {
  const root = new THREE.Group();
  const anim = { legs: [], arms: [], wings: [], jaw: null };

  const bodyMat = new THREE.MeshStandardMaterial({
    map: makeTex(cfg.c1, cfg.c2, 150),
    roughness: 0.36,
    metalness: cfg.armor ? 0.45 : 0.14
  });
  const bellyMat = new THREE.MeshStandardMaterial({ color: cfg.belly, roughness: 0.5 });
  const hornMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.15 });
  const glowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf97316, emissiveIntensity: 1.6 });

  if (cfg.body === "biped") {
    // Sculpted torso, chest, hip & long tail
    root.add(part(new THREE.SphereGeometry(0.96, 16, 14), bodyMat, [0, 1.52, -0.08], [0.22, 0, 0], [0.9, 0.96, 1.42]));
    root.add(part(new THREE.SphereGeometry(0.74, 14, 12), bellyMat, [0, 1.3, 0.14], [0.22, 0, 0], [0.76, 0.72, 1.15]));
    root.add(part(new THREE.ConeGeometry(0.5, 2.1, 12), bodyMat, [0, 1.45, -1.7], [-Math.PI / 2 + 0.15, 0, 0]));
    root.add(part(new THREE.ConeGeometry(0.28, 1.2, 10), bodyMat, [0, 1.55, -2.85], [-Math.PI / 2 + 0.22, 0, 0]));

    if (cfg.spines) {
      for (let i = -2; i <= 2; i++) {
        root.add(part(new THREE.ConeGeometry(0.16, 0.75 - Math.abs(i) * 0.08, 6), glowMat, [0, 2.38, i * 0.38], [-0.2, 0, 0]));
      }
    }
    if (cfg.crests) {
      root.add(part(new THREE.ConeGeometry(0.16, 0.65, 6), hornMat, [-0.28, 2.75, 0.95], [0.3, 0, 0.25]));
      root.add(part(new THREE.ConeGeometry(0.16, 0.65, 6), hornMat, [0.28, 2.75, 0.95], [0.3, 0, -0.25]));
    }

    const head = new THREE.Group();
    head.position.set(0, 2.36, 1.02);
    head.add(part(new THREE.BoxGeometry(0.84, 0.58, 1.32), bodyMat, [0, 0.16, 0.25]));
    head.add(part(new THREE.BoxGeometry(0.68, 0.34, 0.75), bodyMat, [0, 0.08, 0.92]));
    addEyes(head, 0.35, 0.26, 0.38);
    const jaw = part(new THREE.BoxGeometry(0.66, 0.22, 1.1), bellyMat, [0, -0.2, 0.22]);
    head.add(jaw);
    anim.jaw = jaw;
    root.add(head);

    if (cfg.wings) {
      const wingMat = new THREE.MeshStandardMaterial({ color: cfg.belly, emissive: cfg.c1, emissiveIntensity: 0.4, side: THREE.DoubleSide });
      const wL = new THREE.Group(); wL.position.set(-0.45, 2.1, 0.12);
      wL.add(part(new THREE.BoxGeometry(2.45, 0.08, 1.25), wingMat, [-1.22, 0, -0.1], [0, 0.15, 0.15]));
      wL.add(part(new THREE.ConeGeometry(0.14, 0.75, 6), hornMat, [-2.35, 0.12, 0.45], [Math.PI / 2, 0, 0.4]));
      const wR = new THREE.Group(); wR.position.set(0.45, 2.1, 0.12);
      wR.add(part(new THREE.BoxGeometry(2.45, 0.08, 1.25), wingMat, [1.22, 0, -0.1], [0, -0.15, -0.15]));
      wR.add(part(new THREE.ConeGeometry(0.14, 0.75, 6), hornMat, [2.35, 0.12, 0.45], [Math.PI / 2, 0, -0.4]));
      root.add(wL, wR);
      anim.wings.push(wL, wR);
    } else {
      anim.arms.push(part(new THREE.CylinderGeometry(0.12, 0.1, 0.38, 8), bodyMat, [-0.56, 1.6, 0.74], [0.6, 0, 0.2]));
      anim.arms.push(part(new THREE.CylinderGeometry(0.12, 0.1, 0.38, 8), bodyMat, [0.56, 1.6, 0.74], [0.6, 0, -0.2]));
      anim.arms.forEach(a => root.add(a));
    }

    for (const lx of [-0.52, 0.52]) {
      const legGroup = new THREE.Group();
      legGroup.position.set(lx, 0.85, -0.1);
      legGroup.add(part(new THREE.CylinderGeometry(0.28, 0.22, 0.9, 10), bodyMat, [0, -0.2, 0]));
      legGroup.add(part(new THREE.BoxGeometry(0.42, 0.22, 0.56), hornMat, [0, -0.72, 0.08]));
      root.add(legGroup);
      anim.legs.push(legGroup);
    }
  } else if (cfg.body === "ape") {
    root.add(part(new THREE.SphereGeometry(1.04, 16, 14), bodyMat, [0, 1.56, 0], [0.22, 0, 0], [1.18, 1.06, 0.98]));
    root.add(part(new THREE.SphereGeometry(0.76, 14, 12), bellyMat, [0, 1.54, 0.36], [0.22, 0, 0], [0.92, 0.82, 0.62]));
    root.add(part(new THREE.SphereGeometry(0.54, 14, 12), bodyMat, [0, 2.42, 0.42]));
    root.add(part(new THREE.BoxGeometry(0.58, 0.36, 0.42), bellyMat, [0, 2.34, 0.78]));
    addEyes(root, 0.22, 2.48, 0.84, 0x67e8f9);

    if (cfg.horn === 2) {
      root.add(part(new THREE.ConeGeometry(0.15, 0.78, 8), hornMat, [-0.48, 2.75, 0.45], [0.2, 0, 0.55]));
      root.add(part(new THREE.ConeGeometry(0.15, 0.78, 8), hornMat, [0.48, 2.75, 0.45], [0.2, 0, -0.55]));
    }
    if (cfg.armor) {
      root.add(part(new THREE.BoxGeometry(1.45, 0.42, 1.15), hornMat, [0, 2.05, 0.05], [0.15, 0, 0]));
    }

    const aL = new THREE.Group(); aL.position.set(-1.18, 1.75, 0.2);
    aL.add(part(new THREE.CylinderGeometry(0.32, 0.26, 1.35, 10), bodyMat, [0, -0.55, 0.1], [-0.2, 0, 0.15]));
    aL.add(part(new THREE.SphereGeometry(0.34, 10, 10), bellyMat, [0, -1.22, 0.22]));
    const aR = new THREE.Group(); aR.position.set(1.18, 1.75, 0.2);
    aR.add(part(new THREE.CylinderGeometry(0.32, 0.26, 1.35, 10), bodyMat, [0, -0.55, 0.1], [-0.2, 0, -0.15]));
    aR.add(part(new THREE.SphereGeometry(0.34, 10, 10), bellyMat, [0, -1.22, 0.22]));
    root.add(aL, aR);
    anim.arms.push(aL, aR);

    for (const lx of [-0.52, 0.52]) {
      const l = part(new THREE.CylinderGeometry(0.28, 0.24, 0.75, 10), bodyMat, [lx, 0.58, -0.1]);
      root.add(l); anim.legs.push(l);
    }
  } else {
    const isCroc = cfg.body === "croc";
    const len = isCroc ? 1.9 : 1.38;
    root.add(part(new THREE.CylinderGeometry(0.66, 0.62, len, 12), bodyMat, [0, isCroc ? 0.72 : 1.25, 0], [Math.PI / 2, 0, 0]));
    if (cfg.mane) {
      root.add(part(new THREE.SphereGeometry(0.78, 14, 12), new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.82 }), [0, 1.56, 0.82]));
    }
    if (cfg.armor) {
      root.add(part(new THREE.SphereGeometry(0.98, 14, 10), hornMat, [0, 1.48, 0], [0, 0, 0], [1.12, 0.68, 1.38]));
    }
    if (cfg.spines) {
      for (let i = -2; i <= 2; i++) {
        root.add(part(new THREE.ConeGeometry(0.14, 0.52, 6), glowMat, [0, (isCroc ? 1.3 : 1.95), i * 0.4]));
      }
    }
    root.add(part(new THREE.BoxGeometry(0.74, 0.56, isCroc ? 1.35 : 0.96), bodyMat, [0, isCroc ? 0.85 : 1.55, isCroc ? 1.3 : 1.15]));
    addEyes(root, 0.28, isCroc ? 1.02 : 1.68, isCroc ? 1.6 : 1.45);

    if (cfg.horn === 1 || cfg.horn === 3) {
      root.add(part(new THREE.ConeGeometry(0.18, 1.05, 8), hornMat, [0, 1.55, 1.88], [Math.PI / 2 - 0.2, 0, 0]));
      if (cfg.horn === 3) {
        root.add(part(new THREE.BoxGeometry(1.18, 0.98, 0.16), bellyMat, [0, 1.85, 0.75], [-0.35, 0, 0]));
        root.add(part(new THREE.ConeGeometry(0.13, 0.75, 8), hornMat, [-0.42, 1.75, 1.55], [Math.PI / 2 - 0.1, 0, 0]));
        root.add(part(new THREE.ConeGeometry(0.13, 0.75, 8), hornMat, [0.42, 1.75, 1.55], [Math.PI / 2 - 0.1, 0, 0]));
      }
    }
    if (cfg.tusks) {
      root.add(part(new THREE.ConeGeometry(0.13, 1.1, 8), hornMat, [-0.46, 1.25, 1.62], [0.65, 0, 0.2]));
      root.add(part(new THREE.ConeGeometry(0.13, 1.1, 8), hornMat, [0.46, 1.25, 1.62], [0.65, 0, -0.2]));
    }
    if (cfg.wings) {
      const wingMat = new THREE.MeshStandardMaterial({ color: cfg.belly, emissive: cfg.c1, emissiveIntensity: 0.35, side: THREE.DoubleSide });
      const wL = new THREE.Group(); wL.position.set(-0.55, 1.85, 0.1);
      wL.add(part(new THREE.BoxGeometry(2.2, 0.08, 1.1), wingMat, [-1.1, 0, 0], [0, 0, 0.15]));
      const wR = new THREE.Group(); wR.position.set(0.55, 1.85, 0.1);
      wR.add(part(new THREE.BoxGeometry(2.2, 0.08, 1.1), wingMat, [1.1, 0, 0], [0, 0, -0.15]));
      root.add(wL, wR);
      anim.wings.push(wL, wR);
    }

    root.add(part(new THREE.ConeGeometry(0.26, 1.35, 8), bodyMat, [0, isCroc ? 0.72 : 1.25, -1.42], [-Math.PI / 2 + 0.2, 0, 0]));

    for (const [lx, lz] of [[-0.5, 0.65], [0.5, 0.65], [-0.5, -0.65], [0.5, -0.65]]) {
      const l = part(new THREE.CylinderGeometry(0.2, 0.18, isCroc ? 0.36 : 0.68, 8), bodyMat, [lx, isCroc ? 0.32 : 0.55, lz]);
      root.add(l); anim.legs.push(l);
    }
  }

  const badge = new THREE.Mesh(
    new THREE.RingGeometry(1.05, 1.28, 24),
    new THREE.MeshBasicMaterial({ color: team === 1 ? 0xef4444 : 0x0ea5e9, side: THREE.DoubleSide })
  );
  badge.rotation.x = -Math.PI / 2; badge.position.y = 0.02; root.add(badge);

  const hpBar = new THREE.Mesh(
    new THREE.PlaneGeometry(1.55, 0.16),
    new THREE.MeshBasicMaterial({ color: 0x22c55e, side: THREE.DoubleSide })
  );
  hpBar.position.set(0, 3.35, 0); root.add(hpBar);

  root.scale.setScalar(cfg.scale);
  return { root, anim, hpBar, bodyMat };
}
