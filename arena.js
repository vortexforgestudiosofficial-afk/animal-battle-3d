let activeTeam = 1;
let currentCat = Object.keys(CATEGORIES)[0];

function initUI() {
  const catRow = document.getElementById("catRow");
  Object.keys(CATEGORIES).forEach(cat => {
    const b = document.createElement("button");
    b.className = "catBtn" + (cat === currentCat ? " active" : "");
    b.textContent = cat;
    b.onclick = () => {
      currentCat = cat;
      document.querySelectorAll(".catBtn").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      renderGrid();
    };
    catRow.appendChild(b);
  });
  renderGrid();
}

function renderGrid() {
  const grid = document.getElementById("animalGrid");
  grid.innerHTML = "";
  CATEGORIES[currentCat].forEach(a => {
    const card = document.createElement("div");
    card.className = "aniCard";
    card.innerHTML = `<div class="aniName">${a.name}</div><div class="aniStat">HP ${a.hp} • ${a.ranged ? a.ranged.toUpperCase() : "MELEE"}</div>`;
    card.onclick = () => spawnBeast(activeTeam, a.id);
    grid.appendChild(card);
  });
}

window.selectTeam = function(t) {
  activeTeam = t;
  document.getElementById("btnT1").classList.toggle("active", t === 1);
  document.getElementById("btnT2").classList.toggle("active", t === 2);
};

window.toggleDrawer = function(mode) {
  document.getElementById("animalDrawer").classList.toggle("show", mode === "animals");
  document.getElementById("groundDrawer").classList.toggle("show", mode === "grounds");
  document.getElementById("tabAnimals").classList.toggle("open", mode === "animals");
  document.getElementById("tabGrounds").classList.toggle("open", mode === "grounds");
};

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xd6cfc7);
scene.fog = new THREE.FogExp2(0xd6cfc7, 0.009);

const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 220);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.78));
scene.add(new THREE.HemisphereLight(0xf8fafc, 0x475569, 0.9));
const sun = new THREE.DirectionalLight(0xfff7ed, 2.2);
sun.position.set(12, 26, 14);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -16; sun.shadow.camera.right = 16;
sun.shadow.camera.top = 16; sun.shadow.camera.bottom = -16;
scene.add(sun);
scene.add(new THREE.DirectionalLight(0x93c5fd, 0.85)).position.set(-14, 12, -12);

let yaw = 0.0, pitch = 0.72, dist = 24, lookY = -1.2;
let dragMode = null, p0 = { x: 0, y: 0 }, d0 = 0;

function updateCam() {
  camera.position.set(
    Math.sin(yaw) * Math.cos(pitch) * dist,
    Math.max(5, Math.sin(pitch) * dist),
    Math.cos(yaw) * Math.cos(pitch) * dist
  );
  camera.lookAt(0, lookY, 0);
}
updateCam();
window.resetCam = () => { yaw = 0.0; pitch = 0.72; dist = 24; lookY = -1.2; updateCam(); };

renderer.domElement.addEventListener("touchstart", e => {
  if (e.touches.length === 1) { dragMode = "rot"; p0 = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }
  else if (e.touches.length === 2) { dragMode = "zoom"; d0 = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); }
});
renderer.domElement.addEventListener("touchmove", e => {
  if (dragMode === "rot" && e.touches.length === 1) {
    yaw -= (e.touches[0].clientX - p0.x) * 0.008;
    pitch = Math.max(0.25, Math.min(1.32, pitch + (e.touches[0].clientY - p0.y) * 0.007));
    p0 = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    updateCam();
  } else if (dragMode === "zoom" && e.touches.length === 2) {
    const d1 = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    dist = Math.max(12, Math.min(42, dist - (d1 - d0) * 0.05));
    d0 = d1;
    updateCam();
  }
});
renderer.domElement.addEventListener("touchend", () => { dragMode = null; });

const islandGroup = new THREE.Group();
const topTex = makeTex(0x69b33a, 0x4d8c27, 240); topTex.repeat.set(3, 3);
const rockTex = makeTex(0x8d8275, 0x5c5349, 200); rockTex.repeat.set(4, 2);
const topMat = new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.8 });
const rockMat = new THREE.MeshStandardMaterial({ map: rockTex, roughness: 0.9 });

const topSlab = new THREE.Mesh(new THREE.BoxGeometry(18, 0.7, 18), topMat);
topSlab.position.y = -0.35; topSlab.receiveShadow = true; islandGroup.add(topSlab);

const underRock = new THREE.Mesh(new THREE.BoxGeometry(17.2, 2.2, 17.2), rockMat);
underRock.position.y = -1.75; underRock.castShadow = true; underRock.receiveShadow = true; islandGroup.add(underRock);

const boulderGeo = new THREE.DodecahedronGeometry(0.95, 0);
for (let i = -8.5; i <= 8.5; i += 2) {
  for (const ez of [-9.0, 9.0]) {
    const b = new THREE.Mesh(boulderGeo, rockMat);
    b.position.set(i + Math.sin(i) * 0.25, -0.45, ez);
    b.scale.set(1.2, 0.75, 0.85); b.castShadow = true; b.receiveShadow = true; islandGroup.add(b);
  }
  for (const ex of [-9.0, 9.0]) {
    const b = new THREE.Mesh(boulderGeo, rockMat);
    b.position.set(ex, -0.45, i + Math.cos(i) * 0.25);
    b.scale.set(0.85, 0.75, 1.2); b.castShadow = true; b.receiveShadow = true; islandGroup.add(b);
  }
}
scene.add(islandGroup);

const themes = {
  grass:    { sky: 0xd6cfc7, top: [0x69b33a, 0x4d8c27], rock: [0x8d8275, 0x5c5349] },
  jurassic: { sky: 0xcbe4d4, top: [0x3f9b4c, 0x266b32], rock: [0x6e6558, 0x474036] },
  devil:    { sky: 0x2b1d24, top: [0x2f2b33, 0xd9381e], rock: [0x1f1a21, 0x5c1910] },
  desert:   { sky: 0xead7b7, top: [0xd99b4e, 0xb87a32], rock: [0x9e6b3b, 0x6e4723] },
  atlantis: { sky: 0xb7dce8, top: [0x3b8ea5, 0x246a73], rock: [0x6b8e9b, 0x43616c] }
};

window.setGround = function(name, btn) {
  const th = themes[name];
  scene.background.setHex(th.sky); scene.fog.color.setHex(th.sky);
  topMat.map = makeTex(th.top[0], th.top[1], 220); topMat.map.repeat.set(3, 3); topMat.needsUpdate = true;
  rockMat.map = makeTex(th.rock[0], th.rock[1], 190); rockMat.map.repeat.set(4, 2); rockMat.needsUpdate = true;
  document.querySelectorAll(".gBtn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
};

let units = [], shots = [], sparks = [], battleActive = false;

function addSpark(pos, color) {
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), new THREE.MeshBasicMaterial({ color }));
    m.position.copy(pos); m.position.y += 1.4;
    scene.add(m);
    sparks.push({ m, vx: (Math.random() - 0.5) * 0.24, vy: 0.12 + Math.random() * 0.16, vz: (Math.random() - 0.5) * 0.24, life: 18 });
  }
}

function spawnBeast(team, id) {
  const cfg = ALL_ANIMALS[id] || ALL_ANIMALS.trex;
  const { root, anim, hpBar, bodyMat } = buildAnimalMesh(team, cfg);
  root.position.set(
    team === 1 ? -5.8 + (Math.random() - 0.5) * 2.4 : 5.8 + (Math.random() - 0.5) * 2.4,
    0,
    (Math.random() - 0.5) * 12
  );
  scene.add(root);
  units.push({ team, cfg, root, anim, hpBar, bodyMat, maxHp: cfg.hp, hp: cfg.hp, cd: 0, flash: 0 });
  updateHud();
}

window.clearAll = () => {
  units.forEach(u => scene.remove(u.root));
  shots.forEach(s => scene.remove(s.m));
  sparks.forEach(p => scene.remove(p.m));
  units = []; shots = []; sparks = [];
  updateHud();
};

window.demoBattle = () => {
  clearAll();
  ["trex", "firedrag", "lion", "mammoth", "croc", "griffin"].forEach(id => spawnBeast(1, id));
  ["rhino", "icedrag", "kong", "tricera", "golem", "fenrir"].forEach(id => spawnBeast(2, id));
};

window.toggleBattle = () => {
  battleActive = !battleActive;
  const btn = document.getElementById("startBtn");
  btn.textContent = battleActive ? "PAUSE" : "START";
  btn.classList.toggle("running", battleActive);
};

function updateHud() {
  const c1 = units.filter(u => u.team === 1 && u.hp > 0).length;
  const c2 = units.filter(u => u.team === 2 && u.hp > 0).length;
  document.getElementById("counts").textContent = `Team 1: ${c1} | Team 2: ${c2}`;
}

function loop(t = 0) {
  requestAnimationFrame(loop);

  for (const u of units) {
    if (u.hp <= 0) continue;
    u.hpBar.lookAt(camera.position);
    u.hpBar.scale.x = Math.max(0.01, u.hp / u.maxHp);

    if (u.flash > 0) {
      u.flash--;
      u.bodyMat.emissive.setHex(u.flash > 0 ? 0xffffff : 0x000000);
      u.bodyMat.emissiveIntensity = u.flash > 0 ? 0.55 : 0;
    }

    if (u.anim.wings.length === 2) {
      const fl = Math.sin(t * 0.016) * 0.42;
      u.anim.wings[0].rotation.z = fl; u.anim.wings[1].rotation.z = -fl;
      u.root.position.y = 0.25 + Math.sin(t * 0.01) * 0.15;
    }

    if (!battleActive) continue;
    if (u.cd > 0) u.cd--;

    let best = null, minD = 999;
    for (const o of units) {
      if (o.team !== u.team && o.hp > 0) {
        const d = u.root.position.distanceTo(o.root.position);
        if (d < minD) { minD = d; best = o; }
      }
    }

    if (best) {
      const dx = best.root.position.x - u.root.position.x, dz = best.root.position.z - u.root.position.z;
      u.root.rotation.y = Math.atan2(dx, dz);

      if (minD > u.cfg.rng) {
        u.root.position.x += (dx / minD) * u.cfg.spd;
        u.root.position.z += (dz / minD) * u.cfg.spd;
        const sw = Math.sin(t * 0.016) * 0.45;
        u.anim.legs.forEach((l, i) => { l.rotation.x = i % 2 === 0 ? sw : -sw; });
      } else {
        if (u.anim.jaw) u.anim.jaw.rotation.x = Math.abs(Math.sin(t * 0.025)) * 0.45;
        if (u.anim.arms.length === 2) {
          const sl = Math.sin(t * 0.025) * 0.7;
          u.anim.arms[0].rotation.x = -0.3 + sl; u.anim.arms[1].rotation.x = -0.3 - sl;
        }
        if (u.cfg.ranged && u.cd === 0) {
          const colMap = { fire: 0xff6b00, ice: 0x38bdf8, bolt: 0xfef08a, venom: 0x4ade80 };
          const col = colMap[u.cfg.ranged] || 0xff9500;
          const m = new THREE.Mesh(new THREE.SphereGeometry(0.32), new THREE.MeshBasicMaterial({ color: col }));
          m.position.copy(u.root.position).add(new THREE.Vector3(0, 2.2, 0)); scene.add(m);
          shots.push({ m, team: u.team, col, vx: (dx / minD) * 0.28, vz: (dz / minD) * 0.28, life: 55 });
          u.cd = 42;
        } else if (!u.cfg.ranged) {
          best.hp -= u.cfg.dmg;
          if (Math.random() < 0.14) { best.flash = 4; addSpark(best.root.position, 0xfef08a); }
        }
      }
    }

    u.root.position.x = Math.max(-7.8, Math.min(7.8, u.root.position.x));
    u.root.position.z = Math.max(-7.8, Math.min(7.8, u.root.position.z));
  }

  if (battleActive) {
    shots = shots.filter(s => {
      s.m.position.x += s.vx; s.m.position.z += s.vz; s.life--;
      for (const u of units) {
        if (u.team !== s.team && u.hp > 0 && u.root.position.distanceTo(s.m.position) < 2.2) {
          u.hp -= 26; u.flash = 6; addSpark(u.root.position, s.col);
          scene.remove(s.m); return false;
        }
      }
      if (s.life <= 0) { scene.remove(s.m); return false; }
      return true;
    });
  }

  sparks = sparks.filter(p => {
    p.m.position.x += p.vx; p.m.position.y += p.vy; p.m.position.z += p.vz; p.vy -= 0.015; p.life--;
    if (p.life <= 0) { scene.remove(p.m); return false; }
    return true;
  });

  const before = units.length;
  units = units.filter(u => {
    if (u.hp <= 0) { addSpark(u.root.position, 0xef4444); scene.remove(u.root); return false; }
    return true;
  });
  if (units.length !== before) updateHud();

  renderer.render(scene, camera);
}

initUI();
demoBattle();
loop();
