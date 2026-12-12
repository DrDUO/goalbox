/* Short names: T = all teams, P = players on the pitch, S = saved season,
   me/opp = your team and the opponent, owner = ball carrier, ctl = player you control. */

/* ===== TEAMS AND COMPETITIONS ===== */
const T = [
  {
    n: "Arsenal",
    c: "#d7141f",
    s: "#ffffff",
    h: "#ffffff",
    p: "Raya,Saliba,Gabriel,Rice,Ødegaard,Saka,Gyökeres,Eze",
  },
  {
    n: "Real Madrid",
    c: "#f4f4f4",
    s: "#f4f4f4",
    h: "#f4f4f4",
    p: "Courtois,Huijsen,Alexander-Arnold,Bellingham,Valverde,Vinícius Jr,Mbappé,Rodrygo",
  },
  {
    n: "Paris SG",
    c: "#0a1f4d",
    s: "#0a1f4d",
    h: "#0a1f4d",
    st: "#c8102e",
    p: "Safonov,Hakimi,Marquinhos,Nuno Mendes,Vitinha,João Neves,Dembélé,Kvaratskhelia",
  },
  {
    n: "Bayern Munich",
    c: "#c4001a",
    s: "#c4001a",
    h: "#c4001a",
    p: "Neuer,Upamecano,Kimmich,Musiala,Olise,Díaz,Kane,Davies",
  },
];
[89, 89, 91, 90].forEach((r, i) => (T[i].r = r));
const POOL =
  "Adeyemi,Moreau,Rossi,Silva,Keller,Navarro,Bright,Costa,Diallo,Weber,Marino,Ortega,Hayes,Laurent,Okafor,Ricci,Santos,Brandt,Vidal,Mensah,Fontaine,Greco,Novak,Reyes".split(
    ",",
  );
const idOf = (str) =>
  str.split(",").map((e) => {
    const [n, c, r] = e.split(":");
    let i = T.findIndex((t) => t.n == n);
    if (i < 0) {
      i = T.length;
      T.push({
        n,
        c: "#" + c,
        s: "#" + c,
        h: "#" + c,
        r: +r || 80,
        p: Array.from({ length: 8 }, (_, k) => POOL[(i * 5 + k * 7) % 24]).join(),
      });
    }
    return i;
  });
const COMPS = [
  [
    "Premier League",
    1,
    "Arsenal,Liverpool:b50d26:88,Man City:6cabdd:89,Man United:da291c:83,Chelsea:034694:85,Tottenham:f4f4f4:81,Newcastle:222222:82,Aston Villa:670e36:84",
  ],
  [
    "La Liga",
    1,
    "Real Madrid,Barcelona:a50044:90,Atlético Madrid:cb3524:86,Athletic Club:ee2523:82,Real Sociedad:0067b1:80,Villarreal:ffdd00:82,Real Betis:00954c:81,Sevilla:f4f4f4:78",
  ],
  [
    "Serie A",
    1,
    "Inter:010e80:88,AC Milan:fb090b:84,Juventus:222222:84,Napoli:12a0d7:86,Roma:8e1f2f:83,Lazio:87d8f7:80,Atalanta:1e71b8:83,Fiorentina:482e92:79",
  ],
  [
    "Ligue 1",
    1,
    "Paris SG,Marseille:2faee0:83,Monaco:e51b22:82,Lyon:f4f4f4:82,Lille:e01e13:81,Lens:ffdd00:81,Rennes:c8102e:79,Strasbourg:009fe3:79",
  ],
  [
    "Bundesliga",
    1,
    "Bayern Munich,Dortmund:ffdd00:85,Leverkusen:e32221:85,RB Leipzig:f4f4f4:83,Frankfurt:222222:81,Stuttgart:f4f4f4:82,Freiburg:e2001a:79,Mönchengladbach:111111:77",
  ],
  [
    "Champions League",
    0,
    "Arsenal,Real Madrid,Paris SG,Bayern Munich,Barcelona,Inter,Liverpool,Man City",
  ],
  [
    "World Cup",
    0,
    "Argentina:75aadb:91,France:0a2a6b:91,Spain:c60b1e:91,England:f4f4f4:89,Brazil:ffdd00:88,Portugal:9b111e:88,Morocco:c1272d:85,Nigeria:008751:83",
  ],
  [
    "Africa Cup of Nations",
    0,
    "Nigeria,Morocco,Senegal:f4f4f4:85,Egypt:ce1126:82,Ivory Coast:ff8200:83,Algeria:f4f4f4:82,Cameroon:007a5e:80,Ghana:f4f4f4:79",
  ],
].map(([n, l, t]) => ({ n, l, t: idOf(t) }));
[
  "Brighton:0057b8:81,Everton:003399:79,Fulham:f4f4f4:79,Crystal Palace:1b458f:81",
  "Celta Vigo:8ac3ee:78,Valencia:f4f4f4:78,Osasuna:d91a21:77,Getafe:005999:76",
  "Bologna:1a2f48:81,Torino:8a1e03:77,Udinese:222222:76,Genoa:a6192e:76",
  "Brest:e30613:78,Toulouse:5a2d81:78,Nice:cc0000:78,Lorient:ff6a00:76",
  "Werder Bremen:009655:77,Hoffenheim:1961b5:79,Mainz:c3141e:78,Augsburg:ba3733:77",
  "Atlético Madrid,Napoli,Dortmund,Juventus,Porto:00428c:84,Benfica:e30613:83,Ajax:d2122e:79,Chelsea",
  "Germany:f4f4f4:88,Netherlands:ff6a00:87,Belgium:e30613:84,Croatia:d10000:84,Uruguay:75aadb:84,Japan:001f5b:82,USA:f4f4f4:80,Senegal",
  "South Africa:ffdd00:78,Mali:ffdd00:79,Tunisia:e70013:78,DR Congo:007fff:79,Burkina Faso:009e49:77,Zambia:198a00:75,Cape Verde:003893:76,Angola:cc092f:75",
].forEach((x, i) => COMPS[i].t.push(...idOf(x)));
T.forEach((t, i) => {
  const a = t.p.split(",");
  for (let k = 0; a.length < 18; k++) {
    const n = POOL[(k * 7 + i * 3) % 24];
    if (!a.includes(n)) a.push(n);
  }
  t.p = a.join();
});

for (const t of T) {
  const q = SQ[t.n];
  if (q) [t.r, t.p, t.num, t.ov] = q;
}
const logo = (n) => (LOGO[n] ? `<img class="crest" src="${LOGO[n]}" alt="">` : "");
const $ = (i) => document.getElementById(i),
  R = Math.random,
  V = THREE;
let mode = matchMedia("(pointer:coarse)").matches ? "touch" : "keys",
  voice = true,
  me = 0,
  pick = [...Array(11).keys()],
  opp,
  round = 0,
  other;
let live = false,
  P = [],
  ctl,
  score,
  time,
  owner = null,
  wait = 0,
  subs;

/* ===== 3D SCENE ===== */
const ren = new V.WebGLRenderer({ antialias: true });
ren.setPixelRatio(Math.min(devicePixelRatio, 2));
ren.shadowMap.enabled = true;
document.body.prepend(ren.domElement);
const sc = new V.Scene();
sc.background = new V.Color("#07111f");
const cam = new V.PerspectiveCamera(42, 1, 1, 300);
function size() {
  ren.setSize(innerWidth, innerHeight);
  cam.aspect = innerWidth / innerHeight;
  cam.fov = cam.aspect < 1 ? 65 : 42;
  cam.updateProjectionMatrix();
}
onresize = size;
size();
const hemi = new V.HemisphereLight(0xdde8ff, 0x223311, 0.75);
sc.add(hemi);
const sun = new V.DirectionalLight(0xffffff, 0.7);
sun.position.set(20, 50, 25);
sun.castShadow = true;
Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 30, bottom: -30 });
sun.shadow.mapSize.set(2048, 2048);
sc.add(sun);

function tex(w, h, f) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  f(c.getContext("2d"));
  return new V.CanvasTexture(c);
}
const mat = (c) => new V.MeshStandardMaterial({ color: c, roughness: 0.8 });
function add(g, m, x, y, z, par = sc) {
  const o = new V.Mesh(g, m);
  o.position.set(x, y, z);
  o.castShadow = true;
  par.add(o);
  return o;
}

/* ===== PITCH AND STADIUM ===== */
const grass = tex(1320, 920, (g) => {
  for (let i = 0; i < 12; i++) {
    g.fillStyle = i % 2 ? "#477f24" : "#589a2c";
    g.fillRect(i * 110, 0, 110, 920);
  }
  for (let i = 0; i < 20000; i++) {
    g.fillStyle = R() < 0.5 ? "#0002" : "#fff1";
    g.fillRect(R() * 1320, R() * 920, 2, 4);
  }
  g.strokeStyle = "#fff";
  g.lineWidth = 4;
  g.strokeRect(60, 60, 1200, 800);
  g.beginPath();
  g.moveTo(660, 60);
  g.lineTo(660, 860);
  g.stroke();
  g.beginPath();
  g.arc(660, 460, 110, 0, 7);
  g.stroke();
  for (const [x, d] of [
    [60, 1],
    [1260, -1],
  ]) {
    g.beginPath();
    g.arc(x + d * 150, 460, 3, 0, 7);
    g.stroke();
    g.beginPath();
    g.arc(x + d * 150, 460, 100, d > 0 ? -1.05 : 2.09, d > 0 ? 1.05 : 4.19);
    g.stroke();
    g.strokeRect(x, 230, d * 200, 460);
    g.strokeRect(x, 340, d * 80, 240);
  }
});
grass.anisotropy = 8;
ren.shadowMap.type = V.PCFSoftShadowMap;
const pitch = add(new V.PlaneGeometry(66, 46), new V.MeshStandardMaterial({ map: grass }), 0, 0, 0);
pitch.rotation.x = -Math.PI / 2;
pitch.receiveShadow = true;
for (const x of [-30, 30]) {
  const w = mat("#fff"),
    d = Math.sign(x);
  for (const z of [-4, 4]) add(new V.CylinderGeometry(0.12, 0.12, 3), w, x, 1.5, z);
  add(new V.BoxGeometry(0.24, 0.24, 8.2), w, x, 3, 0);
  const nt = tex(32, 32, (g) => {
    g.strokeStyle = "#fffc";
    g.lineWidth = 2;
    g.strokeRect(0, 0, 32, 32);
  });
  nt.wrapS = nt.wrapT = V.RepeatWrapping;
  nt.repeat.set(14, 8);
  const nm = new V.MeshBasicMaterial({
      map: nt,
      transparent: true,
      side: V.DoubleSide,
      depthWrite: false,
    }),
    no = new V.MeshBasicMaterial({ visible: false });
  add(
    new V.BoxGeometry(2, 3, 8),
    [0, 1, 2, 3, 4, 5].map((i) => (i == (d < 0 ? 0 : 1) || i == 3 ? no : nm)),
    x + d,
    1.5,
    0,
  ).castShadow = false;
  for (const z of [-20, 20]) {
    add(new V.CylinderGeometry(0.05, 0.05, 1.6), w, x, 0.8, z);
    add(new V.BoxGeometry(0.6, 0.4, 0.03), mat("#ff9a2e"), x - d * 0.3, 1.4, z);
  }
}
sc.fog = new V.Fog("#07111f", 100, 240);
add(new V.PlaneGeometry(220, 220), mat("#0b1220"), 0, -0.05, 0).rotation.x = -Math.PI / 2;
const crowds = [],
  dum = new V.Object3D(),
  col = new V.Color(),
  any = (a) => a[(R() * a.length) | 0];
/* ===== DYNAMIC PERIMETER BOARDS =====
         Four LED panels share one canvas. Each panel swaps to its next advert every few seconds. */
const ADS = [
  { text: "DUO Solutions", bg: "#0b3d91", icon: "duo" },
  { text: "GeoVentra", bg: "#0f5132", icon: "globe" },
  { text: "Allexama", bg: "#5b2a86", icon: "triangle" },
  { text: "Visora", bg: "#1d4ed8", icon: "eye" },
  { text: "Talkora", bg: "#d9480f", icon: "bubble" },
  { text: "LearnCast", bg: "#a61e4d", icon: "play" },
  {
    text: "Taking the world of innovation to greater heights",
    bg: "#14183a",
    icon: "star",
    size: 30,
  },
  { text: "GOALBOX", bg: "#19a9b0", icon: "ball" },
  { text: "GOAL!", bg: "#0b1226", icon: "goal" },
];
const PANELS = 4,
  PANEL_W = 1024,
  AD_H = 54,
  SLOT_SECONDS = 4.5,
  WIPE_SECONDS = 0.6;

function drawIcon(g, kind, x, y) {
  g.save();
  g.translate(x, y);
  g.strokeStyle = g.fillStyle = "#fff";
  g.lineWidth = 3;
  const circle = (cx, r, fill) => {
    g.beginPath();
    g.arc(cx, 0, r, 0, 7);
    fill ? g.fill() : g.stroke();
  };
  if (kind === "duo") circle(-8, 13), circle(8, 13);
  if (kind === "globe") {
    circle(0, 16);
    g.beginPath();
    g.ellipse(0, 0, 7, 16, 0, 0, 7);
    g.moveTo(-16, 0);
    g.lineTo(16, 0);
    g.stroke();
  }
  if (kind === "triangle") {
    g.beginPath();
    g.moveTo(0, -17);
    g.lineTo(17, 14);
    g.lineTo(-17, 14);
    g.closePath();
    g.stroke();
  }
  if (kind === "eye") {
    g.beginPath();
    g.ellipse(0, 0, 20, 11, 0, 0, 7);
    g.stroke();
    circle(0, 6, true);
  }
  if (kind === "bubble") {
    g.strokeRect(-17, -13, 34, 22);
    g.beginPath();
    g.moveTo(-6, 9);
    g.lineTo(-10, 18);
    g.lineTo(2, 9);
    g.stroke();
  }
  if (kind === "play") {
    circle(0, 17);
    g.beginPath();
    g.moveTo(-5, -9);
    g.lineTo(9, 0);
    g.lineTo(-5, 9);
    g.fill();
  }
  if (kind === "star") {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 7 : 17,
        a = (i * Math.PI) / 5 - Math.PI / 2;
      g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    g.fill();
  }
  if (kind === "ball") {
    circle(0, 17);
    g.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      g.lineTo(Math.cos(a) * 8, Math.sin(a) * 8);
    }
    g.closePath();
    g.fill();
  }
  if (kind === "goal") {
    g.strokeRect(-24, -16, 48, 32);
    g.lineWidth = 1;
    for (let i = -16; i <= 16; i += 8) g.moveTo(-24, i), g.lineTo(24, i);
    for (let i = -16; i <= 16; i += 8) g.moveTo(i, -16), g.lineTo(i, 16);
    g.stroke();
    circle(8, 6, true);
  }
  g.restore();
}

function renderAd(ad) {
  const c = document.createElement("canvas");
  c.width = PANEL_W;
  c.height = AD_H;
  const g = c.getContext("2d");
  g.fillStyle = ad.bg;
  g.fillRect(0, 0, PANEL_W, AD_H);
  g.fillStyle = "#ffffff26";
  g.fillRect(0, 0, PANEL_W, 4);
  g.fillRect(0, AD_H - 4, PANEL_W, 4);
  drawIcon(g, ad.icon, 70, AD_H / 2);
  g.fillStyle = "#fff";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `800 ${ad.size || 38}px "Saira Condensed", Arial, sans-serif`;
  g.fillText(ad.text, 560, AD_H / 2 + 2, 860);
  return c;
}

let adSlides = ADS.map(renderAd);
const adCanvas = document.createElement("canvas");
adCanvas.width = PANEL_W * PANELS;
adCanvas.height = AD_H;
const adContext = adCanvas.getContext("2d"),
  adState = [],
  ad = new V.CanvasTexture(adCanvas);
ad.generateMipmaps = false;
ad.minFilter = V.LinearFilter;
document.fonts?.ready.then(() => {
  adSlides = ADS.map(renderAd);
  adState.length = 0;
});

/** Redraws only the panels whose picture changed, so idle frames cost nothing. */
function updateAds(seconds) {
  let changed = false;
  for (let panel = 0; panel < PANELS; panel++) {
    const progress = seconds / SLOT_SECONDS + panel * 0.37,
      slot = Math.floor(progress),
      wipeStart = 1 - WIPE_SECONDS / SLOT_SECONDS,
      wipe = Math.max(0, (progress % 1) - wipeStart) / (1 - wipeStart),
      key = `${slot}:${Math.round(wipe * 30)}`;
    if (adState[panel] === key) continue;
    adState[panel] = key;
    changed = true;
    const x = panel * PANEL_W,
      now = adSlides[(slot + panel * 2) % ADS.length],
      next = adSlides[(slot + 1 + panel * 2) % ADS.length];
    adContext.drawImage(now, x, -wipe * AD_H);
    if (wipe > 0) adContext.drawImage(next, x, (1 - wipe) * AD_H);
  }
  if (changed) ad.needsUpdate = true;
}
updateAds(0);
const stands = [],
  beams = [],
  lampMaterials = [],
  glows = [];
function stand(x, z, rot, w) {
  const s = new V.Group();
  s.position.set(x, 0, z);
  s.rotation.y = rot;
  sc.add(s);
  const cols = (w / 0.65) | 0,
    n = cols * 12,
    body = new V.InstancedMesh(new V.BoxGeometry(0.45, 0.6, 0.3), new V.MeshLambertMaterial(), n),
    head = new V.InstancedMesh(new V.SphereGeometry(0.17, 8, 6), new V.MeshLambertMaterial(), n);
  const steps = [],
    aisle = new Uint8Array(n),
    bx = new Float32Array(n),
    by = new Float32Array(n),
    bz = new Float32Array(n),
    kind = new Uint8Array(n),
    phase = new Float32Array(n);
  for (let r = 0, i = 0; r < 12; r++) {
    (steps[r] = add(
      new V.BoxGeometry(w, 1 + r * 0.75, 1.1),
      mat(r % 2 ? "#1b2740" : "#243452"),
      0,
      (1 + r * 0.75) / 2,
      -r * 1.1,
      s,
    )).castShadow = false;
    for (let c = 0; c < cols; c++, i++) {
      dum.position.set(-w / 2 + 0.4 + c * 0.65 + R() * 0.12, 1.3 + r * 0.75, -r * 1.1);
      dum.updateMatrix();
      body.setMatrixAt(i, dum.matrix);
      [bx[i], by[i], bz[i]] = [dum.position.x, dum.position.y, dum.position.z];
      aisle[i] = c % 16 === 0 ? 1 : 0;
      phase[i] = R() * 6.28;
      const mood = R(); // what this fan is doing: sitting, jumping, clapping, swaying
      kind[i] = mood < 0.5 ? 0 : mood < 0.72 ? 1 : mood < 0.87 ? 2 : 3;
      body.setColorAt(
        i,
        col.set(
          any(
            c % 16
              ? ["#d7141f", "#c4001a", "#a50f1c", "#e63946", "#eeeeee", "#222222"]
              : ["#b9bfc9"],
          ),
        ),
      );
      dum.position.y += 0.46;
      dum.updateMatrix();
      head.setMatrixAt(i, dum.matrix);
      head.setColorAt(i, col.set(any(["#f1c7a3", "#c68a62", "#8d5a3b", "#5c3826"])));
    }
  }
  const g = new V.Group();
  g.add(body, head);
  s.add(g);
  crowds.push(g);
  // A few fans wave flags: a pole and a cloth each, animated by updateCrowd().
  const flagFans = [];
  for (let k = 0; k < Math.min(26, cols / 3); k++) flagFans.push(((R() * (n - cols)) | 0) + cols);
  const poles = new V.InstancedMesh(
      new V.CylinderGeometry(0.03, 0.03, 1.5, 5),
      new V.MeshLambertMaterial({ color: "#d8d8d8" }),
      flagFans.length,
    ),
    cloths = new V.InstancedMesh(
      new V.PlaneGeometry(0.95, 0.6),
      new V.MeshLambertMaterial({ side: V.DoubleSide }),
      flagFans.length,
    );
  g.add(poles, cloths);
  const roof = add(new V.BoxGeometry(w, 0.4, 7), mat("#0a1020"), 0, 13, -11, s);
  const trim = add(
    new V.BoxGeometry(w, 0.2, 0.2),
    new V.MeshBasicMaterial({ color: "#cfe4ff" }),
    0,
    12.8,
    -7.5,
    s,
  );
  add(new V.PlaneGeometry(w - 8, 1), new V.MeshBasicMaterial({ map: ad }), 0, 0.6, 2, s);
  stands.push({
    body,
    head,
    n,
    aisle,
    steps,
    roof,
    trim,
    bx,
    by,
    bz,
    kind,
    phase,
    poles,
    cloths,
    flagFans,
    offset: stands.length * 1.7,
  });
}
stand(0, -26, 0, 76);
stand(-36, -1, Math.PI / 2, 46);
stand(36, -1, -Math.PI / 2, 46);

/* ===== STADIUMS: each one re-colours the stands and adds its own landmark ===== */
const STADIUMS = [
  {
    name: "GoalBox Arena",
    city: "The home of GoalBox",
    photo: "GoalBox Arena",
    seats: ["#1b3fa8", "#1b3fa8", "#183a9a", "#2a52c9", "#14307f", "#1b3fa8", "#1b3fa8", "#c4001a"],
    steps: ["#1c2a55", "#24336a"],
    roof: "#cfd6e6",
    trim: "#ffffff",
  },
  {
    name: "Parc des Princes",
    city: "Paris",
    photo: "Parc des Princes",
    seats: ["#1b3f94", "#1b3f94", "#c4001a", "#eeeeee"],
    steps: ["#2c3a63", "#33426e"],
    roof: "#b9b2a4",
    trim: "#e8e2d4",
  },
  {
    name: "Estádio da Luz",
    city: "Lisbon",
    photo: "Estádio da Luz",
    seats: ["#d7141f", "#d7141f", "#eeeeee", "#b50d18"],
    steps: ["#3a3a3f", "#46464c"],
    roof: "#c9c3b4",
    trim: "#ff3b30",
    prop: "arch",
    propColor: "#e11d2e",
  },
  {
    name: "FNB Stadium",
    city: "Johannesburg",
    photo: "FNB Stadium",
    seats: ["#e8590c", "#ff7a1a", "#f08c2e", "#d9480f"],
    steps: ["#5a3b2a", "#6a4632"],
    roof: "#caa66a",
    trim: "#f4d79b",
  },
  {
    name: "Signal Iduna Park",
    city: "Dortmund",
    photo: "Signal Iduna Park",
    seats: ["#ffdd00", "#ffdd00", "#111111", "#ffdd00"],
    steps: ["#2a2a2a", "#343434"],
    roof: "#d8d8d8",
    trim: "#ffdd00",
    prop: "pylons",
    propColor: "#ffdd00",
  },
  {
    name: "Anfield",
    city: "Liverpool",
    photo: "Anfield",
    seats: ["#d7141f", "#c4001a", "#e63946", "#d7141f"],
    steps: ["#5a2a2a", "#683333"],
    roof: "#d9dde3",
    trim: "#ffffff",
  },
  {
    name: "Santiago Bernabéu",
    city: "Madrid",
    photo: "Santiago Bernabéu",
    seats: ["#f4f4f4", "#e8ecf4", "#d6dcef", "#f4f4f4"],
    steps: ["#9aa3b5", "#a8b0c0"],
    roof: "#d7d0bd",
    trim: "#fff3c4",
  },
  {
    name: "Orange Vélodrome",
    city: "Marseille",
    photo: "Orange Vélodrome",
    seats: ["#f4f4f4", "#2a8bd6", "#f4f4f4", "#1b4fa0"],
    steps: ["#3a4f7a", "#44598a"],
    roof: "#f0f3f7",
    trim: "#8fd0ff",
  },
  {
    name: "Wembley Stadium",
    city: "London",
    photo: "Wembley Stadium",
    seats: ["#c4001a", "#c4001a", "#a50f1c", "#1b3f94"],
    steps: ["#2b2f4a", "#353a58"],
    roof: "#c9ced6",
    trim: "#ffffff",
    prop: "arch",
    propColor: "#f4f4f4",
  },
  {
    name: "Estádio do Dragão",
    city: "Porto",
    photo: "Estádio do Dragão",
    seats: ["#1b4fd8", "#1b4fd8", "#f4f4f4", "#16358a"],
    steps: ["#2a3a66", "#324474"],
    roof: "#e8dfa8",
    trim: "#fff6c8",
  },
  {
    name: "Old Trafford",
    city: "Manchester",
    photo: "Old Trafford",
    seats: ["#d7141f", "#d7141f", "#c4001a", "#eeeeee"],
    steps: ["#4a2a2a", "#583232"],
    roof: "#dfe3e8",
    trim: "#ffffff",
  },
  {
    name: "De Kuip",
    city: "Rotterdam",
    photo: "De Kuip",
    seats: ["#1b4fd8", "#1b3f94", "#c4001a", "#1b4fd8"],
    steps: ["#2a3358", "#323c66"],
    roof: "#d9d2b8",
    trim: "#f4efd8",
  },
  {
    name: "San Mamés",
    city: "Bilbao",
    photo: "San Mamés",
    seats: ["#d7141f", "#f4f4f4", "#d7141f", "#f4f4f4"],
    steps: ["#3a3a44", "#46464f"],
    roof: "#e6e9ee",
    trim: "#ffffff",
  },
  {
    name: "Olympiastadion",
    city: "Berlin",
    photo: "Olympiastadion",
    seats: ["#1b4fa8", "#f4f4f4", "#1b4fa8", "#8aa4d6"],
    steps: ["#8a8f98", "#989da6"],
    roof: "#e9eef3",
    trim: "#ffffff",
    prop: "track",
    propColor: "#1d4fb8",
  },
];
// Teams that have a real home ground use it when the stadium is set to Auto.
const HOME_GROUND = {
  "Paris SG": 1,
  Benfica: 2,
  "South Africa": 3,
  Dortmund: 4,
  Liverpool: 5,
  "Real Madrid": 6,
  Marseille: 7,
  England: 8,
  Porto: 9,
  "Man United": 10,
  "Athletic Club": 12,
};
const props = new V.Group();
sc.add(props);
let tod = "night",
  stadiumPick = 0;

function stadiumFor(team) {
  return stadiumPick >= 0 ? stadiumPick : (HOME_GROUND[T[team].n] ?? 0);
}

function buildProps(stadium) {
  props.clear();
  const colour = new V.MeshBasicMaterial({ color: stadium.propColor || "#ffffff" });
  if (stadium.prop === "arch") {
    const arch = new V.Mesh(new V.TorusGeometry(44, 0.7, 8, 56, Math.PI), colour);
    arch.scale.y = 0.75;
    arch.position.set(0, 0, -44);
    props.add(arch);
  }
  if (stadium.prop === "pylons") {
    for (const [x, z] of [
      [-52, -30],
      [52, -30],
      [-52, 26],
      [52, 26],
    ]) {
      const pylon = new V.Mesh(new V.CylinderGeometry(0.6, 0.9, 30, 8), colour);
      pylon.position.set(x, 15, z);
      props.add(pylon);
    }
  }
  if (stadium.prop === "track") {
    const ring = new V.Shape();
    ring.moveTo(-36, -25).lineTo(36, -25).lineTo(36, 25).lineTo(-36, 25).closePath();
    const hole = new V.Path();
    hole
      .moveTo(-31.5, -21.2)
      .lineTo(31.5, -21.2)
      .lineTo(31.5, 21.2)
      .lineTo(-31.5, 21.2)
      .closePath();
    ring.holes.push(hole);
    const track = new V.Mesh(
      new V.ShapeGeometry(ring),
      new V.MeshBasicMaterial({ color: stadium.propColor }),
    );
    track.rotation.x = -Math.PI / 2;
    track.position.y = 0.02;
    props.add(track);
  }
}

function applyStadium(id) {
  const stadium = STADIUMS[id];
  for (const st of stands) {
    for (let i = 0; i < st.n; i++)
      st.body.setColorAt(i, col.set(st.aisle[i] ? "#b9bfc9" : any(stadium.seats)));
    st.body.instanceColor.needsUpdate = true;
    st.steps.forEach((step, row) => step.material.color.set(stadium.steps[row % 2]));
    st.roof.material.color.set(stadium.roof);
    st.trim.material.color.set(stadium.trim);
    st.flagFans.forEach((_, f) =>
      st.cloths.setColorAt(f, col.set(R() < 0.3 ? "#ffffff" : any(stadium.seats))),
    );
    st.cloths.instanceColor.needsUpdate = true;
  }
  buildProps(stadium);
}

/* ===== TIME OF DAY: floodlights only shine when it is dark enough ===== */
const SKY = {
  night: {
    bg: "#07111f",
    fog: "#07111f",
    hemi: 0.75,
    sun: 0.7,
    sunColor: "#ffffff",
    stars: true,
    lamps: true,
    beam: 0.04,
  },
  dusk: {
    bg: "#4a3566",
    fog: "#4a3566",
    hemi: 0.95,
    sun: 0.85,
    sunColor: "#ffc08a",
    stars: true,
    lamps: true,
    beam: 0.025,
  },
  day: {
    bg: "#78b7e8",
    fog: "#a8cfee",
    hemi: 1.25,
    sun: 1.0,
    sunColor: "#fff8e8",
    stars: false,
    lamps: false,
    beam: 0,
  },
};

function applyTime(name) {
  const sky = SKY[name] || SKY.night;
  sc.background.set(sky.bg);
  sc.fog.color.set(sky.fog);
  hemi.intensity = sky.hemi;
  sun.intensity = sky.sun;
  sun.color.set(sky.sunColor);
  stars.visible = sky.stars;
  lampMaterials.forEach((m) => m.color.set(sky.lamps ? "#ffffff" : "#4a4f5a"));
  glows.forEach((g) => (g.visible = sky.lamps));
  beams.forEach((b) => {
    b.visible = sky.beam > 0;
    b.material.opacity = sky.beam;
  });
}

function buildFloodlights() {
  const lampTexture = tex(128, 64, (g) => {
    g.fillStyle = "#2a2f3a";
    g.fillRect(0, 0, 128, 64);
    g.fillStyle = "#fffbe8";
    for (let r = 0; r < 2; r++)
      for (let c = 0; c < 4; c++)
        g.beginPath(), g.arc(16 + c * 32, 16 + r * 32, 12, 0, 7), g.fill();
  });
  const glowTexture = tex(64, 64, (g) => {
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "#fffbe8ff");
    grad.addColorStop(1, "#fffbe800");
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
  });
  const panel = (x, y, z, turn, size) => {
    const material = new V.MeshBasicMaterial({ map: lampTexture });
    lampMaterials.push(material);
    const lamp = add(new V.BoxGeometry(6 * size, 3 * size, 0.4), material, x, y, z);
    lamp.rotation.y = turn;
    lamp.castShadow = false;
    const glow = new V.Sprite(
      new V.SpriteMaterial({
        map: glowTexture,
        blending: V.AdditiveBlending,
        depthWrite: false,
        fog: false,
      }),
    );
    glow.scale.set(16 * size, 11 * size, 1);
    glow.position.set(x + Math.sin(turn) * 0.6, y, z + Math.cos(turn) * 0.6);
    sc.add(glow);
    glows.push(glow);
  };
  for (const x of [-27, -10, 10, 27]) panel(x, 14.6, -33.2, 0, 1); // along the far roof
  for (const x of [-40, 40]) {
    add(new V.CylinderGeometry(0.5, 0.8, 28, 8), mat("#6b7280"), x, 14, 31).castShadow = false;
    panel(x, 28, 31, x < 0 ? Math.PI * 0.75 : -Math.PI * 0.75, 1.4); // corner masts, angled at the pitch
  }
}
buildFloodlights();

/* ===== CROWD LIFE: sitting, jumping, clapping, swaying, flags and the odd Mexican wave ===== */
let waveUntil = 0,
  crowdFrame = 0;

function updateCrowd(seconds) {
  if ((crowdFrame++ & 1) === 1) return; // 30 updates a second is plenty for fans
  const excited = hype > 0.4,
    waving = excited || seconds % 50 > 41;
  if (excited) waveUntil = seconds + 6;
  const wave = waving || seconds < waveUntil;
  for (const st of stands) {
    const body = st.body.instanceMatrix.array,
      head = st.head.instanceMatrix.array;
    for (let i = 0; i < st.n; i++) {
      const mood = st.kind[i],
        ph = st.phase[i];
      let dx = 0,
        dy = Math.sin(seconds * 1.5 + ph) * 0.012;
      if (mood === 1)
        dy = Math.max(0, Math.sin(seconds * (5 + hype * 3) + ph)) * (0.08 + hype * 0.35);
      if (mood === 2) dy = 0.1 + Math.abs(Math.sin(seconds * 7 + ph)) * 0.06 * (1 + hype);
      if (mood === 3) (dx = Math.sin(seconds * 2 + ph) * 0.14), (dy = 0.06);
      if (wave) dy += Math.max(0, Math.sin(st.bx[i] * 0.14 - seconds * 2.6 + st.offset)) * 0.38;
      const k = i * 16;
      body[k + 12] = head[k + 12] = st.bx[i] + dx;
      body[k + 13] = st.by[i] + dy;
      head[k + 13] = st.by[i] + dy + 0.46;
    }
    st.body.instanceMatrix.needsUpdate = st.head.instanceMatrix.needsUpdate = true;
    st.flagFans.forEach((fan, f) => {
      const tilt = Math.sin(seconds * 3 + st.phase[fan]) * (0.45 + hype * 0.3),
        x = st.bx[fan],
        y = st.by[fan] + 0.5,
        z = st.bz[fan];
      dum.rotation.set(0, 0, -tilt);
      dum.position.set(x + Math.sin(tilt) * 0.75, y + Math.cos(tilt) * 0.75, z);
      dum.updateMatrix();
      st.poles.setMatrixAt(f, dum.matrix);
      dum.rotation.set(0, Math.sin(seconds * 6 + f) * 0.5, -tilt * 0.5);
      dum.position.set(
        x + Math.sin(tilt) * 1.5 + 0.45 * Math.cos(tilt),
        y + Math.cos(tilt) * 1.5 - 0.1,
        z,
      );
      dum.updateMatrix();
      st.cloths.setMatrixAt(f, dum.matrix);
    });
    st.poles.instanceMatrix.needsUpdate = st.cloths.instanceMatrix.needsUpdate = true;
  }
  dum.rotation.set(0, 0, 0);
}
const glow = tex(64, 64, (g) => {
  const r = g.createRadialGradient(32, 32, 2, 32, 32, 32);
  r.addColorStop(0, "#fff");
  r.addColorStop(1, "#fff0");
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
});
for (const x of [-34, 34]) {
  add(new V.CylinderGeometry(0.3, 0.5, 20), mat("#667"), x, 10, -34);
  add(new V.BoxGeometry(6, 2.5, 0.4), new V.MeshBasicMaterial({ color: "#fff" }), x, 20, -34);
  const q = new V.Sprite(
    new V.SpriteMaterial({
      map: glow,
      blending: V.AdditiveBlending,
      depthWrite: false,
      fog: false,
    }),
  );
  q.position.set(x, 20, -33);
  q.scale.set(18, 12, 1);
  sc.add(q);
}
const sp3 = [];
for (let i = 0; i < 900; i++) sp3.push(R() * 300 - 150, 25 + R() * 70, -90 - R() * 50);
const sg = new V.BufferGeometry();
sg.setAttribute("position", new V.Float32BufferAttribute(sp3, 3));
const stars = new V.Points(sg, new V.PointsMaterial({ size: 0.5, fog: false }));
sc.add(stars);
for (const x of [-34, -12, 12, 34]) {
  const c = add(
    new V.ConeGeometry(11, 24, 24, 1, true),
    new V.MeshBasicMaterial({
      color: "#9cc4ff",
      transparent: true,
      opacity: 0.035,
      depthWrite: false,
      blending: V.AdditiveBlending,
      side: V.DoubleSide,
    }),
    x * 0.8,
    9,
    -22,
  );
  c.castShadow = false;
  c.rotation.z = x * 0.006;
  beams.push(c);
}
add(new V.PlaneGeometry(62, 0.8), new V.MeshBasicMaterial({ map: ad }), 0, 0.4, 23.5);
const ball = add(
  new V.SphereGeometry(0.2, 20, 16),
  new V.MeshStandardMaterial({
    map: tex(128, 64, (g) => {
      g.fillStyle = "#fff";
      g.fillRect(0, 0, 128, 64);
      g.fillStyle = "#111";
      for (let i = 0; i < 12; i++) {
        g.beginPath();
        g.arc((i % 6) * 22 + 8 + (i > 5) * 11, i > 5 ? 44 : 20, 6, 0, 7);
        g.fill();
      }
    }),
  }),
  0,
  0.35,
  0,
);
const bv = new V.Vector3();
const ring = add(
  new V.RingGeometry(0.8, 1, 32),
  new V.MeshBasicMaterial({ color: "#f5c542" }),
  0,
  0.03,
  0,
);
ring.rotation.x = -Math.PI / 2;

/* ===== PLAYER MODELS AND ANIMATION ===== */
function limb(par, x, y, r1, r2, len, m) {
  const j = new V.Group();
  j.position.set(x, y, 0);
  par.add(j);
  add(new V.CylinderGeometry(r1, r2, len, 12), m, 0, -len / 2, 0, j);
  add(new V.SphereGeometry(r1, 10, 8), m, 0, 0, 0, j);
  return j;
}
function makePlayer(team, idx, kit, keeper, official) {
  const g = new V.Group(),
    b = new V.Group();
  g.add(b);
  const club = T[team ? opp : me],
    name = official ? "Referee" : club.p.split(",")[idx];
  const shirt = keeper ? (team ? "#8e24aa" : "#f9a825") : kit.c,
    ink = ["#f4f4f4", "#f9a825", "#ffdd00", "#87d8f7"].includes(shirt) ? "#111" : "#fff";
  const skin = mat(["#f1c7a3", "#c68a62", "#8d5a3b", "#5c3826", "#e0a981"][(idx * 3 + team) % 5]),
    sl = mat(keeper ? shirt : kit.s),
    sh = mat(kit.h),
    sock = mat(shirt),
    boot = mat(["#111", "#ff9a2e", "#ff4d7d", "#fff"][(idx + team * 2) % 4]),
    hair = mat(["#17110d", "#3b2416", "#a8763e"][(idx + team) % 3]);
  const jersey = tex(512, 256, (c) => {
    c.fillStyle = shirt;
    c.fillRect(0, 0, 512, 256);
    if (kit.st && !keeper) {
      c.fillStyle = kit.st;
      c.fillRect(0, 0, 34, 256);
      c.fillRect(478, 0, 34, 256);
      c.fillRect(246, 170, 20, 86);
    }
    c.fillStyle = ink;
    c.textAlign = "center";
    c.font = "bold 30px sans-serif";
    c.fillText(name.toUpperCase(), 256, 66, 170);
    c.font = "bold 100px sans-serif";
    c.fillText(official ? "" : club.num?.[idx] || idx + 1, 256, 160);
    c.fillRect(0, 0, 512, 9);
    for (const x of [0, 512]) {
      c.font = "bold 34px sans-serif";
      c.fillText(official ? "" : club.num?.[idx] || idx + 1, x, 130);
    }
    c.beginPath();
    c.arc(40, 80, 12, 0, 7);
    c.fill();
  });
  jersey.anisotropy = 8;
  const torso = add(
    new V.LatheGeometry(
      [
        [0.25, 0],
        [0.24, 0.16],
        [0.27, 0.32],
        [0.33, 0.48],
        [0.38, 0.64],
        [0.34, 0.78],
        [0.1, 0.9],
      ].map((a) => new V.Vector2(...a)),
      28,
    ),
    new V.MeshStandardMaterial({ map: jersey, roughness: 0.7 }),
    0,
    1.07,
    0,
    b,
  );
  torso.scale.z = 0.62;
  add(new V.CylinderGeometry(0.09, 0.11, 0.18, 12), skin, 0, 2, 0, b);
  add(new V.SphereGeometry(0.2, 20, 16), skin, 0, 2.22, 0, b).scale.set(1, 1.18, 1.05);
  const style = (idx * 5 + team) % 4;
  add(
    new V.SphereGeometry(0.215, 20, 12, 0, 6.3, 0, style == 3 ? 0.8 : 1.4),
    hair,
    0,
    2.27,
    -0.02,
    b,
  ).scale.y = style == 1 ? 1.35 : 1.08;
  if (style == 2) add(new V.SphereGeometry(0.1), hair, 0, 2.4, -0.2, b);
  if (idx % 3 == 1) add(new V.SphereGeometry(0.15, 14, 8, 0, 6.3, 1.9, 1.2), hair, 0, 2.2, 0.05, b);
  for (const x of [-0.07, 0.07]) {
    add(new V.SphereGeometry(0.022), mat("#111"), x, 2.25, 0.205, b);
    add(new V.SphereGeometry(0.045), skin, x * 2.9, 2.22, 0, b);
  }
  add(new V.CylinderGeometry(0.26, 0.29, 0.22, 16), sh, 0, 1, 0, b).scale.z = 0.68;
  const legs = [],
    arms = [];
  for (const x of [-0.15, 0.15]) {
    const L = limb(b, x, 0.98, 0.12, 0.09, 0.48, skin),
      k = limb(L, 0, -0.48, 0.09, 0.06, 0.44, sock);
    add(new V.CylinderGeometry(0.14, 0.125, 0.28, 12), sh, 0, -0.13, 0, L);
    add(new V.SphereGeometry(0.1, 12, 8), boot, 0, -0.46, 0.08, k).scale.set(0.85, 0.65, 1.8);
    legs.push([L, k]);
  }
  for (const x of [-0.4, 0.4]) {
    const a = limb(b, x, 1.82, 0.095, 0.07, 0.34, skin),
      f = limb(a, 0, -0.34, 0.068, 0.048, 0.36, keeper ? sl : skin);
    add(new V.CylinderGeometry(0.11, 0.09, 0.22, 12), sl, 0, -0.09, 0, a);
    add(new V.SphereGeometry(keeper ? 0.1 : 0.06), keeper ? boot : skin, 0, -0.4, 0, f);
    arms.push([a, f, Math.sign(x)]);
  }
  g.scale.setScalar(0.8 + ((idx * 7) % 5) * 0.02);
  g.traverse((m) => {
    if (m.isMesh) {
      m.geometry.computeBoundingSphere();
      m.castShadow = m.geometry.boundingSphere.radius > 0.2;
    }
  });
  sc.add(g);
  return {
    g,
    b,
    legs,
    arms,
    team,
    keeper,
    ph: idx,
    cd: 0,
    vx: 0,
    vz: 0,
    spd: 0,
    kickT: 0,
    dive: 0,
    dd: 0,
    slide: 0,
    cheer: 0,
    st: 1,
    name,
    idx,
    cardMesh: official
      ? add(
          new V.BoxGeometry(0.14, 0.2, 0.015),
          new V.MeshBasicMaterial({ color: "#ffd400" }),
          0,
          -0.5,
          0.05,
          arms[0][1],
        )
      : null,
  };
}
function pose(p) {
  const r = Math.min(1, p.spd / 9),
    s = Math.sin(p.ph) * r,
    idle = Math.sin(prev / 500 + p.idx) * 0.03;
  p.legs.forEach(([h, k], i) => {
    const v = i ? -s : s;
    h.rotation.x = -v * 1.1;
    k.rotation.x = 0.08 + r * Math.max(0, Math.cos(p.ph + (i ? Math.PI : 0))) * 1.7;
  });
  if (p.kickT > 0) {
    const q = 1 - p.kickT / 0.35,
      [h, k] = p.legs[1];
    h.rotation.x = q < 0.35 ? q * 3 : 1.05 - (q - 0.35) * 4;
    k.rotation.x = q < 0.35 ? 1.6 : 0.2;
  }
  p.arms.forEach(([a, f, x], i) => {
    a.rotation.x = (i ? -s : s) * 1.1;
    a.rotation.z = x * (0.16 + idle);
    f.rotation.x = -0.2 - r * 1.3;
    if (setp?.throwIn && setp.p === p) {
      a.rotation.x = -2.9;
      a.rotation.z = x * 0.12;
      f.rotation.x = -0.35;
    }
    if (p.signal > 0 && i === 0) {
      a.rotation.x = 0;
      a.rotation.z = x * 2.8;
      f.rotation.x = 0;
    }
    if (p.cheer > 0 || p.dive > 0) {
      a.rotation.x = 0;
      a.rotation.z = x * 2.7;
      f.rotation.x = 0;
    }
  });
  const B = p.b;
  B.rotation.x = p.slide > 0 ? -1.15 : r * 0.22;
  B.rotation.z = p.dive > 0 ? p.dd * 1.35 * Math.sin(Math.min(1, (0.8 - p.dive) * 3) * 1.57) : 0;
  B.position.y =
    p.dive > 0
      ? 0.5
      : p.slide > 0
        ? 0.15
        : p.cheer > 0
          ? Math.abs(Math.sin(prev / 130 + p.idx)) * 0.45
          : Math.abs(Math.cos(p.ph)) * r * 0.09;
}

/* ===== FORMATIONS ===== */
const FORM = {
  "4-3-3": "4,3,3",
  "4-4-2": "4,4,2",
  "4-2-3-1": "4,2,3,1",
  "4-1-4-1": "4,1,4,1",
  "4-5-1": "4,5,1",
  "3-5-2": "3,5,2",
  "3-4-3": "3,4,3",
  "5-3-2": "5,3,2",
};
function spots(k) {
  const l = FORM[k].split(",").map(Number),
    o = [[-28, 0]];
  l.forEach((n, i) => {
    const x = -20 + (i * 18) / (l.length - 1);
    for (let j = 0; j < n; j++) {
      const z = n == 1 ? 0 : (j / (n - 1) - 0.5) * Math.min(30, n * 8);
      o.push([x + (n > 2 && (j == 0 || j == n - 1) ? 2 : 0), z]);
    }
  });
  o[10] = [-1.5, o[10][1] * 0.3];
  return o;
}
let form = "4-3-3",
  SPOT = spots(form);

let last = "",
  AC,
  cg,
  hype = 0,
  beat = 0,
  tick = 0,
  sound = true;
function audio() {
  if (AC) {
    AC.resume();
    return;
  }
  const A = window.AudioContext || window.webkitAudioContext;
  if (!A) return;
  AC = new A();
  const n = AC.createBuffer(1, AC.sampleRate * 4, AC.sampleRate),
    d = n.getChannelData(0);
  let l = 0;
  for (let i = 0; i < d.length; i++) {
    l = (l + 0.02 * (R() * 2 - 1)) / 1.02;
    d[i] = l * 3 + (R() * 2 - 1) * 0.1;
  }
  const s = AC.createBufferSource();
  s.buffer = n;
  s.loop = true;
  const f = AC.createBiquadFilter();
  f.type = "bandpass";
  f.frequency.value = 650;
  f.Q.value = 0.5;
  cg = AC.createGain();
  cg.gain.value = 0;
  s.connect(f);
  f.connect(cg);
  cg.connect(AC.destination);
  s.start();
}
function tone(a, b, dur, vol, type = "sine") {
  if (!AC || !sound) return;
  const o = AC.createOscillator(),
    g = AC.createGain(),
    t = AC.currentTime;
  o.type = type;
  o.frequency.setValueAtTime(a, t);
  o.frequency.exponentialRampToValueAtTime(b, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g);
  g.connect(AC.destination);
  o.start(t);
  o.stop(t + dur);
}
const whistle = () => tone(2400, 2250, 0.5, 0.1, "square");
function goal() {
  hype = 1;
  whistle();
  $("goal").textContent = "GOAL";
  $("goal").className = "show";
  setTimeout(() => ($("goal").className = ""), 2500);
}
function say(t) {
  $("say").textContent = t;
  if (voice && window.speechSynthesis && t !== last) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.rate = 1.15;
    speechSynthesis.speak(u);
  }
  last = t;
}
const one = (a) => a[(R() * a.length) | 0];
const OPP = spots("4-3-3");

/* ===== MATCH: KICK-OFF, PASSING, SHOOTING, FOULS ===== */
/* ===== REFEREE: trails play from a few metres away ===== */
let referee = null;

function moveReferee(dt) {
  const b = ball.position,
    o = referee.g.position;
  const x = b.x - 5 - o.x,
    z = b.z + (b.z > 0 ? -7 : 7) - o.z,
    gap = Math.hypot(x, z);
  referee.signal = Math.max(0, (referee.signal || 0) - dt);
  referee.cardT = Math.max(0, (referee.cardT || 0) - dt);
  referee.cardMesh.visible = referee.cardT > 0;
  if (referee.cardT > 0) {
    // Walk over to the player being booked.
    const [cx, cz] = referee.cardPos;
    move(referee, cx - 1.8 - o.x, cz + (cz > 0 ? -1.4 : 1.4) - o.z, 5, dt);
    return;
  }
  move(referee, gap > 1.5 ? x : 0, gap > 1.5 ? z : 0, Math.min(8, gap * 1.5), dt);
}

function kickoff(side) {
  if (!referee) {
    const kit = { c: "#111111", s: "#ff9a2e", h: "#111111" };
    referee = makePlayer(0, 3, kit, false, true);
  }
  referee.g.position.set(-4, 0, 7);
  SPOT.forEach((u, i) => {
    for (const t of [0, 1]) {
      const s = t ? OPP[i] : u;
      const p = P[t * 11 + i];
      if (p.off) continue;
      p.g.position.set(t ? -s[0] : s[0], 0, s[1]);
      p.g.rotation.y = t ? -1.57 : 1.57;
      p.vx = p.vz = p.dive = p.slide = p.cheer = 0;
      p.st = 1;
    }
  });
  last_k = null;
  rec = [];
  setp = null;
  ball.position.set(0, 0.2, 0);
  bv.set(0, 0, 0);
  owner = P[side * 11 + 10];
  owner.g.position.set(side ? 0.8 : -0.8, 0, 0);
  ctl = P[10];
  wait = 1.2;
}
function start() {
  P.forEach((p) => sc.remove(p.g));
  P = [];
  me = friendly ? quick.me : S.me;
  opp = friendly ? quick.opp : fixture();
  round = friendly ? 0 : S.round;
  previewStadium(); // play in the chosen stadium, at the chosen time of day
  const a = T[me],
    b = T[opp],
    x = new V.Color(a.c),
    y = new V.Color(b.c),
    alt = x.r + x.g + x.b > 1.5 ? "#16181d" : "#f4f4f4";
  const kb =
    Math.abs(x.r - y.r) + Math.abs(x.g - y.g) + Math.abs(x.b - y.b) < 0.5
      ? { c: alt, s: alt, h: alt }
      : b;
  audio();
  whistle();
  pick.forEach((n, i) => (P[i] = makePlayer(0, n, a, i == 0)));
  for (let i = 0; i < 11; i++) P[11 + i] = makePlayer(1, i, kb, i == 0);
  if (show) sc.remove(show.g);
  show = null;
  replay = null;
  charge = -1;
  goals = [];
  shots = [0, 0];
  tackles = [0, 0];
  poss = [0, 0];
  fouls = [0, 0];
  offs = [0, 0];
  yellows = [0, 0];
  reds = [0, 0];
  score = [0, 0];
  half = false;
  time = 0;
  subs = 3;
  kickoff(0);
  wait = 2.6;
  showIntro();
  live = true;
  $("menu").style.display = "none";
  $("touch").style.display = mode == "touch" ? "block" : "none";
  say(`Welcome to the ${friendly ? "friendly" : COMPS[S.c].n}! ${a.n} against ${b.n}.`);
}
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
function kick(p, tx, tz, sp, up) {
  lastTeam = p.team;
  last_k = p;
  if (setp) {
    if (setp.pen) {
      const k = P[(1 - p.team) * 11],
        v = R() < 0.5 ? -1 : 1;
      k.dive = 0.8;
      k.dd = v * (k.team ? -1 : 1);
      k.vz = v * 7;
    }
    setp = null;
  }
  tone(160, 50, 0.1, 0.5);
  if (sp > 25) hype = Math.max(hype, 0.5);
  const o = p.g.position,
    d = Math.hypot(tx - o.x, tz - o.z) || 1;
  bv.set(((tx - o.x) / d) * sp, up, ((tz - o.z) / d) * sp);
  ball.position.set(o.x + (tx - o.x) / d, 0.4, o.z + (tz - o.z) / d);
  owner = null;
  p.cd = 0.6;
  p.kickT = 0.35;
}
function pass(p) {
  const throwing = setp?.throwIn && setp.p === p,
    f = p.g.rotation.y,
    d = p.team ? -1 : 1,
    o = p.g.position;
  const line = P.filter((q) => q.team != p.team && !q.off)
      .map((q) => q.g.position.x * d)
      .sort((a, b) => b - a)[1],
    off = (q) => {
      const x = q.g.position.x * d;
      return x > 0 && x > o.x * d && x > line + 0.5;
    };
  let best,
    bs = -1e9;
  for (const q of P)
    if (q.team == p.team && q != p && !q.keeper && !q.off) {
      const dx = q.g.position.x - o.x,
        dz = q.g.position.z - o.z,
        l = Math.hypot(dx, dz) || 1,
        v =
          ((dx * Math.sin(f) + dz * Math.cos(f)) / l) * 20 -
          l * 0.4 -
          (off(q) && R() < 0.75 ? 15 : 0);
      if (v > bs) {
        bs = v;
        best = q;
      }
    }
  if (throwing) {
    kick(
      p,
      best.g.position.x,
      best.g.position.z,
      Math.min(16, 8 + dist(o, best.g.position) * 0.6),
      3,
    );
    ball.position.y = 2.1;
    p.kickT = 0;
    p.cd = 0.8;
    if (!p.team) ctl = best;
    say(`${p.name} throws to ${best.name}.`);
    return;
  }
  if (off(best)) {
    offs[p.team]++;
    say(`Offside! ${best.name} went too early.`);
    award(1 - p.team, best.g.position.x, best.g.position.z);
    return;
  }
  kick(p, best.g.position.x, best.g.position.z, 12 + dist(o, best.g.position) * 0.7, 1);
  if (!p.team) ctl = best;
  say(`${p.name} finds ${best.name}.`);
}
/* ===== THROW-INS ===== */
let lastTeam = 0;

function throwIn(team, x, side) {
  award(team, x, side * 20, false);
  const taker = setp.p;
  x = Math.max(-29, Math.min(29, x));
  taker.g.position.set(x, 0, side * 20.3);
  taker.g.rotation.y = side > 0 ? Math.PI : 0; // face into the pitch
  setp.throwIn = true;
  setp.side = side;
  ball.position.set(x, 2.15, side * 20.3);
  say(`Throw-in to ${T[team ? opp : me].n}.`);
}

function award(team, x, z, pen) {
  if (referee) referee.signal = 1.5;
  const d = team ? -1 : 1;
  if (pen) {
    x = 22.5 * d;
    z = 0;
  }
  x = Math.max(-29, Math.min(29, x));
  const q = pen
    ? P[team * 11 + 10]
    : P.slice(team * 11 + 1, team * 11 + 11).sort(
        (a, b) =>
          Math.hypot(a.g.position.x - x, a.g.position.z - z) -
          Math.hypot(b.g.position.x - x, b.g.position.z - z),
      )[0];
  P.forEach((p) => {
    const o = p.g.position;
    p.vx = p.vz = p.spd = p.slide = p.dive = 0;
    if (p == q) return;
    if (pen) {
      if (!p.keeper) o.x = Math.min(o.x * d, 17) * d;
      else if (p.team != team) o.set(29.6 * d, 0, 0);
    } else if (p.team != team && !p.keeper) {
      const dx = o.x - x,
        dz = o.z - z,
        l = Math.hypot(dx, dz);
      if (l < 6) {
        o.x = x + (l ? dx / l : d) * 6;
        o.z = z + (l ? dz / l : 0) * 6;
      }
    }
  });
  q.g.position.set(x - 0.7 * d, 0, z);
  q.g.rotation.y = (d * Math.PI) / 2;
  ball.position.set(x, 0.2, z);
  bv.set(0, 0, 0);
  owner = q;
  q.cd = 1;
  if (!team) ctl = q;
  setp = { p: q, t: 1.8, pen };
  charge = -1;
  rec = [];
  whistle();
}
function foul(p, v) {
  const d = v.team ? -1 : 1,
    o = v.g.position,
    pen = o.x * d > 20 && Math.abs(o.z) < 11.5,
    slid = p.slide > 0; // award() below resets the slide, so remember it now
  fouls[p.team]++;
  p.cd = 1.5;
  say(pen ? `Penalty! ${p.name} brings down ${v.name}.` : `Free kick. Foul by ${p.name}.`);
  award(v.team, o.x, o.z, pen);
  discipline(p, o, slid, pen);
}

/* ===== CARDS: the referee walks over, shows the card and may send a player off ===== */
let yellows = [0, 0],
  reds = [0, 0];

function discipline(p, spot, slid, pen) {
  const roll = R();
  let card =
    roll < (slid ? 0.1 : 0.01) ? "red" : roll < (slid ? 0.65 : pen ? 0.45 : 0.17) ? "yellow" : null;
  if (!card) return;
  if (card === "red" && p.keeper) card = "yellow"; // keep one goalkeeper on the pitch
  let note = "";
  if (card === "yellow") {
    p.yellows = (p.yellows || 0) + 1;
    if (p.yellows === 2 && !p.keeper) {
      card = "red";
      note = " (second yellow)";
    }
  }
  (card === "red" ? reds : yellows)[p.team]++;
  referee.signal = referee.cardT = 2.8;
  referee.cardPos = [spot.x, spot.z];
  referee.cardMesh.material.color.set(card === "red" ? "#e11d2e" : "#ffd400");
  const cls = card === "red" ? "rc" : "yc";
  banner(
    `<span class="${cls}">${card.toUpperCase()} CARD</span><small>${p.name}${note}</small>`,
    2800,
  );
  say(`${p.name} is shown a ${card} card${note}.`);
  if (card === "red") sendOff(p);
}

function sendOff(p) {
  p.off = true;
  setTimeout(() => {
    p.g.visible = false;
    p.g.position.set(0, 0, 60);
  }, 1800);
  if (p === ctl || !ctl) {
    ctl = P.filter((q) => q.team === 0 && !q.off && !q.keeper).sort(
      (a, b) => dist(a.g.position, ball.position) - dist(b.g.position, ball.position),
    )[0];
  }
}
function shoot(p, pow = 0.6) {
  const d = p.team ? -1 : 1,
    aim = p.team ? 0 : inp()[1];
  shots[p.team]++;
  if (p.g.position.x * d > 8) {
    shotCam = 2.4; // cut to the camera behind the goal while the ball is in the air
    shotSide = d;
  }
  kick(
    p,
    30 * d,
    aim * 3.4 + (R() - 0.5) * (p.team ? [10, 8, 6][level] : 1.5 + pow * 3),
    22 + pow * 16,
    1 + pow * pow * 7,
  );
  say(one([`${p.name} shoots!`, `${p.name} has a go!`, `Strike from ${p.name}!`]));
}
const CAMS = [
  ["Auto director"],
  ["Tele Broadcast", 34, 50, 28],
  ["TV Classic", 20, 34, 34],
  ["Co-op wide", 46, 48, 42],
  ["Dynamic Wide", 24, 30, 48],
  ["Stadium", 40, 62, 36],
  ["Live Broadcast", 12, 24, 38],
  ["Duel", 4, 11, 38],
  ["Player", 4.5, 9, 50],
  ["Vertical", 22, 24, 45],
  ["Long", 16, 64, 22],
];
let cur = 1,
  hold = 0,
  endOn = false;
function inp() {
  const k = mode == "keys",
    x = k ? !!(keys.KeyD || keys.ArrowRight) - !!(keys.KeyA || keys.ArrowLeft) : joy.x,
    z = k ? !!(keys.KeyS || keys.ArrowDown) - !!(keys.KeyW || keys.ArrowUp) : joy.z;
  return endOn ? [-z, x] : [x, z];
}
let setp = null,
  S = null,
  fouls,
  offs,
  comp = 0,
  pickFor,
  sel,
  level = 1,
  len = 180,
  view = 0,
  charge = -1,
  replay = null,
  rec = [],
  last_k,
  goals,
  shots,
  tackles,
  poss,
  show,
  cups = 0;
try {
  S = JSON.parse(localStorage.getItem("season11"));
} catch (e) {}
try {
  cups = +localStorage.getItem("cups") || 0;
} catch (e) {}
function release() {
  if (charge < 0) return;
  if (live && owner == ctl && !replay) shoot(ctl, charge);
  charge = -1;
}

/* ===== CONTROLS ===== */
const keys = {},
  joy = { x: 0, z: 0 };
function act(k) {
  if (k == "pause") return pause();
  if (!live) return;
  if (celebrate) {
    celebrate.t = 0;
    return;
  }
  if (replay) {
    replay.i = 1e9;
    return;
  }
  if (setp) {
    if (setp.p.team || k == "switch" || (k == "pass" && setp.pen)) return;
    if (setp.throwIn && k == "shoot") k = "pass";
    ctl = setp.p;
  }
  if (k == "pass" && owner == ctl) pass(ctl);
  else if (k == "shoot") {
    if (owner == ctl) charge = 0;
    else if (!ctl.slide) {
      ctl.slide = 0.55;
      const a = ctl.g.rotation.y;
      ctl.vx = Math.sin(a) * 12;
      ctl.vz = Math.cos(a) * 12;
    }
  } else if (k == "switch" || k == "pass")
    ctl = P.slice(1, 11)
      .filter((p) => p != ctl && !p.off)
      .sort((a, b) => dist(a.g.position, ball.position) - dist(b.g.position, ball.position))[0];
}
const map = {
  KeyJ: "pass",
  KeyX: "pass",
  KeyK: "shoot",
  Space: "shoot",
  KeyQ: "switch",
  KeyP: "pause",
  Escape: "pause",
};
onkeydown = (e) => {
  keys[e.code] = 1;
  if (mode == "keys" && map[e.code] && !e.repeat) {
    e.preventDefault();
    act(map[e.code]);
  }
};
onkeyup = (e) => {
  keys[e.code] = 0;
  if (map[e.code] == "shoot") release();
};
onblur = () => {
  for (const k in keys) keys[k] = 0;
  charge = -1;
};
document.querySelectorAll("#btns button").forEach((b) => {
  b.onpointerdown = () => (b.dataset.k == "sprint" ? (keys.touchSprint = 1) : act(b.dataset.k));
  b.onpointerup =
    b.onpointercancel =
    b.onpointerleave =
      () => {
        if (b.dataset.k == "sprint") keys.touchSprint = 0;
        if (b.dataset.k == "shoot") release();
      };
});
const J = $("joy");
function jm(e) {
  const r = J.getBoundingClientRect();
  let x = (e.clientX - r.left - 65) / 50,
    z = (e.clientY - r.top - 65) / 50,
    l = Math.max(1, Math.hypot(x, z));
  joy.x = x / l;
  joy.z = z / l;
  $("knob").style.transform = `translate(${joy.x * 40}px,${joy.z * 40}px)`;
}
J.onpointerdown = (e) => {
  J.setPointerCapture(e.pointerId);
  jm(e);
};
J.onpointermove = (e) => {
  if (J.hasPointerCapture(e.pointerId)) jm(e);
};
J.onpointerup = J.onpointercancel = () => {
  joy.x = joy.z = 0;
  $("knob").style.transform = "";
};
function move(p, x, z, sp, dt) {
  if (p.off) return;
  const l = Math.hypot(x, z),
    o = p.g.position,
    on = l > 0.1;
  for (const k of ["kickT", "dive", "slide", "cheer"]) p[k] = Math.max(0, p[k] - dt);
  const a = Math.min(1, dt * (p.slide ? 1 : 8));
  if (!p.slide) {
    p.vx += ((on ? (x / l) * sp : 0) - p.vx) * a;
    p.vz += ((on ? (z / l) * sp : 0) - p.vz) * a;
  }
  p.spd = Math.hypot(p.vx, p.vz);
  o.x = Math.max(-31, Math.min(31, o.x + p.vx * dt));
  o.z = Math.max(-21, Math.min(21, o.z + p.vz * dt));
  if (p.spd > 0.4 && !p.slide) {
    const d = Math.atan2(p.vx, p.vz) - p.g.rotation.y;
    p.g.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, dt * 12);
  }
  p.ph += dt * p.spd * 1.45;
  pose(p);
}

/* ===== MATCH ENGINE (runs every frame) ===== */
function step(dt) {
  if (celebrate) return runCelebration(dt);
  if (wait > 0) {
    wait -= dt;
    P.forEach((p) => move(p, 0, 0, 0, dt));
    return;
  }
  if (setp) {
    const q = setp.p,
      k = mode == "keys";
    P.forEach((p) => move(p, 0, 0, 0, dt));
    setp.t -= dt;
    if (!q.team) {
      const [x, z] = inp();
      // A thrower may only aim into the pitch or along the line.
      const outward = setp.throwIn && z * setp.side > 0;
      if (!setp.pen && !outward && (x || z)) q.g.rotation.y = Math.atan2(x, z);
      $("say").textContent = setp.pen
        ? "Penalty: aim left or right, hold shoot and release"
        : setp.throwIn
          ? "Throw-in: aim, then pass"
          : "Free kick: aim, then pass or shoot";
    } else if (setp.t < 0) {
      if (!setp.throwIn && (setp.pen || q.g.position.x < -16)) shoot(q, 0.5);
      else pass(q);
    }
    if (setp?.throwIn) {
      ball.position.set(q.g.position.x, 2.15, q.g.position.z);
    } else if (setp) {
      const a = q.g.rotation.y;
      ball.position.set(
        q.g.position.x + Math.sin(a) * 0.7,
        0.2,
        q.g.position.z + Math.cos(a) * 0.7,
      );
    }
    return;
  }
  time += dt;
  const chase = [0, 1].map(
    (t) =>
      P.slice(t * 11 + 1, t * 11 + 11).sort(
        (a, b) => dist(a.g.position, ball.position) - dist(b.g.position, ball.position),
      )[0],
  );
  P.forEach((p, i) => {
    if (p.off) return;
    p.cd -= dt;
    const o = p.g.position,
      d = p.team ? -1 : 1,
      b = ball.position;
    let x = 0,
      z = 0,
      sp = p.team
        ? [5.9, 6.6, 7.3][level] + (T[opp].r - 84) * 0.05 + round * 0.05
        : 6.8 + (T[me].r - 84) * 0.05;
    if (p == ctl) {
      const k = mode == "keys";
      [x, z] = inp();
      const run =
        (k ? keys.ShiftLeft || keys.ShiftRight : keys.touchSprint) && p.st > 0.05 && (x || z);
      p.st = Math.max(0, Math.min(1, p.st + dt * (run ? -0.2 : 0.1)));
      sp = run ? 10 : 7.2;
    } else {
      let tx, tz;
      if (p.keeper) {
        tx = -28.8 * d;
        tz = Math.max(-3.6, Math.min(3.6, b.z));
        sp = 6;
        if (
          !owner &&
          !p.dive &&
          bv.x * d < -12 &&
          Math.abs(b.x - tx) < 8 &&
          Math.abs(b.z - o.z) > 0.9 &&
          Math.abs(b.z) < 5
        ) {
          p.dive = 0.8;
          p.dd = Math.sign(b.z - o.z) * (p.team ? -1 : 1);
        }
        if (!owner && Math.abs(b.x - tx) < 5 && Math.abs(b.z) < 7) {
          tx = b.x;
          tz = b.z;
        }
      } else if (owner == p) {
        tx = 28 * d;
        tz = o.z * 0.5;
        const near = P.some((q) => q.team != p.team && dist(q.g.position, o) < 2.5);
        if (p.cd < 0) {
          if (Math.abs(tx - o.x) < 13 && R() < dt * 3) shoot(p);
          else if (near && R() < dt * 1.5) pass(p);
        }
      } else if (
        (!owner && p == chase[p.team]) ||
        (owner && owner.team != p.team && p == chase[p.team])
      ) {
        tx = b.x;
        tz = b.z;
      } else {
        const s = (p.team ? OPP : SPOT)[i % 11];
        tx = Math.max(
          -26,
          Math.min(26, s[0] * d + b.x * 0.7 + (owner && owner.team == p.team ? 8 * d : 0)),
        );
        tz = s[1] * 1.15 + b.z * 0.25;
      }
      x = tx - o.x;
      z = tz - o.z;
      if (Math.hypot(x, z) < 0.4) x = z = 0;
    }
    move(p, x, z, sp, dt);
    if (owner == p) {
      if (p.keeper && p.cd < 0) pass(p);
    } else if (
      !setp &&
      p.cd <= 0 &&
      dist(o, b) < (p.keeper ? 1.7 : 1.1) &&
      b.y < (p.keeper ? 3 : 1.2)
    ) {
      if (!owner) {
        if (p.keeper && bv.length() > 18 && R() < 0.3) {
          p.cd = 0.5;
          say(`${p.name} can't hold it!`);
        } else {
          if (p.keeper && bv.length() > 12)
            say(one([`Brilliant save by ${p.name}!`, `${p.name} gathers safely.`]));
          owner = p;
          p.cd = p.keeper ? 1.2 : 0.3;
          if (!p.team && !p.keeper) ctl = p;
        }
      } else if (
        owner.team != p.team &&
        !owner.keeper &&
        R() < dt * (p.slide ? 14 : p == ctl ? 3 : 1 + level * 0.4)
      ) {
        if (
          R() <
          (p.slide ? (Math.cos(p.g.rotation.y - owner.g.rotation.y) > 0.5 ? 0.7 : 0.15) : 0.07)
        )
          foul(p, owner);
        else {
          tackles[p.team]++;
          owner.cd = 0.8;
          owner = p;
          p.cd = 0.5;
          if (!p.team) ctl = p;
          say(one([`Great tackle, ${p.name}!`, `${p.name} wins it back.`]));
        }
      }
    }
  });
  const b = ball.position;
  if (owner) {
    poss[owner.team] += dt;
    lastTeam = owner.team;
  }
  if (owner) {
    const a = owner.g.rotation.y;
    b.set(owner.g.position.x + Math.sin(a) * 0.7, 0.2, owner.g.position.z + Math.cos(a) * 0.7);
    bv.set(0, 0, 0);
    ball.rotation.x += dt * 5;
  } else {
    bv.y -= 18 * dt;
    b.addScaledVector(bv, dt);
    if (b.y < 0.2) {
      b.y = 0.2;
      bv.y *= -0.45;
    }
    const f = Math.pow(0.55, dt);
    bv.x *= f;
    bv.z *= f;
    ball.rotation.x += bv.z * dt * 3;
    ball.rotation.z -= bv.x * dt * 3;
    if (Math.abs(b.z) > 20.2) {
      throwIn(1 - lastTeam, b.x, Math.sign(b.z));
      return;
    }
    if (Math.abs(b.x) > 30) {
      if (Math.abs(b.z) < 4 && b.y < 3) {
        const t = b.x > 0 ? 0 : 1,
          s = P.filter((p) => p.team == t).sort(
            (a, c) => dist(a.g.position, b) - dist(c.g.position, b),
          )[0];
        score[t]++;
        const k = last_k || P[t * 11 + 10];
        goals.push(
          `${k.name}${k.team != t ? " (OG)" : ""} ${Math.min(90, ((time / len) * 90) | 0)}'`,
        );
        goal();
        say(`GOAL! What a moment for ${T[t ? opp : me].n}!`);
        banner(
          `GOAL!<small>${logo(T[t ? opp : me].n)} ${k.name} ${Math.min(90, ((time / len) * 90) | 0)}'</small>`,
          3400,
        );
        shotCam = 0;
        celebrate = {
          f: rec.slice(),
          t: 3.6,
          team: t,
          next: 1 - t,
          k,
          goalSide: t === 0 ? 1 : -1,
        };
      } else {
        b.x = Math.sign(b.x) * 30;
        bv.x *= -0.5;
        say("Off target!");
      }
    }
  }
  if (!half && time >= len / 2 && !replay) {
    half = true;
    banner(`HALF TIME<small>${T[me].n} ${score[0]} – ${score[1]} ${T[opp].n}</small>`, 2800);
    kickoff(1);
    wait = 2.8;
    return;
  }
  if (!replay && time >= len) {
    if (score[0] != score[1] || friendly || COMPS[S.c].l) end();
    else if (time - dt < len) say("Level at full time. The next goal wins!");
  }
}
function btn(t, f, on) {
  const b = document.createElement("button");
  b.textContent = t;
  b.onclick = f;
  if (on) b.className = "on";
  $("menu").append(b);
  return b;
}

/* ===== MENUS, SEASONS AND RESULTS ===== */
function screen(h) {
  $("menu").className = "";
  $("menu").style.display = "block";
  $("menu").innerHTML = h;
  $("touch").style.display = "none";
}
const shuffle = (a) =>
  a
    .map((v) => [R(), v])
    .sort((x, y) => x[0] - y[0])
    .map((v) => v[1]);
const save = () => {
  try {
    localStorage.setItem("season11", JSON.stringify(S));
  } catch (e) {}
};
function pairs() {
  const a = S.ids,
    l = COMPS[S.c].l;
  if (!l) return a.reduce((o, v, i) => (i % 2 || o.push([v, a[i + 1]]), o), []);
  const r = a.slice(1),
    n = S.round % (a.length - 1),
    x = [a[0], ...r.slice(n), ...r.slice(0, n)];
  return Array.from({ length: a.length / 2 }, (_, i) => [x[i], x[a.length - 1 - i]]);
}
function fixture() {
  const p = pairs().find((p) => p.includes(S.me));
  return p[0] == S.me ? p[1] : p[0];
}
function newSeason() {
  const ids = shuffle(COMPS[comp].t);
  S = { c: comp, me, ids, round: 0, tab: {}, done: "", log: "" };
  ids.forEach((i) => (S.tab[i] = [0, 0, 0, 0]));
  save();
  hub();
}
const sorted = () =>
  [...COMPS[S.c].t].sort(
    (a, b) =>
      S.tab[b][1] - S.tab[a][1] ||
      S.tab[b][2] - S.tab[b][3] - (S.tab[a][2] - S.tab[a][3]) ||
      S.tab[b][2] - S.tab[a][2],
  );
function result() {
  const l = COMPS[S.c].l,
    win = [],
    log = [];
  for (const [a, b] of pairs()) {
    let x, y;
    if (a == S.me) [x, y] = score;
    else if (b == S.me) [y, x] = score;
    else {
      const g = (p, q) => Math.max(0, Math.floor(R() * 3.6 + (T[p].r - T[q].r) / 12));
      x = g(a, b);
      y = g(b, a);
      if (!l && x == y) R() < 0.5 ? x++ : y++;
    }
    log.push(`${T[a].n} ${x}–${y} ${T[b].n}`);
    win.push(x > y ? a : b);
    for (const [t, f, v] of [
      [a, x, y],
      [b, y, x],
    ]) {
      const r = S.tab[t];
      r[0]++;
      r[1] += f > v ? 3 : f == v ? 1 : 0;
      r[2] += f;
      r[3] += v;
    }
  }
  S.log = log.join("<br>");
  S.round++;
  let champ = false;
  if (l) {
    if (S.round == S.ids.length - 1) {
      champ = sorted()[0] == S.me;
      S.done = champ ? "Champions!" : `Season over. ${T[sorted()[0]].n} take the title.`;
    }
  } else {
    S.ids = win;
    if (!win.includes(S.me)) S.done = "Knocked out";
    else if (win.length == 1) {
      champ = true;
      S.done = "Champions!";
    }
  }
  if (champ) {
    cups++;
    trophies.push(COMPS[S.c].n);
    store("gbTrophies", trophies);
    try {
      localStorage.setItem("cups", cups);
    } catch (e) {}
  }
  save();
}
function hub() {
  friendly = false;
  live = false;
  me = S.me;
  const c = COMPS[S.c];
  screen(`<div class="wrap"><h2>${c.n}</h2></div>`);
  const w = $("menu").firstChild,
    add2 = (h) => w.insertAdjacentHTML("beforeend", h);
  if (S.done) add2(`<h2>${S.done}</h2>`);
  else
    add2(
      `<p>${c.l ? `Matchday ${S.round + 1} of ${S.ids.length - 1}` : ["Round of 16", "Quarter-final", "Semi-final", "Final"][S.round]}: ${T[S.me].n} v ${T[fixture()].n}</p>`,
    );
  if (c.l)
    add2(
      '<table style="width:100%;text-align:left"><tr><th>Team<th>Played<th>Goal difference<th>Points</tr>' +
        sorted()
          .map((i) => {
            const r = S.tab[i];
            return `<tr style="color:${i == S.me ? "#ff9a2e" : "#fff"}"><td>${logo(T[i].n)} ${T[i].n}<td>${r[0]}<td>${r[2] - r[3]}<td>${r[1]}</tr>`;
          })
          .join("") +
        "</table>",
    );
  else if (!S.done)
    add2(
      "<p>" +
        pairs()
          .map((p) => p.map((i) => T[i].n).join(" v "))
          .join("<br>") +
        "</p>",
    );
  if (S.log) add2(`<p style="opacity:.7">Last round<br>${S.log}</p>`);
  if (!S.done) {
    const g = btn("Kick off", start);
    g.className = "go";
    w.append(g);
  }
  w.append(btn("Main menu", mainMenu));
}
/* ===== SAVED SETTINGS, CAREER RECORD AND TROPHY CABINET ===== */
const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch (e) {
    return fallback;
  }
};
const store = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {}
};
const career = load("gbCareer", { w: 0, d: 0, l: 0, gf: 0, ga: 0 });
const trophies = load("gbTrophies", []);

function saveSettings() {
  store("gbSettings", {
    level,
    len,
    view,
    form,
    voice,
    sound,
    mode,
    comp,
    quick,
    tod,
    stadiumPick,
  });
}

function loadSettings() {
  const saved = load("gbSettings", null);
  if (!saved) return;
  ({ level, len, view, form, voice, sound, mode, comp, tod, stadiumPick } = {
    ...{ level, len, view, form, voice, sound, mode, comp, tod, stadiumPick },
    ...saved,
  });
  Object.assign(quick, saved.quick);
  if (!FORM[form]) form = "4-3-3";
  SPOT = spots(form);
}

function record() {
  const [a, b] = score;
  career[a > b ? "w" : a < b ? "l" : "d"]++;
  career.gf += a;
  career.ga += b;
  store("gbCareer", career);
}

function cabinet() {
  const played = career.w + career.d + career.l;
  const cups = trophies.map((t) => `<span class="chip gold">🏆 ${t}</span>`).join("");
  return `<div class="chips"><span class="chip">Played ${played}</span><span class="chip">W ${career.w} · D ${career.d} · L ${career.l}</span><span class="chip">Goals ${career.gf}–${career.ga}</span>${cups}</div>`;
}

/* ===== ON-SCREEN MOMENTS: banners, kick-off intro, half-time ===== */
let half = false,
  bannerTimer = 0,
  celebrate = null,
  shotCam = 0,
  shotSide = 1,
  ordMode = "tele",
  camHold = 0,
  lastCamMode = "";

function banner(html, ms = 3000) {
  $("banner").innerHTML = html;
  $("banner").className = "show";
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => ($("banner").className = ""), ms);
}

/* ===== GOAL CELEBRATION: the scorer runs to the corner, teammates pile on, then the replay ===== */
function celebrationStar(c) {
  return c.k.team === c.team ? c.k : P[c.team * 11 + 10]; // for an own goal, celebrate with the striker
}

function runCelebration(dt) {
  const c = celebrate,
    star = celebrationStar(c),
    s = star.g.position,
    targetX = c.goalSide * 23,
    targetZ = 15; // towards the camera-side corner flag
  c.t -= dt;
  hype = Math.max(hype, 0.9);
  P.forEach((p) => {
    if (p.off) return;
    const o = p.g.position;
    if (p === star) {
      const arrived = Math.hypot(targetX - o.x, targetZ - o.z) < 1.5;
      move(p, arrived ? 0 : targetX - o.x, arrived ? 0 : targetZ - o.z, 8.5, dt);
      p.cheer = 0.5;
    } else if (p.team === c.team && !p.keeper && c.t < 3.1) {
      const gap = dist(o, s);
      move(p, gap > 2.6 ? s.x - o.x : 0, gap > 2.6 ? s.z - o.z : 0, 7.5, dt);
      if (gap < 7) p.cheer = 0.4;
    } else move(p, 0, 0, 0, dt);
  });
  if (c.t <= 0) {
    replay = { f: c.f, i: 0, next: c.next, k: c.k, goalSide: c.goalSide };
    celebrate = null;
  }
}

function showIntro() {
  $("intro").innerHTML =
    `${logo(T[me].n)}<b>${T[me].n}</b><em>VS</em><b>${T[opp].n}</b>${logo(T[opp].n)}`;
  $("intro").className = "";
  void $("intro").offsetWidth; // restart the animation
  $("intro").className = "play";
}

function statRow(label, a, b, left) {
  return `<div class="stat"><b>${a}</b><div><span>${label}</span><div class="bar"><i style="width:${left}%"></i></div></div><b>${b}</b></div>`;
}

/* ===== STADIUM AND TIME OF DAY PICKER ===== */
function stadiumHTML() {
  const cards = [
    { id: -1, name: "Auto", city: "Home ground of your team" },
    ...STADIUMS.map((st, id) => ({ id, ...st })),
  ]
    .map(
      (st) => `<button data-stadium="${st.id}" class="${st.id === stadiumPick ? "on" : ""}">
              <span class="pic" style="background-image:url('${PHOTOS[st.photo] || ""}')">${PHOTOS[st.photo] ? "" : st.id < 0 ? "🏟" : "⚽"}</span>
              <b>${st.name}</b><small>${st.city}</small></button>`,
    )
    .join("");
  const times = [
    ["night", "Night · floodlights on"],
    ["dusk", "Dusk"],
    ["day", "Day"],
  ]
    .map(
      ([id, label]) =>
        `<button data-tod="${id}" class="${id === tod ? "on" : ""}">${label}</button>`,
    )
    .join("");
  return `<div class="galleryWrap"><button class="arrow" data-scroll="-1" aria-label="Previous stadiums">‹</button><div class="gallery">${cards}</div><button class="arrow" data-scroll="1" aria-label="Next stadiums">›</button></div><div class="chips tod">${times}</div>`;
}

function previewStadium() {
  applyStadium(stadiumFor(me));
  applyTime(tod);
}

let galleryScroll = 0; // remembered so choosing a stadium does not jump the list back to the start

function bindStadium(root, refresh) {
  root.querySelectorAll("[data-stadium]").forEach((b) => {
    b.onclick = () => {
      stadiumPick = +b.dataset.stadium;
      refresh();
    };
  });
  root.querySelectorAll("[data-tod]").forEach((b) => {
    b.onclick = () => {
      tod = b.dataset.tod;
      refresh();
    };
  });
  const list = root.querySelector(".gallery");
  if (!list) return;
  const arrows = root.querySelectorAll("[data-scroll]");
  const updateArrows = () => {
    galleryScroll = list.scrollLeft;
    arrows[0].disabled = list.scrollLeft < 4;
    arrows[1].disabled = list.scrollLeft > list.scrollWidth - list.clientWidth - 4;
  };
  arrows.forEach((b) => {
    b.onclick = () => list.scrollBy({ left: +b.dataset.scroll * 330, behavior: "smooth" });
  });
  list.addEventListener("scroll", updateArrows);
  list.scrollLeft = galleryScroll;
  updateArrows();
}

/* ===== LANDING SCREEN: match-up card with quick match and competitions ===== */
let inWizard = false,
  friendly = false;
const quick = { me: 0, opp: 1 };

function mainMenu() {
  inWizard = false;
  $("menu").scrollTop = 0;
  home();
}

function teamOptions(selected) {
  const listed = new Set();
  return COMPS.map((comp) => {
    const fresh = comp.t.filter((i) => !listed.has(i));
    fresh.forEach((i) => listed.add(i));
    if (!fresh.length) return "";
    const options = fresh.map(
      (i) => `<option value="${i}" ${i === selected ? "selected" : ""}>${T[i].n}</option>`,
    );
    return `<optgroup label="${comp.n}">${options.join("")}</optgroup>`;
  }).join("");
}

function teamCard(side, title) {
  const team = T[quick[side]];
  const names = team.p.split(",");
  const stars = [...Array(11).keys()]
    .sort((a, b) => (team.ov?.[b] || 0) - (team.ov?.[a] || 0))
    .slice(0, 4)
    .map((i) => `<span>${names[i]}</span>`);
  return `<div class="team ${side}">
          <header><small>${title}</small><b>OVR ${team.r}</b></header>
          <div class="who">${logo(team.n)}<select data-side="${side}">${teamOptions(quick[side])}</select></div>
          <div class="kits">Kit <i style="background:${team.c}"></i><i style="background:${team.s}"></i></div>
          <div class="stars">${stars.join("")}</div>
        </div>`;
}

function choice(id, label, values, current) {
  const options = values.map(
    ([text, value]) =>
      `<option value="${value}" ${value == current ? "selected" : ""}>${text}</option>`,
  );
  return `<label>${label}<select id="${id}">${options.join("")}</select></label>`;
}

function landing() {
  saveSettings();
  live = false;
  replay = setp = ctl = null;
  P.forEach((player) => sc.remove(player.g));
  P = [];
  if (show) sc.remove(show.g);
  me = quick.me;
  show = makePlayer(0, 10, T[me], false);
  show.g.visible = false;

  screen(`<div class="landing">
          <div class="brand">
            <div><h1><img class="logo" src="${BRAND_LOGO}" alt="GoalBox" /></h1><p>11-a-side football · Trophies won: ${cups}</p></div>
            <nav><button class="on">Quick match</button><button id="competitions">Competitions</button></nav>
          </div>
          ${cabinet()}
          <div class="versus">
            ${teamCard("me", "Your team")}
            <div class="vs">VS<button id="swap">⇄ Swap</button></div>
            ${teamCard("opp", "Opponent")}
          </div>
          <div class="choices">
            ${choice(
              "formation",
              "Formation",
              Object.keys(FORM).map((k) => [k, k]),
              form,
            )}
            ${choice(
              "level",
              "Difficulty",
              [
                ["Amateur", 0],
                ["Professional", 1],
                ["Legend", 2],
              ],
              level,
            )}
            ${choice(
              "length",
              "Match length",
              [
                ["2 minutes", 120],
                ["3 minutes", 180],
                ["5 minutes", 300],
              ],
              len,
            )}
            ${choice(
              "camera",
              "Camera",
              CAMS.map((c, i) => [c[0], i]),
              view,
            )}
          </div>
          <h3 class="sub">Stadium and time of day</h3>
          ${stadiumHTML()}
          <button id="play">KICK OFF</button>
          ${S && !S.done ? '<button id="resume">Continue saved season</button>' : ""}
        </div>`);
  $("menu").className = "center";

  $("menu")
    .querySelectorAll("select[data-side]")
    .forEach((select) => {
      select.onchange = () => {
        const side = select.dataset.side;
        const other = side === "me" ? "opp" : "me";
        const team = Number(select.value);
        if (team === quick[other]) quick[other] = quick[side];
        quick[side] = team;
        landing();
      };
    });
  bindStadium($("menu"), landing);
  previewStadium();
  $("swap").onclick = () => {
    [quick.me, quick.opp] = [quick.opp, quick.me];
    landing();
  };
  $("formation").onchange = (e) => {
    form = e.target.value;
    SPOT = spots(form);
  };
  $("level").onchange = (e) => (level = Number(e.target.value));
  $("length").onchange = (e) => (len = Number(e.target.value));
  $("camera").onchange = (e) => (view = Number(e.target.value));
  $("play").onclick = () => {
    friendly = true;
    pick = [...Array(11).keys()];
    pickFor = null;
    start();
  };
  $("competitions").onclick = () => {
    inWizard = true;
    page = 0;
    home();
  };
  if ($("resume")) $("resume").onclick = hub;
}

function home() {
  if (!inWizard) return landing();
  saveSettings();
  live = false;
  replay = null;
  setp = null;
  const y = $("menu").scrollTop;
  screen(
    `<div class="wrap"><h1><img class="logo" src="${BRAND_LOGO}" alt="GoalBox" /></h1><p>Trophies won: ${cups}</p></div>`,
  );
  const w = $("menu").firstChild;
  P.forEach((p) => sc.remove(p.g));
  P = [];
  ctl = null;
  if (!COMPS[comp].t.includes(me)) me = COMPS[comp].t[0];
  if (show) sc.remove(show.g);
  show = makePlayer(0, 5, T[me], false);
  const sec = (h) => {
    w.insertAdjacentHTML("beforeend", `<h2>${h}</h2><div class="row"></div>`);
    return w.lastChild;
  };
  const opt = (h, list, cur, set) => {
    const r = sec(h);
    list.forEach(([n, v]) =>
      r.append(
        btn(
          n,
          () => {
            set(v);
            home();
          },
          cur == v,
        ),
      ),
    );
  };
  if (S && !S.done)
    sec("Saved season").append(btn(`Continue ${COMPS[S.c].n} with ${T[S.me].n}`, hub));
  opt(
    "Competition",
    COMPS.map((c, i) => [c.n, i]),
    comp,
    (v) => (comp = v),
  );
  let r = sec("Choose your team");
  COMPS[comp].t.forEach((i) => {
    const t = T[i],
      b = btn(
        "",
        () => {
          me = i;
          home();
        },
        me == i,
      );
    b.innerHTML = `<i class="kit" style="--c:${t.c};--s:${t.s};--t:${t.st || t.c}"></i>${logo(t.n)}${t.n}<small>Rating ${t.r}</small>`;
    r.append(b);
  });
  opt(
    "Formation",
    Object.keys(FORM).map((k) => [k, k]),
    form,
    (v) => {
      form = v;
      SPOT = spots(v);
    },
  );
  const t = T[me],
    nm = t.p.split(",");
  if (pickFor != me) {
    pickFor = me;
    pick = [...Array(11).keys()];
    sel = null;
  }
  const swap = (n) => {
    if (sel == null || sel == n) sel = sel == n ? null : n;
    else {
      const a = pick.indexOf(sel),
        b = pick.indexOf(n);
      if (a >= 0 || b >= 0) {
        if (a >= 0) pick[a] = n;
        if (b >= 0) pick[b] = sel;
      }
      sel = null;
    }
    home();
  };
  const card = (n) => {
    const e = btn(
      `<i style="background:${n ? t.c : "#ff9a2e"}">${t.num?.[n] || n + 1}</i><span>${nm[n]}</span><em>${t.ov?.[n] || ""}</em>`,
      () => swap(n),
      sel == n,
    );
    e.innerHTML = e.textContent;
    e.className += " card";
    return e;
  };
  w.insertAdjacentHTML(
    "beforeend",
    `<h2>${logo(t.n)} Starting XI · ${form}</h2><p>Tap two players to swap them.</p><div class="field"></div>`,
  );
  const F = w.lastChild;
  SPOT.forEach(([x, z], i) => {
    const e = card(pick[i]);
    e.style.left = 50 + z * 2.8 + "%";
    e.style.top = 88 - (x + 28) * 2.9 + "%";
    F.append(e);
  });
  r = sec("Substitutes");
  nm.forEach((_, n) => {
    if (!pick.includes(n)) r.append(card(n));
  });
  opt(
    "Difficulty",
    [
      ["Amateur", 0],
      ["Professional", 1],
      ["Legend", 2],
    ],
    level,
    (v) => (level = v),
  );
  opt(
    "Match length",
    [
      ["2 minutes", 120],
      ["3 minutes", 180],
      ["5 minutes", 300],
    ],
    len,
    (v) => (len = v),
  );
  opt(
    "Camera",
    CAMS.map((c, i) => [c[0], i]),
    view,
    (v) => (view = v),
  );
  opt(
    "Controls",
    [
      ["Keyboard", "keys"],
      ["Touch joystick", "touch"],
    ],
    mode,
    (v) => (mode = v),
  );
  r = sec("Sound");
  r.append(
    btn(
      "Commentary",
      () => {
        voice = !voice;
        home();
      },
      voice,
    ),
    btn(
      "Crowd",
      () => {
        sound = !sound;
        home();
      },
      sound,
    ),
  );
  w.insertAdjacentHTML("beforeend", "<h2>Stadium</h2>" + stadiumHTML());
  bindStadium(w, home);
  previewStadium();
  w.insertAdjacentHTML(
    "beforeend",
    "<p>WASD or arrows move. J passes. Hold K to power a shot and aim with up or down. K without the ball slides in, but a slide from behind is likely a foul. Shift sprints, Q switches, P pauses.</p>",
  );
  const go = btn(S && !S.done ? "Start new season (replaces saved)" : "Start season", () => {
    if (pick.length == 11) newSeason();
  });
  go.className = "go";
  w.append(go);
  wizard(w, go);
  $("menu").scrollTop = y;
}

/* ===== SETUP WIZARD: one page at a time with Back and Next ===== */
const PAGES = ["Competition", "Team", "Line-up", "Match settings"];
let page = 0;

function goToPage(n) {
  page = n;
  home();
  $("menu").scrollTop = 0;
}

function wizardButton(parent, label, onClick, active) {
  const button = btn(label, onClick, active);
  parent.append(button);
  return button;
}

function wizard(w, startButton) {
  // Each heading below marks where a new page begins.
  const firstHeading = { "Choose your team": 1, Formation: 2, Difficulty: 3 };
  let current = 0;
  for (const element of [...w.children]) {
    if (element.tagName === "H2" && element.textContent in firstHeading) {
      current = firstHeading[element.textContent];
    }
    if (element.tagName !== "H1") element.hidden = current !== page;
  }

  const tabs = document.createElement("div");
  tabs.className = "tabs";
  PAGES.forEach((name, i) =>
    wizardButton(tabs, `${i + 1}. ${name}`, () => goToPage(i), i === page),
  );
  wizardButton(tabs, "⌂ Home", mainMenu);
  w.querySelector("h1").after(tabs);

  const footer = document.createElement("div");
  footer.className = "footer";
  if (page > 0) wizardButton(footer, "← Back", () => goToPage(page - 1));
  if (page < PAGES.length - 1) {
    wizardButton(footer, "Next →", () => goToPage(page + 1)).className = "next";
  } else {
    startButton.hidden = false;
    startButton.className = "next";
    footer.append(startButton);
  }
  w.append(footer);
}
let off = null;
function pause() {
  if (!P.length || time < 0) return;
  if (!live && $("menu").dataset.p != "1") return;
  if (!live) {
    $("menu").dataset.p = "";
    live = true;
    $("menu").style.display = "none";
    $("touch").style.display = mode == "touch" ? "block" : "none";
    return;
  }
  live = false;
  off = null;
  paint();
}
function paint() {
  const names = T[me].p.split(","),
    onPitch = P.slice(1, 11).filter((p) => !p.off),
    bench = names.map((_, i) => i).filter((i) => i && !P.slice(0, 11).some((p) => p.idx == i)),
    minute = Math.min(90, ((time / len) * 90) | 0);
  screen(`<div class="wrap pause">
          <small>PAUSED · ${minute}'</small>
          <h2>${logo(T[me].n)}${T[me].n}<em>${score[0]} – ${score[1]}</em>${T[opp].n}${logo(T[opp].n)}</h2>
          <h3>Substitutions · ${subs} left</h3>
          <p class="hint">${off ? `Now choose who comes on for ${P[off].name}.` : "Tap a player on the pitch, then a player on the bench."}</p>
          <div class="chips squad">${onPitch.map((p) => `<button data-out="${P.indexOf(p)}" class="${off == P.indexOf(p) ? "on" : ""}">${p.name}</button>`).join("")}</div>
          <p class="hint">Bench</p>
          <div class="chips squad">${bench.map((i) => `<button data-in="${i}">${names[i]}</button>`).join("")}</div>
          <div class="choices">
            ${choice(
              "pcam",
              "Camera",
              CAMS.map((c, i) => [c[0], i]),
              view,
            )}
            ${choice(
              "pmode",
              "Controls",
              [
                ["Keyboard", "keys"],
                ["Touch joystick", "touch"],
              ],
              mode,
            )}
          </div>
          <div class="actions"><button id="resume">Resume match</button><button id="quit">Quit to menu</button></div>
        </div>`);
  $("menu").dataset.p = "1";
  document.querySelectorAll("[data-out]").forEach(
    (b) =>
      (b.onclick = () => {
        off = +b.dataset.out;
        paint();
      }),
  );
  document.querySelectorAll("[data-in]").forEach(
    (b) =>
      (b.onclick = () => {
        if (!off || !subs) return;
        const i = +b.dataset.in,
          old = P[off],
          q = makePlayer(0, i, T[me], false);
        q.g.position.copy(old.g.position);
        sc.remove(old.g);
        P[off] = q;
        if (ctl == old) ctl = q;
        if (owner == old) owner = q;
        subs--;
        off = null;
        say(`Substitution: ${q.name} replaces ${old.name}.`);
        paint();
      }),
  );
  $("pcam").onchange = (e) => (view = +e.target.value);
  $("pmode").onchange = (e) => (mode = e.target.value);
  $("resume").onclick = pause;
  $("quit").onclick = () => {
    $("menu").dataset.p = "";
    mainMenu();
  };
}
$("pz").onclick = pause;
function end() {
  live = false;
  $("menu").dataset.p = "";
  say(`Full time! ${score[0]} to ${score[1]}.`);
  const pc = Math.round((100 * poss[0]) / (poss[0] + poss[1] || 1));
  const bars = (a, b) => (a + b ? Math.round((100 * a) / (a + b)) : 50);
  const card = `<div class="wrap result"><small>FULL TIME</small>
          <h2>${logo(T[me].n)}${T[me].n}<em>${score[0]} – ${score[1]}</em>${T[opp].n}${logo(T[opp].n)}</h2>
          <p>${goals.join(" · ") || "No goals"}</p>
          ${statRow("Possession", pc + "%", 100 - pc + "%", pc)}
          ${statRow("Shots", ...shots, bars(...shots))}
          ${statRow("Tackles won", ...tackles, bars(...tackles))}
          ${statRow("Fouls", ...fouls, bars(...fouls))}
          ${statRow("Offsides", ...offs, bars(...offs))}
          ${statRow("Yellow cards", ...yellows, bars(...yellows))}
          ${statRow("Red cards", ...reds, bars(...reds))}</div>`;
  screen(card);
  record();
  if (friendly) {
    btn("Rematch", start, true);
    btn("Main menu", mainMenu, true);
  } else {
    result();
    btn("Continue", hub, true);
  }
}
let prev = 0;
const look = new V.Vector3(),
  aim = new V.Vector3(),
  want = new V.Vector3(),
  rc = $("radar").getContext("2d");

/* ===== CAMERAS AND DRAWING ===== */
/* ===== AUTO DIRECTOR =====
         Based on how broadcasts cover football: a high wide "tele" camera for live play, a camera
         high behind the goal for shots and penalties, a pitch-level camera for celebrations, close
         cameras for cards and throw-ins, and hard cuts between them instead of gliding. */
function ordinaryCamera() {
  const b = ball.position,
    duel =
      owner &&
      P.some((q) => !q.off && q.team != owner.team && dist(q.g.position, owner.g.position) < 2.2);
  const wanted =
    Math.abs(b.x) > 19 ? "live" : bv.length() > 24 ? "dynamic" : duel ? "duel" : "tele";
  if (wanted !== ordMode && camHold <= 0) {
    ordMode = wanted;
    camHold = 2.5; // do not flip-flop between ordinary cameras
  }
  return ordMode;
}

function chooseCamera(dt) {
  camHold -= dt;
  shotCam = Math.max(0, shotCam - dt);
  if (replay) return "replay";
  if (celebrate) return "celebrate";
  if (view) return "manual"; // the player locked a camera in the menu
  if (referee && referee.cardT > 0) return "card";
  if (setp?.throwIn) return "throw";
  if (setp?.pen) return "penalty";
  if (setp && Math.abs(ball.position.x) > 14) return "freekick";
  if (wait > 0) return "stadium";
  if (shotCam > 0) return "goalShot";
  return ordinaryCamera();
}

/** Puts `want` and `look` where the chosen camera belongs and returns its field of view. */
function frameCamera(mode, bx, bz) {
  const clampX = (x, m = 18) => Math.max(-m, Math.min(m, x));
  const standard = (i, k = 0.3) => {
    const [, height, back, fov] = CAMS[i],
      x = clampX(bx * 0.85);
    want.set(x, height, bz * k + back);
    look.set(x, 0, bz * k);
    endOn = false;
    return fov;
  };
  const behindGoal = (g) => {
    want.set(g * 39, 9.5, Math.max(-6, Math.min(6, bz * 0.3)));
    look.set(g * 19, 1.3, bz * 0.5);
    endOn = false;
    return 34;
  };
  switch (mode) {
    case "dynamic":
      return standard(4);
    case "live":
      return standard(6, 0.8);
    case "duel":
      return standard(7, 0.8);
    case "stadium":
      return standard(5);
    case "manual": {
      const c = view,
        [, height, back, fov] = CAMS[c];
      if (c === 8) {
        const at = ctl ? ctl.g.position : ball.position;
        want.set(at.x - back, height, at.z);
        look.set(at.x + 5, 1, at.z);
        endOn = true;
        return fov;
      }
      if (c === 9) {
        want.set(bx - back, height, bz * 0.5);
        look.set(bx + 4, 0, bz * 0.7);
        endOn = true;
        return fov;
      }
      return standard(c, c === 7 || c === 6 ? 0.8 : 0.3);
    }
    case "goalShot":
      return behindGoal(shotSide);
    case "celebrate": {
      const s = celebrationStar(celebrate).g.position;
      want.set(clampX(s.x * 0.85, 26), 2.1, Math.min(30, Math.max(16, s.z + 8)));
      look.set(s.x, 1.5, s.z);
      endOn = false;
      return 30;
    }
    case "replay": {
      const g = replay.goalSide;
      endOn = false;
      if (replay.i / replay.f.length < 0.6) {
        want.set(bx - g * 10, 3.8, bz + 10); // run-up from the side...
        look.set(bx + g, 1, bz);
        return 40;
      }
      return behindGoal(g); // ...then the finish from behind the net
    }
    case "card": {
      const [cx, cz] = referee.cardPos,
        r = referee.g.position;
      want.set(cx * 0.9 - 2, 2.6, cz + 8.5);
      look.set((cx + r.x) / 2, 1.4, (cz + r.z) / 2);
      endOn = false;
      return 30;
    }
    case "throw": {
      const q = setp.p.g.position;
      want.set(q.x - 6, 3.8, q.z - setp.side * 13);
      look.set(q.x, 1.6, q.z);
      endOn = false;
      return 36;
    }
    case "penalty":
    case "freekick": {
      const d = setp.p.team ? -1 : 1;
      want.set(bx - d * 9, 3.8, bz * 1.1);
      look.set(bx + d * 8, 0.8, bz * 0.6);
      endOn = d > 0;
      return 40;
    }
    default:
      return standard(1); // "tele": the high main camera
  }
}

function loop(t) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.04, (t - prev) / 1000 || 0);
  prev = t;
  if (live) {
    if (replay) {
      const f = replay.f[replay.i | 0];
      if (f) {
        replay.i += dt * 30;
        ball.position.fromArray(f.b);
        referee.g.position.set(f.r[0], 0, f.r[1]);
        referee.g.rotation.y = f.r[2];
        [referee.ph, referee.spd] = f.r.slice(3);
        pose(referee);
        P.forEach((p, i) => {
          const q = f.p[i];
          // Blend towards the next recorded frame so slow motion does not stutter.
          const n = (replay.f[(replay.i | 0) + 1] || f).p[i],
            a = replay.i % 1;
          p.g.position.set(q[0] + (n[0] - q[0]) * a, 0, q[1] + (n[1] - q[1]) * a);
          p.g.rotation.y = q[2];
          [p.ph, p.spd, p.kickT, p.dive, p.slide] = q.slice(3);
          p.cheer = p == replay.k && replay.i > replay.f.length - 40 ? 1 : 0;
          pose(p);
        });
        $("say").textContent = "Replay (press pass or shoot to skip)";
      } else {
        $("say").textContent = "";
        const n = replay.next;
        replay = null;
        kickoff(n);
      }
    } else {
      step(dt);
      if (referee) moveReferee(dt);
      if (live && !replay && !celebrate) {
        rec.push({
          b: ball.position.toArray(),
          r: [
            referee.g.position.x,
            referee.g.position.z,
            referee.g.rotation.y,
            referee.ph,
            referee.spd,
          ],
          p: P.map((p) => [
            p.g.position.x,
            p.g.position.z,
            p.g.rotation.y,
            p.ph,
            p.spd,
            p.kickT,
            p.dive,
            p.slide,
          ]),
        });
        if (rec.length > 200) rec.shift();
      }
    }
  }
  if (charge >= 0) {
    charge = Math.min(1, charge + dt * 1.3);
    if (owner != ctl) charge = -1;
  }
  if (referee) referee.g.visible = !show;
  hype = Math.max(0, hype - dt * 0.25);
  updateAds(t / 1000);
  updateCrowd(t / 1000);
  if (cg) {
    const v = !sound
      ? 0
      : live
        ? 0.22 + hype + Math.max(0, Math.abs(ball.position.x) - 18) * 0.02
        : 0.08;
    cg.gain.value += (v - cg.gain.value) * 0.05;
    beat += dt;
    if (live && beat > 0.42) {
      beat = 0;
      if (++tick % 8 < 5) tone(105, 55, 0.16, 0.22);
    }
  }
  const playing = $("menu").style.display == "none";
  $("say").style.display = playing ? "" : "none"; // no commentary text behind menus
  $("radar").style.display = $("bars").style.display = playing ? "block" : "none";
  ring.visible = !!ctl && !replay;
  $("pz").style.display = $("score").style.display = show ? "none" : "inline-block";
  if (ctl) {
    ring.position.x = ctl.g.position.x;
    ring.position.z = ctl.g.position.z;
    {
      const m = (time / len) * 90,
        h = `<b>${logo(T[me].n)}${code(T[me].n)}</b><em>${score[0]}</em><em>${score[1]}</em><b>${code(T[opp].n)}${logo(T[opp].n)}</b><em>${String(Math.min(90, m | 0)).padStart(2, "0")}:${String((m * 60) % 60 | 0).padStart(2, "0")}</em>`;
      if ($("score").innerHTML != h) $("score").innerHTML = h;
    }
    const [a, b] = $("bars").children;
    a.style.width = ctl.st * 100 + "%";
    b.style.width = Math.max(0, charge) * 100 + "%";
    rc.clearRect(0, 0, 180, 122);
    rc.strokeStyle = "#fff5";
    rc.strokeRect(6, 6, 168, 110);
    rc.strokeRect(90, 6, 0, 110);
    const dot = (o, c, r) => {
      rc.fillStyle = c;
      rc.beginPath();
      rc.arc(90 + o.x * 2.8, 61 + o.z * 2.75, r, 0, 7);
      rc.fill();
    };
    P.forEach((p) => dot(p.g.position, p == ctl ? "#ff9a2e" : p.team ? "#ff5a6e" : "#5ab4ff", 4));
    dot(ball.position, "#fff", 3);
  }
  const bx = ball.position.x,
    bz = ball.position.z,
    tall = cam.aspect < 1;
  let mode = "menu",
    fovBase = 42;
  if (show) {
    show.g.rotation.y += dt * 0.5;
    show.spd = 0;
    pose(show);
    want.set(-2.3, 1.9, 6);
    look.set(-2.3, 1.3, 0);
    if (!inWizard) {
      want.set(Math.sin(t / 12000) * 28, 18, 36);
      look.set(0, 0, 0);
    }
    endOn = false;
  } else {
    mode = chooseCamera(dt);
    fovBase = frameCamera(mode, bx, bz);
  }
  const fov = tall ? Math.min(70, fovBase * 1.7) : fovBase;
  if (mode !== lastCamMode) {
    // A TV director cuts between cameras instead of gliding.
    cam.position.copy(want);
    aim.copy(look);
    cam.fov = fov;
    cam.updateProjectionMatrix();
    lastCamMode = mode;
  }
  // Same easing speed on every device, for both position and aim.
  const ease = 1 - Math.exp(-4.5 * dt);
  cam.position.lerp(want, ease);
  aim.lerp(look, Math.min(1, ease * 1.4));
  cam.lookAt(aim);
  if (Math.abs(cam.fov - fov) > 0.05) {
    cam.fov += (fov - cam.fov) * ease;
    cam.updateProjectionMatrix();
  }
  cam.updateMatrixWorld();
  ren.render(sc, cam);
  const on = playing && ctl && !replay,
    foe =
      on &&
      (owner && owner.team
        ? owner
        : P.slice(11).sort(
            (a, b) => dist(a.g.position, ball.position) - dist(b.g.position, ball.position),
          )[0]);
  [
    [ctl, "tag", "pl"],
    [foe, "tag2", "pr"],
  ].forEach(([p, t, q]) => {
    const e = $(t),
      n = $(q);
    e.style.display = n.style.display = on ? "block" : "none";
    if (!on) return;
    tv.set(p.g.position.x, 2.4, p.g.position.z).project(cam);
    e.style.left = (tv.x + 1) * 50 + "%";
    e.style.top = (1 - tv.y) * 50 + "%";
    e.firstChild.textContent = p.name;
    n.textContent = `${T[p.team ? opp : me].num?.[p.idx] || p.idx + 1}  ${p.name}`;
    if (t == "tag2") e.style.display = owner == p ? "block" : "none";
  });
}
const tv = new V.Vector3(),
  code = (n) => {
    const w = n.split(" ");
    return (w.length > 1 ? w[0][0] + w[1].slice(0, 2) : n.slice(0, 3)).toUpperCase();
  };
cam.position.set(0, 17, 27);
loadSettings();
home();
requestAnimationFrame(loop);
setTimeout(() => $("splash").classList.add("gone"), 1500);
