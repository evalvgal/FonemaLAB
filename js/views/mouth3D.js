/** Vista 3D (Three.js): tall lateral i cara frontal, mogudes per la mateixa pose que abans. */
const T = window.THREE;
const X = x => (x - 200) / 50, Y = y => (220 - y) / 50; // coordenades de l'antic SVG -> 3D
const mat = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .6, side: T.DoubleSide, ...o });
const add = (parent, geo, m, x = 0, y = 0, z = 0) => {
  const mesh = new T.Mesh(geo, m); mesh.position.set(x, y, z); parent.add(mesh); return mesh;
};
const ball = (p, r, m, x, y, z, sx = 1, sy = 1, sz = 1) => {
  const b = add(p, new T.SphereGeometry(r, 32, 24), m, x, y, z); b.scale.set(sx, sy, sz); return b;
};
const tube = (p, pts, r, m) => add(p, new T.TubeGeometry(
  new T.CatmullRomCurve3(pts.map(a => new T.Vector3(...a))), 32, r, 10), m);

/** Volum extruït a partir d'un path en coordenades SVG: M x,y i després corbes C (6) o rectes L (2). */
function shape(cmds) {
  const s = new T.Shape();
  cmds.forEach(([c, ...v], i) => {
    const p = v.map((n, j) => (j % 2 ? Y(n) : X(n)));
    if (!i) s.moveTo(...p); else if (c === 'C') s.bezierCurveTo(...p); else s.lineTo(...p);
  });
  return s;
}
const solid = (s, depth) => new T.ExtrudeGeometry(s, {
  depth, curveSegments: 20, bevelThickness: .08, bevelSize: .04, bevelSegments: 4 });

function makeView(el, fov, half) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio * 1.5, 2.5));
  el.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'width:100%;height:100%;touch-action:none;cursor:grab';
  const scene = new T.Scene(), group = new T.Group(), camera = new T.PerspectiveCamera(fov, 1, .1, 100);
  scene.add(group, new T.HemisphereLight(0xffffff, 0x9a7b6a, .85));
  const sun = new T.DirectionalLight(0xffffff, .45); sun.position.set(-3, 4, 6); scene.add(sun);
  new ResizeObserver(() => {
    const w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = half / Math.tan(fov * Math.PI / 360) / Math.min(1, camera.aspect);
    camera.updateProjectionMatrix();
  }).observe(el);
  // Arrossega per girar; doble clic per tornar a la posició inicial
  let last = null;
  const cv = renderer.domElement, clamp = (v, m) => Math.max(-m, Math.min(m, v));
  cv.onpointerdown = e => { last = e; cv.setPointerCapture(e.pointerId); };
  cv.onpointerup = cv.onpointercancel = () => { last = null; };
  cv.onpointermove = e => {
    if (!last) return;
    group.rotation.y = clamp(group.rotation.y + (e.clientX - last.clientX) * .008, .8);
    group.rotation.x = clamp(group.rotation.x + (e.clientY - last.clientY) * .005, .35);
    last = e;
  };
  cv.ondblclick = () => group.rotation.set(0, 0, 0);
  return { renderer, scene, camera, group };
}

// ---------- VISTA LATERAL (tall sagital) ----------
function makeSide(el) {
  const v = makeView(el, 28, 3.25), g = new T.Group(); g.position.set(.1, -.65, 0); v.group.add(g);
  const skin = mat(0xf6c7a2), pink = mat(0xe56b78), white = mat(0xffffff, { roughness: .25 });
  const part = (cmds, m, z, depth) => add(g, solid(shape(cmds), depth), m, 0, 0, z);
  part([['M',210,36],['C',285,32,340,86,335,165],['C',332,208,310,242,292,265],['L',292,340],['L',185,340],['L',185,295],
    ['C',140,295,118,282,114,262],['C',110,244,102,228,96,216],['C',88,200,72,190,68,180],['C',64,169,78,154,96,138],['C',102,102,128,42,210,36]], skin, -1.1, .7);
  part([['M',108,116],['C',106,62,156,28,228,32],['C',294,35,344,82,338,152],['C',334,186,322,216,300,238],['C',295,212,288,184,268,162],
    ['C',250,142,232,126,232,96],['C',232,62,144,98,108,116]], mat(0x6c4e3d), -.4, .15);
  ball(g, .16, mat(0x2d3748), X(132), Y(132), -.3);
  tube(g, [[X(116),Y(118),-.25],[X(132),Y(110),-.2],[X(148),Y(117),-.25]], .05, mat(0x5b3f2e));
  // Cavitats
  part([['M',106,228],['C',108,200,130,184,166,184],['C',205,184,242,196,248,236],['L',248,332],['L',212,332],['L',212,268],['C',190,276,150,276,118,262]], mat(0x7a2b3a), -.35, .05);
  const nasal = mat(0xd98c80);
  part([['M',84,176],['C',105,160,128,146,164,146],['C',196,146,228,158,242,184],['C',230,188,218,188,205,181],['C',184,172,152,170,100,180]], nasal, -.33, .08);
  part([['M',112,194],['C',132,182,162,180,194,185],['L',194,193],['C',162,188,134,190,114,202]], mat(0xfad4b4), -.3, .6);
  const velum = new T.Group(); velum.position.set(X(192), Y(188), 0); g.add(velum);
  add(velum, solid(shape([['M',192,185],['C',208,187,224,192,234,204],['C',237,208,232,213,227,209],['C',218,200,205,195,192,193]]), .5), pink, -X(192), -Y(188), -.25);
  part([['M',108,198],['L',119,198],['L',119,214],['L',111,216]], white, -.15, .5);
  const jaw = part([['M',109,236],['L',120,236],['L',120,249],['L',111,249]], white, -.15, .5);
  const lip = mat(0xf0707a, { roughness: .4 });
  const upper = part([['M',93,204],['C',98,200,106,198,112,202],['C',112,210,106,216,96,215],['C',91,214,90,208,93,204]], lip, -.2, .65);
  const lower = part([['M',93,222],['C',98,218,106,220,112,226],['C',112,236,105,240,96,237],['C',91,235,90,226,93,222]], lip, -.2, .65);
  const tongue = add(g, new T.BufferGeometry(), mat(0xff6f7f, { roughness: .45 }), 0, 0, -.25);
  const cords = mat(0x94a3b8);
  [292, 301].forEach(y => tube(g, [[X(214),Y(y),.05],[X(230),Y(y+3),.3],[X(246),Y(y),.05]], .045, cords));
  const label = (text, x, y) => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 48;
    const k = c.getContext('2d'); k.font = 'bold 28px Nunito, sans-serif'; k.textAlign = 'center';
    k.lineWidth = 7; k.strokeStyle = '#fff'; k.strokeText(text, 128, 34); k.fillStyle = '#334155'; k.fillText(text, 128, 34);
    const s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), depthTest: false }));
    s.scale.set(1.6, .3, 1); s.position.set(X(x), Y(y), .7); g.add(s);
  };
  label('Cavitat nasal', 170, 134); label('Paladar', 170, 170); label('Llengua', 176, 272); label('Cordes vocals', 232, 322);
  const stream = color => Array.from({ length: 16 }, () => ball(g, .055, mat(color, { emissive: color, emissiveIntensity: .4 }), 0, 0, 0));
  return { ...v, g, nasal, velum, jaw, upper, lower, tongue, cords, oral: stream(0x14b8a6), nose: stream(0x2f8fe0), roof: 215 };
}

// ---------- VISTA FRONTAL (cara) ----------
/** Profunditat de la superfície de la cara en el punt (x, y). */
const surf = (x, y) => 1.5 * Math.sqrt(Math.max(.05, 1 - (x / 1.75) ** 2 - (y / 2.1) ** 2));
/** Malla adherida a la cara entre dues corbes top(u) i bot(u), amb u de -1 a 1. */
function patch(mesh, w, top, bot, lift, bulge) {
  const geo = new T.PlaneGeometry(2, 2, 40, 10), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i), t = (p.getY(i) + 1) / 2, x = u * w, y = bot(u) + (top(u) - bot(u)) * t;
    p.setXYZ(i, x, y, surf(x, y) + lift + bulge * Math.sin(Math.PI * t) * (1 - u ** 4));
  }
  geo.computeVertexNormals(); mesh.geometry.dispose(); mesh.geometry = geo;
}
function makeFront(el) {
  const v = makeView(el, 28, 2.85), g = v.group;
  const skin = mat(0xf7cba6), dark = mat(0x5b3f2e), white = mat(0xffffff, { roughness: .2 });
  const head = ball(g, 1, skin, 0, 0, 0);
  head.geometry = new T.SphereGeometry(1, 64, 48); head.geometry.scale(1.75, 2.1, 1.5); head.scale.set(1, 1, 1);
  const base = head.geometry.attributes.position.array.slice();
  add(g, new T.CylinderGeometry(.7, .8, 1.2, 32), skin, 0, -2.1, -.2);
  const hair = add(g, new T.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI * .31), mat(0x6c4e3d), 0, .1, 0);
  hair.scale.set(1.83, 2.18, 1.6);
  const eyes = [-1, 1].map(s => {
    ball(g, .36, skin, s * 1.8, .1, -.1, .6, 1.4, .8);
    ball(g, .18, mat(0xe0a283), s * 1.9, .1, .1, .45, 1.3, .6);
    const eye = new T.Group(); eye.position.set(s * .62, .42, surf(.62, .42) - .08); g.add(eye);
    ball(eye, .27, white, 0, 0, 0, 1.15, .85, .6);
    ball(eye, .13, mat(0x6b4226), 0, 0, .14, 1, 1, .4);
    ball(eye, .065, mat(0x111111), 0, 0, .19, 1, 1, .4);
    ball(eye, .032, mat(0xffffff, { emissive: 0xffffff }), -.05, .05, .22);
    tube(g, [.3, .62, .98].map((x, i) => { const y = [.82, .98, .83][i]; return [s * x, y, surf(x, y) + .06]; }), .055, dark);
    return eye;
  });
  tube(g, [[0, .4, surf(0, .4)], [0, .05, 1.62], [0, -.22, 1.78]], .11, skin);
  ball(g, .17, skin, 0, -.24, 1.66);
  [-1, 1].forEach(s => {
    ball(g, .12, skin, s * .17, -.28, 1.55);
    ball(g, .045, mat(0x8a4a3a), s * .1, -.37, 1.64, 1.4, .6, 1);
    ball(g, .24, mat(0xff9e9e, { transparent: true, opacity: .35 }), s * 1.05, -.35, surf(1.05, -.35) - .02, 1, .65, .25);
  });
  const piece = color => add(g, new T.BufferGeometry(), mat(color, { roughness: .4 }));
  return { ...v, head, base, eyes, inner: piece(0x561522), teethUp: piece(0xffffff), teethLow: piece(0xf1f1ec),
    tongue: piece(0xf4707e), lipUp: piece(0xd9606a), lipLow: piece(0xe56b74) };
}

let side, front, air = { oral: false, nasal: false, voiced: false };

export function render3D(pose) {
  if (!side) return;
  const q = pose.tongue, pts = [['M', q[0], q[1]]];
  for (let i = 2; i < 26; i += 6) pts.push(['C', ...q.slice(i, i + 6)]);
  const s = shape(pts);
  side.tongue.geometry.dispose(); side.tongue.geometry = solid(s, .55);
  // Punt més alt de la part central de la llengua, per fer passar l'aire per sobre
  side.roof = Math.min(...s.getPoints(12).filter(p => p.x > X(130) && p.x < X(200)).map(p => 220 - p.y * 50));
  side.jaw.position.y = -pose.jawY / 50;
  side.upper.position.set(-pose.lipRound / 50, -pose.lipUpperY / 50, -.2);
  side.lower.position.set(-pose.lipRound / 50, -pose.lipLowerY / 50, -.2);
  side.velum.rotation.z = -pose.velumDown * .35;
  side.nasal.color.set(pose.velumDown > .4 ? 0x8fcdf0 : 0xd98c80);

  const f = front, round = pose.lipRound;
  const w = Math.max(13, Math.min(48, 34 - round * 2.5)) * .024;
  const open = Math.max(.5, pose.jawY * 2.25 + (pose.lipLowerY - pose.lipUpperY) * .7) * .022;
  const cy = -.92, k = u => 1 - u * u;
  const top = u => cy + open * .2 * k(u), bot = u => cy - open * .8 * k(u);
  const thick = .23 + Math.max(0, round) * .008, out = .1 + Math.max(0, round) * .022;
  patch(f.inner, w, top, bot, .015, 0);
  patch(f.teethUp, w * .8, u => top(u * .8), u => Math.max(bot(u * .8), top(u * .8) - .17), .035, .02);
  patch(f.teethLow, w * .7, u => Math.min(top(u * .7), bot(u * .7) + .12), u => bot(u * .7), .03, .02);
  patch(f.tongue, w * .65, u => bot(u * .65) + open * .4 * k(u), u => bot(u * .65), .05, .08);
  patch(f.lipUp, w + .08, u => top(u) + thick * k(u) * (1 - .25 * Math.exp(-40 * u * u)) + .01, top, .04, out);
  patch(f.lipLow, w + .08, bot, u => bot(u) - thick * 1.25 * k(u) - .01, .04, out);
  // La mandíbula baixa amb l'obertura
  const p = f.head.geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = f.base[i * 3 + 1];
    p.setY(i, y - (y < -.9 ? open * .3 * Math.min(1, -.9 - y) : 0));
  }
  p.needsUpdate = true;
}

export function setAir(meta) {
  air = { oral: !!meta?.oralAir, nasal: !!meta?.nasal, voiced: !!meta?.voiced };
}

function flow(dots, on, pts, time) {
  const curve = new T.CatmullRomCurve3(pts.map(([x, y]) => new T.Vector3(X(x), Y(y), .5)));
  dots.forEach((d, i) => {
    d.visible = on;
    if (on) d.position.copy(curve.getPoint((i / dots.length + time * .35) % 1));
  });
}

function loop(ms) {
  const t = ms / 1000, mid = (190 + Math.max(196, side.roof)) / 2;
  flow(side.oral, air.oral, [[230,330],[230,260],[215,(mid + 215) / 2],[170,mid],[125,218],[95,219],[30,220]], t);
  flow(side.nose, air.nasal, [[230,330],[232,240],[222,192],[190,164],[140,163],[90,178],[30,176]], t);
  side.cords.color.set(air.voiced ? 0xff5a47 : 0x94a3b8);
  side.cords.emissive.set(air.voiced ? (Math.sin(t * 40) > 0 ? 0x992211 : 0x220000) : 0);
  const blink = t % 4 > 3.85 ? .1 : 1;
  front.eyes.forEach(e => { e.scale.y = blink; });
  [side, front].forEach(v => { if (v.renderer.domElement.offsetParent) v.renderer.render(v.scene, v.camera); });
  requestAnimationFrame(loop);
}

export function init3D() {
  const a = document.getElementById('view3dSide'), b = document.getElementById('view3dFront');
  try {
    side = makeSide(a); front = makeFront(b); requestAnimationFrame(loop);
  } catch (error) {
    side = null;
    a.textContent = 'No s’ha pogut carregar la vista 3D. Comprova la connexió i que el navegador tingui WebGL.';
    console.error(error);
  }
}
