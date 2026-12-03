/*
 * Lerngesellschaft: Butterfly World Engine v2 (WebGL2)
 * Combines a translucent iridescent gossamer 3D wing mesh, razor-sharp
 * typographic filigree glyphs, a sunlit Natural Earth 110m point cloud,
 * bioluminescent continent wake, armillary horizon arc, and optical bloom.
 */
(() => {
  'use strict';

  const TAU = Math.PI * 2;
  const DEG = Math.PI / 180;

  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0));
    return t * t * t * (t * (t * 6 - 15) + 10);
  };

  // Deterministic per-visit seed & smooth value noise
  const seedBuf = new Uint32Array(1);
  if (window.crypto && window.crypto.getRandomValues) {
    window.crypto.getRandomValues(seedBuf);
  } else {
    seedBuf[0] = (Date.now() ^ Math.floor(Math.random() * 4294967296)) >>> 0;
  }
  const visitSeed = seedBuf[0];

  function hash(v) {
    let n = visitSeed ^ Math.imul((v | 0) + 1, 0x9e3779b1);
    n = Math.imul(n ^ (n >>> 16), 0x7feb352d);
    n = Math.imul(n ^ (n >>> 15), 0x846ca68b);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  }

  function hashStatic(v) {
    let n = Math.imul((v | 0) + 137, 0x9e3779b1);
    n = Math.imul(n ^ (n >>> 16), 0x7feb352d);
    n = Math.imul(n ^ (n >>> 15), 0x846ca68b);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  }

  function noise1(ch, t, period) {
    const p = t / period + hash(ch + 1200) * 19;
    const k = Math.floor(p);
    const a = hash(ch * 4099 + k);
    const b = hash(ch * 4099 + k + 1);
    return (a + (b - a) * smoothstep(0, 1, p - k)) * 2 - 1;
  }

  // Vector & basis math
  const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross3 = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  const len3 = (a) => Math.hypot(a[0], a[1], a[2]);
  const norm3 = (a) => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  };
  const add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const scale3 = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

  function latLonToUnit(latDeg, lonDeg) {
    const lat = latDeg * DEG;
    const lon = lonDeg * DEG;
    return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
  }

  function unitToLatLon(u) {
    const lat = Math.asin(clamp(u[1], -1, 1)) / DEG;
    const lon = Math.atan2(u[0], u[2]) / DEG;
    return { lat, lon };
  }

  function buildEarthMatrix(yaw, pitch, tilt) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const ct = Math.cos(tilt), st = Math.sin(tilt);

    const r00 = cy,       r01 = 0,  r02 = sy;
    const r10 = sp * sy,  r11 = cp, r12 = -sp * cy;
    const r20 = -cp * sy, r21 = sp, r22 = cp * cy;

    return [
      ct * r00 - st * r10, ct * r01 - st * r11, ct * r02 - st * r12,
      st * r00 + ct * r10, st * r01 + ct * r11, st * r02 + ct * r12,
      r20,                 r21,                 r22,
    ];
  }

  function mulMat3Vec(m, v) {
    return [
      m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
      m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
      m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
    ];
  }

  function mulMat3TransposeVec(m, v) {
    return [
      m[0] * v[0] + m[3] * v[1] + m[6] * v[2],
      m[1] * v[0] + m[4] * v[1] + m[7] * v[2],
      m[2] * v[0] + m[5] * v[1] + m[8] * v[2],
    ];
  }

  function basisToQuat(b) {
    const m00 = b[0][0], m11 = b[1][1], m22 = b[2][2];
    const tr = m00 + m11 + m22;
    if (tr > 0) {
      const s = Math.sqrt(tr + 1) * 2;
      return [(b[1][2] - b[2][1]) / s, (b[2][0] - b[0][2]) / s, (b[0][1] - b[1][0]) / s, s * 0.25];
    }
    const i = m00 > m11 && m00 > m22 ? 0 : m11 > m22 ? 1 : 2;
    const j = (i + 1) % 3;
    const k = (i + 2) % 3;
    const s = Math.sqrt(1 + b[i][i] - b[j][j] - b[k][k]) * 2;
    const q = [0, 0, 0, 0];
    q[i] = s * 0.25;
    q[j] = (b[i][j] + b[j][i]) / s;
    q[k] = (b[i][k] + b[k][i]) / s;
    q[3] = (b[j][k] - b[k][j]) / s;
    return q;
  }

  function slerpBasis(a, b, u) {
    const qa = basisToQuat(a);
    const qb = basisToQuat(b);
    let cos = qa[0] * qb[0] + qa[1] * qb[1] + qa[2] * qb[2] + qa[3] * qb[3];
    if (cos < 0) {
      qb[0] = -qb[0]; qb[1] = -qb[1]; qb[2] = -qb[2]; qb[3] = -qb[3];
      cos = -cos;
    }
    const ang = Math.acos(Math.min(1, cos));
    const sin = Math.sin(ang);
    const wa = sin < 1e-4 ? 1 - u : Math.sin((1 - u) * ang) / sin;
    const wb = sin < 1e-4 ? u : Math.sin(u * ang) / sin;
    let x = qa[0] * wa + qb[0] * wb;
    let y = qa[1] * wa + qb[1] * wb;
    let z = qa[2] * wa + qb[2] * wb;
    let w = qa[3] * wa + qb[3] * wb;
    const l = Math.hypot(x, y, z, w) || 1;
    x /= l; y /= l; z /= l; w /= l;
    return [
      [1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w)],
      [2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w)],
      [2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)],
    ];
  }

  function makeBasisFromForwardUp(fwd, upHint) {
    const f = norm3(fwd);
    let r = cross3(f, upHint);
    if (len3(r) < 1e-4) r = cross3(f, [0, 0, 1]);
    r = norm3(r);
    const u = norm3(cross3(r, f));
    return [r, f, u];
  }

  // Natural Earth 110m point cloud + fine astronomical graticule + inclined armillary horizon ring
  function buildEarthPointCloud() {
    const raw = [];
    const encoded = window.societyEarthPoints;

    if (typeof encoded === 'string' && encoded.length > 100) {
      const bin = atob(encoded);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const view = new DataView(bytes.buffer);
      for (let i = 0; i + 4 < bytes.length; i += 5) {
        const lon = (view.getUint16(i, true) / 65535 * 360 - 180) * DEG;
        const lat = (view.getUint16(i + 2, true) / 65535 * 180 - 90) * DEG;
        const cls = bytes[i + 4];
        raw.push(
          Math.cos(lat) * Math.sin(lon),
          Math.sin(lat),
          Math.cos(lat) * Math.cos(lon),
          cls,
          hashStatic(i)
        );
      }
    } else {
      const N = 10000;
      const golden = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < N; i++) {
        const y = 1 - (i / (N - 1)) * 2;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const th = golden * i;
        const x = Math.cos(th) * r;
        const z = Math.sin(th) * r;
        const n = Math.sin(x * 3.1 + 0.5) * Math.cos(y * 2.7) + 0.5 * Math.sin(z * 4.3 - y * 2.1);
        const cls = n > 0.24 ? (n < 0.34 ? 2 : 1) : 0;
        raw.push(x, y, z, cls, hashStatic(i));
      }
    }

    // Whisper-fine astronomical graticule (class 3)
    for (let latDeg = -60; latDeg <= 60; latDeg += 30) {
      const lat = latDeg * DEG;
      for (let lonDeg = 0; lonDeg < 360; lonDeg += 2.5) {
        const lon = lonDeg * DEG;
        raw.push(
          Math.cos(lat) * Math.sin(lon),
          Math.sin(lat),
          Math.cos(lat) * Math.cos(lon),
          3,
          hashStatic(50000 + latDeg * 1000 + lonDeg * 10)
        );
      }
    }
    for (let lonDeg = 0; lonDeg < 360; lonDeg += 45) {
      const lon = lonDeg * DEG;
      for (let latDeg = -75; latDeg <= 75; latDeg += 2.5) {
        const lat = latDeg * DEG;
        raw.push(
          Math.cos(lat) * Math.sin(lon),
          Math.sin(lat),
          Math.cos(lat) * Math.cos(lon),
          3,
          hashStatic(90000 + lonDeg * 1000 + latDeg * 10)
        );
      }
    }

    // Subtle inclined celestial armillary orbital ring (class 4, radius 1.135)
    const ringCount = 360;
    const rOrb = 1.135;
    const tiltX = 23.4 * DEG;
    const tiltZ = -14.0 * DEG;
    const cx = Math.cos(tiltX), sx = Math.sin(tiltX);
    const cz = Math.cos(tiltZ), sz = Math.sin(tiltZ);
    for (let i = 0; i < ringCount; i++) {
      const a = (i / ringCount) * TAU;
      let px = Math.cos(a) * rOrb;
      let py = 0;
      let pz = Math.sin(a) * rOrb;
      // Rotate X then Z
      const y1 = py * cx - pz * sx;
      const z1 = py * sx + pz * cx;
      const x2 = px * cz - y1 * sz;
      const y2 = px * sz + y1 * cz;
      // Slight degree tick marker every 30 degrees
      const isMajor = (i % 30 === 0) ? 0.95 : 0.25;
      raw.push(x2, y2, z1, 4, isMajor);
    }

    return new Float32Array(raw);
  }

  // Crisp 16-glyph typographic atlas texture (1024x64)
  const GLYPHS = ['·', ',', ':', '+', '×', '*', 'x', 'o', '#', '%', '/', '\\', '|', '-', '~', '.'];

  function createGlyphAtlasCanvas() {
    const cell = 64;
    const c = document.createElement('canvas');
    c.width = cell * GLYPHS.length;
    c.height = cell;
    const g = c.getContext('2d');
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';

    for (let i = 0; i < GLYPHS.length; i++) {
      const ch = GLYPHS[i];
      const cx = (i + 0.5) * cell;
      const cy = cell * 0.52;
      if (ch === '·') {
        g.beginPath();
        g.arc(cx, cell * 0.5, 9.2, 0, TAU);
        g.fill();
      } else if (ch === '.') {
        g.beginPath();
        g.arc(cx, cell * 0.5, 6.0, 0, TAU);
        g.fill();
      } else if (ch === '+') {
        g.fillRect(cx - 13.5, cell * 0.5 - 2.3, 27, 4.6);
        g.fillRect(cx - 2.3, cell * 0.5 - 13.5, 4.6, 27);
      } else if (ch === '×') {
        g.save();
        g.translate(cx, cell * 0.5);
        g.rotate(Math.PI / 4);
        g.fillRect(-13.5, -2.2, 27, 4.4);
        g.fillRect(-2.2, -13.5, 4.4, 27);
        g.restore();
      } else if (ch === ':') {
        g.beginPath();
        g.arc(cx, cell * 0.34, 5.2, 0, TAU);
        g.arc(cx, cell * 0.66, 5.2, 0, TAU);
        g.fill();
      } else {
        g.font = '500 39px ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace';
        g.fillText(ch, cx, cy);
      }
    }
    return c;
  }

  // Exact 10-point Catmull-Rom butterfly wing silhouette
  const WING_OUTLINE = [
    [0.10, 0.63], [0.44, 0.83], [0.88, 0.91], [1.02, 0.67], [0.86, 0.40],
    [0.49, 0.25], [0.70, 0.10], [0.73, -0.045], [0.48, -0.13], [0.15, -0.025],
  ];

  function catmullRom(a, b, c, d, t) {
    return 0.5 * (
      2 * b +
      (-a + c) * t +
      (2 * a - 5 * b + 4 * c - d) * t * t +
      (-a + 3 * b - 3 * c + d) * t * t * t
    );
  }

  function sampleWingOutline(f) {
    const p = clamp(f) * (WING_OUTLINE.length - 1);
    const k = Math.min(WING_OUTLINE.length - 2, Math.floor(p));
    const t = p - k;
    const a = WING_OUTLINE[Math.max(0, k - 1)];
    const b = WING_OUTLINE[k];
    const c = WING_OUTLINE[k + 1];
    const d = WING_OUTLINE[Math.min(WING_OUTLINE.length - 1, k + 2)];
    return [
      catmullRom(a[0], b[0], c[0], d[0], t),
      catmullRom(a[1], b[1], c[1], d[1], t),
    ];
  }

  // Gossamer mesh grid dimensions per wing
  const MESH_F = 28;
  const MESH_U = 14;
  const MESH_OUTLINE = Array.from({ length: MESH_F }, (_, i) => {
    const f = i / (MESH_F - 1);
    const [x, y] = sampleWingOutline(f);
    return { f, x, y };
  });

  // Filigree glyph ribs & major anatomical veins
  const FEATHER_COUNT = 30;
  const RADIAL_STEPS = 18;
  const WING_RIBS = Array.from({ length: FEATHER_COUNT }, (_, i) => {
    const f = i / (FEATHER_COUNT - 1);
    const [x, y] = sampleWingOutline(f);
    return {
      f, x, y,
      isForewing: 1 - smoothstep(0.42, 0.56, f),
    };
  });

  const MAJOR_VEIN_FS = [0.05, 0.14, 0.23, 0.33, 0.43, 0.56, 0.68, 0.80, 0.91];
  const MAJOR_VEINS = MAJOR_VEIN_FS.map((f) => {
    const [x, y] = sampleWingOutline(f);
    return { f, x, y, isForewing: 1 - smoothstep(0.42, 0.56, f) };
  });

  const RIM_SAMPLES = Array.from({ length: 84 }, (_, i) => {
    const f = i / 83;
    const [x, y] = sampleWingOutline(f);
    return { f, x, y, isForewing: 1 - smoothstep(0.42, 0.56, f) };
  });

  // Curated bilingual destinations around the world
  const DESTINATIONS = [
    { de: 'Basel',         en: 'Basel',         lat:  47.5, lon:    7.6 },
    { de: 'Azoren',        en: 'Azores',        lat:  38.5, lon:  -27.2 },
    { de: 'Neuengland',    en: 'New England',   lat:  41.8, lon:  -71.4 },
    { de: 'Anden',         en: 'Andes',         lat: -12.0, lon:  -72.5 },
    { de: 'Mittelmeer',    en: 'Mediterranean', lat:  37.9, lon:   23.7 },
    { de: 'Ostafrika',     en: 'East Africa',   lat:  -1.3, lon:   36.8 },
    { de: 'Himalaya',      en: 'Himalayas',     lat:  27.7, lon:   85.3 },
    { de: 'Kyoto',         en: 'Kyoto',         lat:  35.0, lon:  135.7 },
    { de: 'Kapstadt',      en: 'Cape Town',     lat: -33.9, lon:   18.4 },
    { de: 'Pazifikküste',  en: 'Pacific Coast', lat:  37.7, lon: -122.4 },
    { de: 'Tasmansee',     en: 'Tasman Sea',    lat: -33.8, lon:  151.2 },
  ].map((d) => ({ ...d, unit: latLonToUnit(d.lat, d.lon) }));

  // =========================================================================
  // WebGL2 Shaders
  // =========================================================================

  const FULLSCREEN_VS = `#version 300 es
    out vec2 vUv;
    void main() {
      vec2 p = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);
      vUv = p * 0.5 + 0.5;
      gl_Position = vec4(p, 0.0, 1.0);
    }
  `;

  // Pass 1a: Gallery obsidian sky + delicate starfield + physical Rayleigh/Mie atmosphere
  const SKY_ATMO_FS = `#version 300 es
    precision highp float;
    in vec2 vUv;
    out vec4 fragColor;

    uniform vec2 uRes;
    uniform vec2 uGlobeCenter;
    uniform float uGlobeRadius;
    uniform float uCamDist;
    uniform vec3 uSunDir;
    uniform float uTime;
    uniform vec2 uParallax;
    uniform float uDay;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    void main() {
      vec2 px = vUv * uRes;
      float distToGlobe = length(px - uGlobeCenter) / max(uGlobeRadius, 1.0);

      vec3 bgDeepNight = vec3(0.0196, 0.0314, 0.0667);  // #050811 obsidian midnight
      vec3 bgAmbientNight = vec3(0.036, 0.064, 0.135);
      vec3 bgDeepDay = vec3(0.9569, 0.9451, 0.9176);    // #f4f1ea warm archival cotton paper
      vec3 bgAmbientDay = vec3(0.918, 0.925, 0.936);

      vec3 bgDeep = mix(bgDeepNight, bgDeepDay, uDay);
      vec3 bgAmbient = mix(bgAmbientNight, bgAmbientDay, uDay);
      vec3 col = mix(bgDeep, bgAmbient, exp(-distToGlobe * distToGlobe * 0.42) * mix(0.58, 0.54, uDay));

      // Subtle far-field celestial pinpricks (restrained behind left typography, fade out by dawn)
      if (uDay < 0.99) {
        vec2 starUv = (px - uRes * 0.5 + uParallax * 28.0) / 148.0;
        vec2 cell = floor(starUv);
        vec2 f = fract(starUv) - 0.5;
        float rnd = hash21(cell);
        if (rnd > 0.74) {
          vec2 offset = vec2(hash21(cell + 17.1), hash21(cell + 89.3)) - 0.5;
          float d = length(f - offset * 0.72) * 148.0;
          float twinkle = 0.65 + 0.35 * sin(uTime * (0.4 + rnd * 0.85) + rnd * 47.0);
          float leftQuiet = mix(0.32, 1.0, smoothstep(0.05, 0.58, vUv.x));
          float star = exp(-d * d * 0.85) * (rnd - 0.74) * 1.25 * twinkle * leftQuiet * (1.0 - uDay);
          vec3 starCol = mix(vec3(0.70, 0.82, 0.98), vec3(0.97, 0.88, 0.72), fract(rnd * 21.7));
          col += starCol * star;
        }
      }

      // Exact analytic perspective ray-sphere Fresnel atmosphere
      vec2 delta = (px - uGlobeCenter) / max(uGlobeRadius, 1.0);
      float r = length(delta);

      float tanHalf = 1.0 / sqrt(uCamDist * uCamDist - 1.0);
      vec3 ro = vec3(0.0, 0.0, uCamDist);
      vec3 rd = normalize(vec3(delta * tanHalf, -1.0));

      float b = dot(ro, rd);
      float c = dot(ro, ro) - 1.0;
      float disc = b * b - c;

      vec3 sunNDir = normalize(uSunDir);
      vec3 limbDir = normalize(vec3(delta, 0.24));
      float sunLimb = clamp(dot(limbDir, sunNDir) * 0.5 + 0.5, 0.0, 1.0);
      vec3 sunlitAtmo = vec3(0.56, 0.79, 0.99);
      vec3 twilightAtmo = vec3(0.14, 0.26, 0.48);
      vec3 champagneRim = vec3(0.95, 0.84, 0.65);

      if (disc > 0.0) {
        float tHit = -b - sqrt(disc);
        vec3 hit = ro + rd * tHit;
        vec3 n = normalize(hit);
        vec3 v = -rd;
        float ndv = clamp(dot(n, v), 0.0, 1.0);
        float sunN = clamp(dot(n, sunNDir), 0.0, 1.0);

        float fresnel = pow(1.0 - ndv, 3.0);
        float crescent = pow(1.0 - ndv, 7.5) * smoothstep(0.35, 0.96, sunLimb);

        // Night: deep nocturnal planet interior with sunlit cerulean sheen
        vec3 globeNight = mix(vec3(0.018, 0.031, 0.070), vec3(0.050, 0.094, 0.184), pow(sunN, 1.1) * 0.82);
        vec3 innerRim = mix(twilightAtmo, sunlitAtmo, smoothstep(0.06, 0.86, sunLimb));
        globeNight += innerRim * fresnel * (0.18 + 0.56 * smoothstep(0.06, 0.92, sunLimb));
        globeNight += mix(sunlitAtmo, champagneRim, 0.34) * crescent * 0.68;

        // Day: sunlit porcelain-alabaster celestial globe with slate atmospheric limb
        vec3 globeDay = mix(vec3(0.842, 0.866, 0.898), vec3(0.974, 0.971, 0.962), pow(sunN, 0.88) * 0.92);
        globeDay = mix(globeDay, vec3(0.70, 0.77, 0.86), fresnel * (0.46 - 0.24 * sunLimb));
        globeDay = mix(globeDay, vec3(0.52, 0.63, 0.77), pow(1.0 - ndv, 5.5) * (0.24 - 0.10 * sunLimb));
        globeDay = mix(globeDay, vec3(0.992, 0.986, 0.968), crescent * 0.78);

        vec3 globeBody = mix(globeNight, globeDay, uDay);
        float edgeAA = 1.0 - smoothstep(0.991, 1.0, r);
        col = mix(col, globeBody, edgeAA);
      }

      // Exterior soft Rayleigh atmospheric corona (additive at night, subtle cool studio aura by day)
      if (r >= 0.985) {
        float h = max(0.0, r - 0.995);
        float outerTight = exp(-h * 15.5);
        float outerWide = exp(-h * 3.6);
        vec3 haloCol = mix(twilightAtmo, sunlitAtmo, smoothstep(0.14, 0.92, sunLimb));
        haloCol = mix(haloCol, champagneRim, smoothstep(0.75, 1.0, sunLimb) * outerTight * 0.25);
        float haloIntensity = outerTight * (0.17 + 0.38 * sunLimb) + outerWide * (0.04 + 0.12 * sunLimb);
        float edgeMask = smoothstep(0.982, 1.002, r);
        haloIntensity *= edgeMask;

        vec3 colNight = col + haloCol * haloIntensity;
        vec3 dayCoronaTarget = mix(vec3(0.79, 0.84, 0.91), vec3(0.988, 0.978, 0.954), smoothstep(0.42, 0.95, sunLimb));
        float dayCoronaMix = clamp((outerTight * 0.34 + outerWide * 0.13) * edgeMask, 0.0, 0.45);
        vec3 colDay = mix(col, dayCoronaTarget, dayCoronaMix);
        col = mix(colNight, colDay, uDay);
      }

      fragColor = vec4(col, 1.0);
    }
  `;

  // Pass 1b: Natural Earth 110m + Armillary Orbital Ring + 24-Point Golden Wake + Double-Ring Geodesic Ripples
  const EARTH_VS = `#version 300 es
    precision highp float;

    layout(location = 0) in vec3 aPos;
    layout(location = 1) in float aClass;  // 0 ocean, 1 land, 2 coast, 3 graticule, 4 armillary ring
    layout(location = 2) in float aRand;

    uniform mat3 uEarthMat;
    uniform vec2 uRes;
    uniform vec2 uGlobeCenter;
    uniform float uGlobeRadius;
    uniform float uCamDist;
    uniform float uDpr;
    uniform float uSizeScale;
    uniform vec3 uSunDir;
    uniform float uTime;
    uniform float uDay;

    uniform vec4 uFlyLocal;
    uniform vec4 uWake[24];
    uniform vec4 uRipples[4];
    uniform vec4 uHoverLocal;

    out float vGlyph;
    out vec4 vColor;

    void main() {
      // Special path: Inclined astronomical armillary ring (class 4)
      if (aClass > 3.5) {
        vec3 rp = aPos;
        float perspScale = uGlobeRadius * sqrt(uCamDist * uCamDist - 1.0) / (uCamDist - rp.z);
        vec2 screenPx = uGlobeCenter + rp.xy * perspScale;
        float screenR = length(screenPx - uGlobeCenter) / max(uGlobeRadius, 1.0);
        float behindMask = 1.0;
        if (rp.z < 0.0) {
          behindMask = smoothstep(0.99, 1.03, screenR);
        }
        vec2 ndc = (screenPx / uRes) * 2.0 - 1.0;
        gl_Position = vec4(ndc, 0.0, 1.0);
        float frontBoost = smoothstep(-0.8, 0.8, rp.z);
        float isMajor = step(0.5, aRand);
        vec3 ringNight = mix(vec3(0.46, 0.62, 0.82), vec3(0.92, 0.80, 0.56), isMajor * 0.72);
        vec3 ringDay = mix(vec3(0.32, 0.42, 0.56), vec3(0.64, 0.43, 0.14), isMajor * 0.85);
        vec3 ringCol = mix(ringNight, ringDay, uDay);
        float alphaNight = (0.065 + 0.095 * frontBoost + isMajor * 0.14) * behindMask;
        float alphaDay = (0.14 + 0.16 * frontBoost + isMajor * 0.24) * behindMask;
        float alpha = mix(alphaNight, alphaDay, uDay);
        gl_PointSize = (isMajor > 0.5 ? 4.4 : 2.6) * uDpr;
        vGlyph = isMajor > 0.5 ? 3.0 : 15.0;
        vColor = vec4(ringCol, alpha);
        return;
      }

      vec3 vp = uEarthMat * aPos;

      if (vp.z < -0.10) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        vColor = vec4(0.0);
        vGlyph = 0.0;
        return;
      }

      float perspScale = uGlobeRadius * sqrt(uCamDist * uCamDist - 1.0) / (uCamDist - vp.z);
      vec2 screenPx = uGlobeCenter + vp.xy * perspScale;
      vec2 ndc = (screenPx / uRes) * 2.0 - 1.0;
      gl_Position = vec4(ndc, 0.0, 1.0);

      float vis = smoothstep(-0.08, 0.16, vp.z);
      float sunRaw = dot(vp, normalize(uSunDir));
      float sun = clamp(sunRaw * 0.58 + 0.45, 0.0, 1.0);
      float dayMask = smoothstep(-0.22, 0.42, sunRaw);

      // 1. Live bioluminescent glow beneath butterfly
      float flyGlow = 0.0;
      if (uFlyLocal.w > 0.001) {
        float dFly = acos(clamp(dot(aPos, uFlyLocal.xyz), -1.0, 1.0));
        flyGlow = exp(-dFly * dFly * 17.0) * uFlyLocal.w;
        flyGlow += exp(-dFly * dFly * 4.2) * uFlyLocal.w * 0.28;
      }

      // 2. Persistent 24-point golden wake across continents & oceans
      float wakeGlow = 0.0;
      for (int i = 0; i < 24; i++) {
        float ws = uWake[i].w;
        if (ws > 0.002) {
          float dw = acos(clamp(dot(aPos, uWake[i].xyz), -1.0, 1.0));
          wakeGlow = max(wakeGlow, exp(-dw * dw * 46.0) * ws);
        }
      }

      // 3. Double-ring geodesic insight ripples
      float rippleGlow = 0.0;
      for (int i = 0; i < 4; i++) {
        float age = uRipples[i].w;
        if (age >= 0.0 && age < 3.8) {
          float dr = acos(clamp(dot(aPos, uRipples[i].xyz), -1.0, 1.0));
          float ring1 = dr - age * 0.62;
          float ring2 = dr - max(0.0, age - 0.32) * 0.48;
          float w1 = exp(-ring1 * ring1 * 155.0) * exp(-age * 0.98);
          float w2 = exp(-ring2 * ring2 * 180.0) * exp(-age * 1.25) * step(0.32, age) * 0.58;
          float core = exp(-dr * dr * 30.0) * exp(-age * 1.7) * 0.68;
          rippleGlow = max(rippleGlow, w1 + w2 + core);
        }
      }

      // 4. Subtle pointer lantern glow
      float hoverGlow = 0.0;
      if (uHoverLocal.w > 0.001) {
        float dh = acos(clamp(dot(aPos, uHoverLocal.xyz), -1.0, 1.0));
        hoverGlow = exp(-dh * dh * 26.0) * uHoverLocal.w * 0.58;
      }

      float awaken = clamp(flyGlow * 1.18 + wakeGlow * 0.88 + rippleGlow * 1.12, 0.0, 1.45);

      vec3 col;
      float alpha;
      float sizePx;
      float glyphIdx;

      if (aClass > 2.5) {
        // Fine astronomical graticule
        vec3 colNight = mix(vec3(0.24, 0.39, 0.60), vec3(0.96, 0.82, 0.55), clamp(awaken * 0.85 + hoverGlow * 0.4, 0.0, 1.0));
        vec3 colDay = mix(vec3(0.44, 0.53, 0.66), vec3(0.68, 0.45, 0.13), clamp(awaken * 0.90 + hoverGlow * 0.45, 0.0, 1.0));
        col = mix(colNight, colDay, uDay);
        float aNight = (0.075 + 0.095 * dayMask + awaken * 0.26 + hoverGlow * 0.16) * vis;
        float aDay = (0.11 + 0.11 * dayMask + awaken * 0.34 + hoverGlow * 0.20) * vis;
        alpha = mix(aNight, aDay, uDay);
        sizePx = (3.2 + awaken * 1.8) * uDpr;
        glyphIdx = 15.0;
      } else if (aClass > 1.5) {
        // Coastlines: sharp crystalline silver at night, crisp Prussian copperplate ink by day
        vec3 baseCoastNight = mix(vec3(0.32, 0.49, 0.72), vec3(0.88, 0.94, 0.99), sun);
        vec3 colNight = mix(baseCoastNight, vec3(1.0, 0.89, 0.65), clamp(awaken * 0.92 + hoverGlow * 0.38, 0.0, 1.0));
        vec3 baseCoastDay = mix(vec3(0.38, 0.47, 0.60), vec3(0.08, 0.16, 0.30), sun);
        vec3 colDay = mix(baseCoastDay, vec3(0.72, 0.43, 0.07), clamp(awaken * 0.94 + hoverGlow * 0.42, 0.0, 1.0));
        col = mix(colNight, colDay, uDay);
        float aNight = (0.34 + 0.58 * sun + awaken * 0.68 + hoverGlow * 0.30) * vis;
        float aDay = (0.36 + 0.52 * sun + awaken * 0.56 + hoverGlow * 0.26) * vis;
        alpha = mix(aNight, aDay, uDay);
        sizePx = (5.4 + sun * 2.3 + awaken * 3.0 + hoverGlow * 1.0) * uDpr;
        float gLevel = sun * 2.35 + awaken * 2.4 + aRand * 0.6;
        glyphIdx = gLevel > 3.2 ? 4.0 : gLevel > 2.0 ? 3.0 : gLevel > 1.1 ? 2.0 : 0.0;
      } else if (aClass > 0.5) {
        // Landmasses: sculpted slate-cerulean + night sparks at night, engraved steel-blue by day
        vec3 landShadow = vec3(0.15, 0.25, 0.43);
        vec3 landLit = vec3(0.50, 0.72, 0.88);
        vec3 colNight = mix(landShadow, landLit, sun);

        float nightSpark = (1.0 - smoothstep(-0.34, 0.10, sunRaw)) * step(0.88, aRand) * (1.0 - uDay);
        float sparkPulse = 0.62 + 0.38 * sin(uTime * 1.05 + aRand * 53.0);
        colNight = mix(colNight, vec3(0.97, 0.80, 0.48), nightSpark * 0.82);
        colNight = mix(colNight, vec3(0.99, 0.84, 0.55), clamp(awaken * 0.94 + hoverGlow * 0.35, 0.0, 1.0));

        vec3 baseLandDay = mix(vec3(0.56, 0.63, 0.73), vec3(0.25, 0.37, 0.52), sun);
        vec3 colDay = mix(baseLandDay, vec3(0.76, 0.48, 0.11), clamp(awaken * 0.94 + hoverGlow * 0.40, 0.0, 1.0));
        col = mix(colNight, colDay, uDay);

        float aNight = (0.18 + 0.44 * sun + nightSpark * 0.32 * sparkPulse + awaken * 0.60 + hoverGlow * 0.24) * vis;
        float aDay = (0.20 + 0.38 * sun + awaken * 0.54 + hoverGlow * 0.22) * vis;
        alpha = mix(aNight, aDay, uDay);
        sizePx = (4.8 + sun * 1.7 + nightSpark * 1.5 + awaken * 2.5) * uDpr;
        float gLevel = sun * 1.85 + awaken * 2.5 + aRand * 0.65;
        glyphIdx = gLevel > 3.1 ? 3.0 : gLevel > 1.7 ? 2.0 : gLevel > 0.9 ? 1.0 : 0.0;
      } else {
        // Oceans: nocturnal sapphire at night, pale azure cartographic stipple by day
        vec3 specDir = normalize(normalize(uSunDir) + vec3(0.0, 0.0, 1.0));
        float spec = pow(clamp(dot(vp, specDir), 0.0, 1.0), 10.0) * 0.34;
        vec3 baseOceanNight = mix(vec3(0.11, 0.21, 0.37), vec3(0.30, 0.50, 0.72), clamp(sun + spec, 0.0, 1.0));
        vec3 colNight = mix(baseOceanNight, vec3(0.62, 0.84, 0.90), clamp(awaken * 0.85 + hoverGlow * 0.42, 0.0, 1.0));

        vec3 baseOceanDay = mix(vec3(0.66, 0.74, 0.83), vec3(0.45, 0.58, 0.72), clamp(sun + spec * 0.6, 0.0, 1.0));
        vec3 colDay = mix(baseOceanDay, vec3(0.14, 0.49, 0.56), clamp(awaken * 0.88 + hoverGlow * 0.46, 0.0, 1.0));
        col = mix(colNight, colDay, uDay);

        float aNight = (0.07 + 0.14 * sun + spec * 0.24 + awaken * 0.36 + hoverGlow * 0.16) * vis;
        float aDay = (0.09 + 0.13 * sun + spec * 0.14 + awaken * 0.34 + hoverGlow * 0.16) * vis;
        alpha = mix(aNight, aDay, uDay);
        sizePx = (3.8 + spec * 1.6 + awaken * 1.8) * uDpr;
        glyphIdx = awaken > 0.45 ? 2.0 : 0.0;
      }

      float depthScale = mix(0.84, 1.12, clamp(vp.z * 0.5 + 0.5, 0.0, 1.0));
      gl_PointSize = clamp(sizePx * uSizeScale * depthScale, 1.5 * uDpr, 22.0 * uDpr);
      vGlyph = glyphIdx;
      vColor = vec4(col, clamp(alpha, 0.0, 1.0));
    }
  `;

  // Pass 1c-i: Translucent Iridescent Gossamer 3D Wing Mesh Shader
  const WING_MESH_VS = `#version 300 es
    precision highp float;

    layout(location = 0) in vec3 aViewPos;
    layout(location = 1) in vec3 aNormal;
    layout(location = 2) in vec2 aUv;

    uniform vec2 uRes;
    uniform vec2 uGlobeCenter;
    uniform float uGlobeRadius;
    uniform float uCamDist;

    out vec3 vViewPos;
    out vec3 vNormal;
    out vec2 vUv;

    void main() {
      float z = aViewPos.z;
      float perspScale = uGlobeRadius * sqrt(uCamDist * uCamDist - 1.0) / max(0.6, uCamDist - z);
      vec2 screenPx = uGlobeCenter + aViewPos.xy * perspScale;
      vec2 ndc = (screenPx / uRes) * 2.0 - 1.0;
      gl_Position = vec4(ndc, 0.0, 1.0);
      vViewPos = aViewPos;
      vNormal = aNormal;
      vUv = aUv;
    }
  `;

  const WING_MESH_FS = `#version 300 es
    precision highp float;

    in vec3 vViewPos;
    in vec3 vNormal;
    in vec2 vUv;
    out vec4 fragColor;

    uniform vec3 uSunDir;
    uniform float uTime;
    uniform float uCamDist;
    uniform float uDay;

    void main() {
      // Exact perspective ray-sphere Earth occlusion (matches camera at (0, 0, uCamDist))
      vec3 ro = vec3(0.0, 0.0, uCamDist);
      vec3 toP = vViewPos - ro;
      float distToP = length(toP);
      vec3 rd = toP / max(distToP, 0.0001);
      float b = dot(ro, rd);
      float occR = 0.992;
      float c = uCamDist * uCamDist - occR * occR;
      float disc = b * b - c;
      float vis = 1.0;
      if (disc > 0.0) {
        float tHit = -b - sqrt(disc);
        if (tHit > 0.0) {
          vis = 1.0 - smoothstep(tHit - 0.015, tHit + 0.035, distToP);
        }
      }
      if (vis < 0.005) discard;

      vec3 N = normalize(vNormal);
      vec3 V = normalize(vec3(0.0, 0.0, uCamDist) - vViewPos);
      vec3 L = normalize(uSunDir);

      float ndv = abs(dot(N, V));
      float ndl = clamp(abs(dot(N, L)) * 0.72 + 0.28, 0.0, 1.0);
      float fresnel = pow(1.0 - ndv, 2.2);

      float f = vUv.x;
      float u = vUv.y;
      float forewing = 1.0 - smoothstep(0.42, 0.56, f);

      // Thin-film iridescent color sweep driven by real 3D wing angle
      float iridPhase = (1.0 - ndv) * 2.4 + f * 1.15 + u * 0.75;
      float iridMix = 0.5 + 0.5 * sin(iridPhase * 2.2);
      float tipGold = smoothstep(0.32, 0.98, u) * (0.58 + forewing * 0.42);

      // Delicate procedural venation & stained-glass fenestration cells
      float veins = pow(0.5 + 0.5 * cos(f * 6.2831853 * 7.0), 14.0);
      float crossCell = 0.5 + 0.5 * sin(u * 26.0 - f * 6.0) * sin(f * 38.0 + u * 5.0);
      float travel = pow(0.5 + 0.5 * cos(u * 5.0 - uTime * 2.0 - f * 2.2), 2.0);
      float rimGlow = smoothstep(0.82, 1.0, u);

      // Night gossamer palette (luminous aqua, opal, champagne gold, pearl veins)
      vec3 innerNight = mix(vec3(0.24, 0.84, 0.90), vec3(0.56, 0.60, 0.98), iridMix);
      vec3 colNight = mix(innerNight, vec3(0.98, 0.78, 0.44), clamp(tipGold + fresnel * 0.35, 0.0, 1.0));
      colNight = mix(colNight, vec3(0.99, 0.96, 0.90), clamp(veins * 0.52 + travel * 0.24 * ndl + rimGlow * 0.35, 0.0, 0.82));

      // Day gossamer palette (stained-glass cerulean, royal indigo, antique ochre tips, crisp ink veins)
      vec3 innerDay = mix(vec3(0.06, 0.48, 0.58), vec3(0.22, 0.28, 0.68), iridMix);
      vec3 colDay = mix(innerDay, vec3(0.76, 0.45, 0.09), clamp(tipGold + fresnel * 0.32, 0.0, 1.0));
      colDay = mix(colDay, vec3(0.88, 0.60, 0.16), clamp(travel * 0.36 * ndl, 0.0, 0.45));
      colDay = mix(colDay, vec3(0.09, 0.15, 0.28), clamp(veins * 0.48 + rimGlow * 0.36, 0.0, 0.72));

      vec3 col = mix(colNight, colDay, uDay);

      // Keep inner membrane delicately translucent so continents remain visible through it
      float rootFade = smoothstep(0.02, 0.14, u);
      float alphaNight = (0.065 + crossCell * 0.075 + fresnel * 0.13 + veins * 0.15 + rimGlow * 0.18 + travel * 0.06)
        * (0.68 + ndl * 0.32) * rootFade * vis;
      float alphaDay = (0.115 + crossCell * 0.105 + fresnel * 0.17 + veins * 0.20 + rimGlow * 0.24 + travel * 0.07)
        * (0.72 + ndl * 0.28) * rootFade * vis;
      float alpha = mix(alphaNight, alphaDay, uDay);

      fragColor = vec4(col * alpha, alpha);
    }
  `;

  // Pass 1c-ii: Razor-Sharp Typographic Filigree Overlay + Drifting Motes
  const BUTTERFLY_VS = `#version 300 es
    precision highp float;

    layout(location = 0) in vec3 aViewPos;
    layout(location = 1) in vec4 aColor;
    layout(location = 2) in vec2 aMeta;

    uniform vec2 uRes;
    uniform vec2 uGlobeCenter;
    uniform float uGlobeRadius;
    uniform float uCamDist;
    uniform float uDpr;

    out float vGlyph;
    out vec4 vColor;

    void main() {
      float z = aViewPos.z;
      float perspScale = uGlobeRadius * sqrt(uCamDist * uCamDist - 1.0) / max(0.6, uCamDist - z);
      vec2 screenPx = uGlobeCenter + aViewPos.xy * perspScale;
      vec2 ndc = (screenPx / uRes) * 2.0 - 1.0;

      gl_Position = vec4(ndc, 0.0, 1.0);
      float depthScale = clamp(uCamDist / max(0.8, uCamDist - z), 0.72, 1.42);
      gl_PointSize = clamp(aMeta.y * uDpr * depthScale, 1.5 * uDpr, 28.0 * uDpr);
      vGlyph = aMeta.x;
      vColor = aColor;
    }
  `;

  const GLYPH_FS = `#version 300 es
    precision highp float;

    in float vGlyph;
    in vec4 vColor;
    out vec4 fragColor;

    uniform sampler2D uAtlas;
    uniform float uGlyphCount;

    void main() {
      if (vColor.a < 0.004) discard;
      float idx = floor(vGlyph + 0.5);
      vec2 padded = mix(vec2(0.06), vec2(0.94), gl_PointCoord);
      vec2 uv = vec2((idx + padded.x) / uGlyphCount, padded.y);
      float mask = texture(uAtlas, uv).a;
      float a = mask * vColor.a;
      if (a < 0.004) discard;
      fragColor = vec4(vColor.rgb * a, a);
    }
  `;

  // Pass 2: Optical Bloom Extraction
  const BLOOM_EXTRACT_FS = `#version 300 es
    precision highp float;
    in vec2 vUv;
    out vec4 fragColor;
    uniform sampler2D uScene;

    void main() {
      vec3 c = texture(uScene, vUv).rgb;
      float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
      float w = smoothstep(0.24, 0.85, lum);
      fragColor = vec4(c * w, 1.0);
    }
  `;

  // Pass 3: 9-tap Separable Gaussian Blur
  const BLUR_FS = `#version 300 es
    precision highp float;
    in vec2 vUv;
    out vec4 fragColor;
    uniform sampler2D uTex;
    uniform vec2 uDir;

    void main() {
      vec3 sum = texture(uTex, vUv).rgb * 0.22702703;
      sum += texture(uTex, vUv + uDir * 1.38461538).rgb * 0.31621622;
      sum += texture(uTex, vUv - uDir * 1.38461538).rgb * 0.31621622;
      sum += texture(uTex, vUv + uDir * 3.23076923).rgb * 0.07027027;
      sum += texture(uTex, vUv - uDir * 3.23076923).rgb * 0.07027027;
      fragColor = vec4(sum, 1.0);
    }
  `;

  // Pass 4: Final Filmic Composite + Dither
  const COMPOSITE_FS = `#version 300 es
    precision highp float;
    in vec2 vUv;
    out vec4 fragColor;

    uniform sampler2D uScene;
    uniform sampler2D uBloom;
    uniform float uDay;

    float ign(vec2 p) {
      return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
    }

    vec3 filmicSoft(vec3 x) {
      return x / (1.0 + x * 0.26);
    }

    void main() {
      vec3 scene = texture(uScene, vUv).rgb;
      vec3 bloom = texture(uBloom, vUv).rgb;
      vec3 nightCol = filmicSoft(scene + bloom * 0.50);
      vec3 col = mix(nightCol, scene, uDay);

      float n = (ign(gl_FragCoord.xy) + ign(gl_FragCoord.xy + vec2(17.0, 31.0)) - 1.0) / 255.0;
      col = clamp(col + n, 0.0, 1.0);
      fragColor = vec4(col, 1.0);
    }
  `;

  // =========================================================================
  // WebGL2 Helpers
  // =========================================================================

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(sh);
      gl.deleteShader(sh);
      throw new Error(`Shader compile failed: ${log}`);
    }
    return sh;
  }

  function createProgram(gl, vsSrc, fsSrc) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(prog);
      gl.deleteProgram(prog);
      throw new Error(`Program link failed: ${log}`);
    }
    return prog;
  }

  function createRenderTarget(gl, w, h) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return { fbo, tex, w, h };
  }

  // =========================================================================
  // World Engine Controller
  // =========================================================================

  window.createButterflyWorld = function createButterflyWorld(canvas, stageEl, options = {}) {
    const onTelemetry = typeof options.onTelemetry === 'function' ? options.onTelemetry : null;

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      return createCanvas2DFallback(canvas);
    }

    const skyProg = createProgram(gl, FULLSCREEN_VS, SKY_ATMO_FS);
    const earthProg = createProgram(gl, EARTH_VS, GLYPH_FS);
    const wingMeshProg = createProgram(gl, WING_MESH_VS, WING_MESH_FS);
    const flyProg = createProgram(gl, BUTTERFLY_VS, GLYPH_FS);
    const extractProg = createProgram(gl, FULLSCREEN_VS, BLOOM_EXTRACT_FS);
    const blurProg = createProgram(gl, FULLSCREEN_VS, BLUR_FS);
    const compProg = createProgram(gl, FULLSCREEN_VS, COMPOSITE_FS);

    const U = (prog, names) => {
      const o = {};
      for (const n of names) o[n] = gl.getUniformLocation(prog, n);
      return o;
    };

    const uSky = U(skyProg, ['uRes', 'uGlobeCenter', 'uGlobeRadius', 'uCamDist', 'uSunDir', 'uTime', 'uParallax', 'uDay']);
    const uEarth = U(earthProg, [
      'uEarthMat', 'uRes', 'uGlobeCenter', 'uGlobeRadius', 'uCamDist', 'uDpr', 'uSizeScale',
      'uSunDir', 'uTime', 'uDay', 'uFlyLocal', 'uWake', 'uRipples', 'uHoverLocal', 'uAtlas', 'uGlyphCount',
    ]);
    const uWingMesh = U(wingMeshProg, ['uRes', 'uGlobeCenter', 'uGlobeRadius', 'uCamDist', 'uSunDir', 'uTime', 'uDay']);
    const uFly = U(flyProg, ['uRes', 'uGlobeCenter', 'uGlobeRadius', 'uCamDist', 'uDpr', 'uAtlas', 'uGlyphCount']);
    const uExtract = U(extractProg, ['uScene']);
    const uBlur = U(blurProg, ['uTex', 'uDir']);
    const uComp = U(compProg, ['uScene', 'uBloom', 'uDay']);

    // Glyph atlas texture
    const atlasCanvas = createGlyphAtlasCanvas();
    const atlasTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, atlasTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    // Static Earth + Armillary VAO
    const earthData = buildEarthPointCloud();
    const earthPointCount = earthData.length / 5;
    const earthVao = gl.createVertexArray();
    gl.bindVertexArray(earthVao);
    const earthVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, earthVbo);
    gl.bufferData(gl.ARRAY_BUFFER, earthData, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 20, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 20, 16);
    gl.bindVertexArray(null);

    // Dynamic Gossamer Wing Mesh VAO + Static Index Buffer (2 wings * MESH_F * MESH_U)
    const wingVertsPerSide = MESH_F * MESH_U;
    const wingMeshVertCount = 2 * wingVertsPerSide;
    const wingMeshStrideFloats = 8; // pos(3), normal(3), uv(2)
    const wingMeshBuf = new Float32Array(wingMeshVertCount * wingMeshStrideFloats);

    const wingIndices = [];
    for (let s = 0; s < 2; s++) {
      const base = s * wingVertsPerSide;
      for (let fi = 0; fi < MESH_F - 1; fi++) {
        for (let ui = 0; ui < MESH_U - 1; ui++) {
          const a = base + fi * MESH_U + ui;
          const b = base + (fi + 1) * MESH_U + ui;
          const c = base + (fi + 1) * MESH_U + (ui + 1);
          const d = base + fi * MESH_U + (ui + 1);
          wingIndices.push(a, b, c, a, c, d);
        }
      }
    }
    const wingIndexArray = new Uint16Array(wingIndices);
    const wingMeshVao = gl.createVertexArray();
    gl.bindVertexArray(wingMeshVao);
    const wingMeshVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, wingMeshVbo);
    gl.bufferData(gl.ARRAY_BUFFER, wingMeshBuf.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 32, 24);
    const wingMeshIbo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, wingMeshIbo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, wingIndexArray, gl.STATIC_DRAW);
    gl.bindVertexArray(null);

    // Dynamic Butterfly Filigree & Motes VAO
    const MAX_FLY_VERTS = 6500;
    const flyStrideFloats = 9;
    const flyBuf = new Float32Array(MAX_FLY_VERTS * flyStrideFloats);
    const flyVao = gl.createVertexArray();
    gl.bindVertexArray(flyVao);
    const flyVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, flyVbo);
    gl.bufferData(gl.ARRAY_BUFFER, flyBuf.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 36, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 36, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 36, 28);
    gl.bindVertexArray(null);

    const emptyVao = gl.createVertexArray();

    let sceneRT = null;
    let bloomA = null;
    let bloomB = null;

    function destroyRT(rt) {
      if (!rt) return;
      gl.deleteFramebuffer(rt.fbo);
      gl.deleteTexture(rt.tex);
    }

    function ensureRenderTargets(pw, ph) {
      if (sceneRT && sceneRT.w === pw && sceneRT.h === ph) return;
      destroyRT(sceneRT);
      destroyRT(bloomA);
      destroyRT(bloomB);
      sceneRT = createRenderTarget(gl, pw, ph);
      const bw = Math.max(2, Math.floor(pw / 4));
      const bh = Math.max(2, Math.floor(ph / 4));
      bloomA = createRenderTarget(gl, bw, bh);
      bloomB = createRenderTarget(gl, bw, bh);
    }

    // Automatic Day / Night mode synchronized strictly with OS prefers-color-scheme
    const lightSchemeQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
    const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    let dayTarget = lightSchemeQuery && lightSchemeQuery.matches ? 1.0 : 0.0;
    let dayFactor = dayTarget;
    let themeFadeRaf = 0;
    let themeFadeTs = 0;

    function advanceDayFactor(dt) {
      if (Math.abs(dayFactor - dayTarget) < 0.0005) {
        dayFactor = dayTarget;
        return false;
      }
      dayFactor += (dayTarget - dayFactor) * (1 - Math.exp(-dt * 7.5));
      if (Math.abs(dayFactor - dayTarget) < 0.001) {
        dayFactor = dayTarget;
        return false;
      }
      return true;
    }

    // Viewport & DOM-synchronized framing across 320px phones to 5K ultrawides
    let cssW = 1, cssH = 1, dpr = 1, isMobile = false, isStacked = false;
    let globeCx = 0, globeCy = 0, globeRadius = 240, glyphScale = 1.0;
    const CAM_DIST = 4.6;
    const SUN_DIR = norm3([-0.56, 0.48, 0.67]);

    function updateLayout() {
      const rect = canvas.getBoundingClientRect();
      cssW = Math.max(1, rect.width);
      cssH = Math.max(1, rect.height);
      isMobile = cssW <= 960;
      // Keep HiDPI crisp while capping total GPU fill pixels on 4K/5K displays
      const rawDpr = Math.min(2.0, window.devicePixelRatio || 1);
      const maxPixels = 3600000;
      const areaDpr = Math.sqrt(maxPixels / Math.max(1, cssW * cssH));
      dpr = Math.max(1.0, Math.min(rawDpr, areaDpr));

      const pw = Math.max(2, Math.round(cssW * dpr));
      const ph = Math.max(2, Math.round(cssH * dpr));
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }

      const slotEl = document.getElementById('mobile-globe-slot');
      const slotStyle = slotEl ? window.getComputedStyle(slotEl) : null;
      isStacked = Boolean(slotEl && slotStyle && slotStyle.display !== 'none');

      if (isStacked) {
        // Locked full-viewport mobile/tablet framing centered smoothly inside the open globe slot
        const sr = slotEl.getBoundingClientRect();
        globeCx = sr.left + sr.width * 0.50;
        globeCy = sr.top + sr.height * 0.50;
        globeRadius = Math.max(82, Math.min(sr.width * 0.44, sr.height * 0.44, 225));
      } else {
        // Side-by-side framing synced directly to real editorial bounds (ultrawide, desktop, laptop, landscape phone)
        const textEl = document.querySelector('.editorial-inner');
        const shellEl = document.querySelector('.shell');
        const tr = textEl ? textEl.getBoundingClientRect() : null;
        const shr = shellEl ? shellEl.getBoundingClientRect() : null;

        const padGap = clamp(cssW * 0.038, 28, 84);
        const zoneLeft = tr ? Math.min(cssW * 0.56, tr.right + padGap) : cssW * 0.48;
        const zoneRight = shr ? Math.min(cssW - 14, shr.right + 56) : cssW - 18;
        const zoneW = Math.max(180, zoneRight - zoneLeft);
        const usableH = Math.max(200, cssH - 76);

        globeRadius = Math.max(95, Math.min(zoneW * 0.485, usableH * 0.438, 455));
        // Optically center in the open gallery zone with a gentle asymmetric lean
        globeCx = Math.min(cssW - globeRadius * 0.88, zoneLeft + zoneW * 0.51);
        globeCy = cssH * 0.505;
      }

      // Smooth continuous typographic glyph scale across 320px phones to 5K monitors
      glyphScale = clamp(Math.pow(globeRadius / 345, 0.45), 0.62, 1.18);
      ensureRenderTargets(pw, ph);
    }

    // =========================================================================
    // Interactive Globe Rotation, Parallax & Ray-Sphere Picker
    // =========================================================================

    let baseYaw = -0.34;
    let userPitch = 0.26;
    let velYaw = 0;
    let velPitch = 0;
    const AXIAL_TILT = -0.17;

    let pointerNormX = 0, pointerNormY = 0;
    let smoothParX = 0, smoothParY = 0;
    let hoverLocal = [0, 0, 1];
    let hoverStrength = 0;
    let hoverTarget = 0;

    let isDragging = false;
    let dragMoved = false;
    let dragStartX = 0, dragStartY = 0;
    let lastDragX = 0, lastDragY = 0;

    function getCurrentEarthMat() {
      const yaw = baseYaw + smoothParX * 0.062;
      const pitch = clamp(userPitch - smoothParY * 0.048, -0.62, 0.62);
      return buildEarthMatrix(yaw, pitch, AXIAL_TILT);
    }

    function pickGlobePoint(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const dx = (x - globeCx) / Math.max(globeRadius, 1);
      const dy = (globeCy - y) / Math.max(globeRadius, 1);
      const tanHalf = 1 / Math.sqrt(CAM_DIST * CAM_DIST - 1);
      const rd = norm3([dx * tanHalf, dy * tanHalf, -1]);
      const ro = [0, 0, CAM_DIST];
      const b = dot3(ro, rd);
      const c = CAM_DIST * CAM_DIST - 1;
      const disc = b * b - c;
      if (disc <= 0) return null;
      const tHit = -b - Math.sqrt(disc);
      const viewHit = norm3(add3(ro, scale3(rd, tHit)));
      const mat = getCurrentEarthMat();
      const localUnit = norm3(mulMat3TransposeVec(mat, viewHit));
      return { viewHit, localUnit };
    }

    // =========================================================================
    // 24-Point Wake Buffer & Geodesic Ripples
    // =========================================================================

    const WAKE_COUNT = 24;
    const wakeData = new Float32Array(WAKE_COUNT * 4);
    let wakeHead = 0;
    let wakeAccum = 0;

    function pushWakePoint(localUnit, strength) {
      const idx = wakeHead * 4;
      wakeData[idx] = localUnit[0];
      wakeData[idx + 1] = localUnit[1];
      wakeData[idx + 2] = localUnit[2];
      wakeData[idx + 3] = strength;
      wakeHead = (wakeHead + 1) % WAKE_COUNT;
    }

    const RIPPLE_COUNT = 4;
    const ripples = Array.from({ length: RIPPLE_COUNT }, () => ({ unit: [0, 0, 1], age: -1 }));
    let rippleHead = 0;
    const rippleUniform = new Float32Array(RIPPLE_COUNT * 4);

    function triggerRipple(localUnit) {
      ripples[rippleHead].unit = [localUnit[0], localUnit[1], localUnit[2]];
      ripples[rippleHead].age = 0;
      rippleHead = (rippleHead + 1) % RIPPLE_COUNT;
    }

    // =========================================================================
    // Perpetual Butterfly Flight Director + Live Telemetry
    // =========================================================================

    function slerpTangent(normalVec, fromHint, toHint, t) {
      // Smooth constant-rate turn strictly inside the horizon tangent plane (never flips at 180 deg)
      const up = norm3(normalVec);
      let a = sub3(fromHint, scale3(up, dot3(fromHint, up)));
      let b = sub3(toHint, scale3(up, dot3(toHint, up)));
      if (len3(a) < 1e-4) return len3(b) > 1e-4 ? norm3(b) : fromHint;
      if (len3(b) < 1e-4) return norm3(a);
      a = norm3(a);
      b = norm3(b);
      const side = norm3(cross3(up, a));
      const ang = Math.atan2(dot3(side, b), clamp(dot3(a, b), -1, 1));
      const theta = ang * clamp(t);
      return norm3(add3(scale3(a, Math.cos(theta)), scale3(side, Math.sin(theta))));
    }

    function makeSurfaceBasis(normalVec, forwardHint, bankRad = 0, pitchRad = 0) {
      // Guarantees dorsal-up orientation (normalVec) with zero gimbal-flip or tumbling
      const upBase = norm3(normalVec);
      // Project forwardHint strictly onto the tangent plane perpendicular to upBase
      let f = sub3(forwardHint, scale3(upBase, dot3(forwardHint, upBase)));
      if (len3(f) < 1e-4) {
        const fallback = Math.abs(upBase[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
        f = sub3(fallback, scale3(upBase, dot3(fallback, upBase)));
      }
      f = norm3(f);
      let r = norm3(cross3(f, upBase));
      let u = norm3(cross3(r, f));

      // Apply subtle graceful pitch (nose slightly up on flare) around right axis
      if (Math.abs(pitchRad) > 1e-4) {
        const cp = Math.cos(pitchRad), sp = Math.sin(pitchRad);
        const fP = add3(scale3(f, cp), scale3(u, sp));
        const uP = sub3(scale3(u, cp), scale3(f, sp));
        f = norm3(fP);
        u = norm3(uP);
      }

      // Apply subtle graceful bank around forward axis (capped to +/- 0.16 rad so it never rolls)
      if (Math.abs(bankRad) > 1e-4) {
        const cb = Math.cos(bankRad), sb = Math.sin(bankRad);
        const rB = add3(scale3(r, cb), scale3(u, sb));
        const uB = sub3(scale3(u, cb), scale3(r, sb));
        r = norm3(rB);
        u = norm3(uB);
      }

      return [r, f, u];
    }

    function defaultHeadingAt(unitPos) {
      const north = [0, 1, 0];
      let east = cross3(north, unitPos);
      if (len3(east) < 1e-3) east = [1, 0, 0];
      east = norm3(east);
      const tNorth = norm3(cross3(unitPos, east));
      // Graceful Northeast bearing matching the smooth monotonic arrival arc
      return norm3(add3(scale3(tNorth, 0.78), scale3(east, 0.62)));
    }

    let simTime = 0;
    let wingPhase = 0.6;
    let flightState = 'ARRIVAL';
    let stateTime = 0;
    let stateDuration = 5.4;
    let currentDestMeta = { de: DESTINATIONS[0].de, en: DESTINATIONS[0].en };

    let fromLocal = latLonToUnit(36, -26);
    let toLocal = DESTINATIONS[0].unit.slice();
    let fromHeadingLocal = defaultHeadingAt(DESTINATIONS[0].unit);
    let perchHeadingLocal = defaultHeadingAt(DESTINATIONS[0].unit);
    let flightCurveSide = 1;

    let telemetryAccum = 0;
    function emitTelemetry(pose, force = false) {
      if (!onTelemetry) return;
      if (!force && telemetryAccum < 0.22) return;
      telemetryAccum = 0;
      const ll = unitToLatLon(pose.localSubPoint);
      onTelemetry({
        state: flightState,
        lat: ll.lat,
        lon: ll.lon,
        placeDe: flightState === 'PERCHED' ? currentDestMeta.de : null,
        placeEn: flightState === 'PERCHED' ? currentDestMeta.en : null,
      });
    }

    // Persistent drifting 3D calligraphic stardust motes
    const MAX_MOTES = 180;
    const motes = [];
    let moteEmitAccum = 0;

    function spawnMote(viewPos, velView, warm, size) {
      if (motes.length >= MAX_MOTES) motes.shift();
      motes.push({
        pos: viewPos.slice(),
        vel: velView.slice(),
        age: 0,
        life: 2.2 + Math.random() * 2.2,
        warm,
        size,
        glyph: Math.random() < 0.6 ? 0 : Math.random() < 0.85 ? 1 : 3,
      });
    }

    function pickNextSunlitDestination(earthMat, currentUnit) {
      let bestIdx = -1;
      let bestScore = -1e9;
      for (let i = 0; i < DESTINATIONS.length; i++) {
        const u = DESTINATIONS[i].unit;
        const angDist = Math.acos(clamp(dot3(u, currentUnit), -1, 1));
        if (angDist < 0.55) continue;
        const vp = mulMat3Vec(earthMat, u);
        if (vp[2] < 0.36) continue;
        const sun = dot3(vp, SUN_DIR);
        const score = vp[2] * 1.2 + sun * 0.85 + Math.random() * 0.45;
        if (score > bestScore) {
          bestScore = score;
          bestIdx = i;
        }
      }
      if (bestIdx >= 0) {
        currentDestMeta = { de: DESTINATIONS[bestIdx].de, en: DESTINATIONS[bestIdx].en };
        return DESTINATIONS[bestIdx].unit.slice();
      }
      currentDestMeta = { de: null, en: null };
      const viewTarget = norm3([
        (Math.random() - 0.5) * 0.72,
        0.12 + (Math.random() - 0.35) * 0.62,
        0.82,
      ]);
      return norm3(mulMat3TransposeVec(earthMat, viewTarget));
    }

    function findNearestPlaceName(unit) {
      let best = null;
      let bestAng = 0.24; // ~14 deg proximity snaps to curated region name
      for (let i = 0; i < DESTINATIONS.length; i++) {
        const ang = Math.acos(clamp(dot3(unit, DESTINATIONS[i].unit), -1, 1));
        if (ang < bestAng) {
          bestAng = ang;
          best = DESTINATIONS[i];
        }
      }
      return best ? { de: best.de, en: best.en } : { de: null, en: null };
    }

    function computeFlightHeadings(startUnit, endUnit) {
      const chord = sub3(endUnit, startUnit);
      const startTan = sub3(chord, scale3(startUnit, dot3(chord, startUnit)));
      const endTan = sub3(chord, scale3(endUnit, dot3(chord, endUnit)));
      const endH = len3(endTan) > 1e-4 ? norm3(endTan) : defaultHeadingAt(endUnit);
      const startH = len3(startTan) > 1e-4 ? norm3(startTan) : defaultHeadingAt(startUnit);
      return { startH, endH };
    }

    function commandFlyTo(targetUnit, earthMat, currentPosView) {
      const currLocal = norm3(mulMat3TransposeVec(earthMat, norm3(currentPosView)));
      const arc = Math.acos(clamp(dot3(currLocal, targetUnit), -1, 1));
      if (arc < 0.12) return;
      // Capture current actual horizontal heading so takeoff has zero snap
      fromHeadingLocal = perchHeadingLocal.slice();
      fromLocal = currLocal;
      toLocal = targetUnit.slice();
      const { endH } = computeFlightHeadings(fromLocal, toLocal);
      perchHeadingLocal = endH;
      currentDestMeta = findNearestPlaceName(targetUnit);
      flightState = 'FLYING';
      stateTime = 0;
      stateDuration = clamp(3.6 + arc * 2.3, 3.8, 6.4);
      flightCurveSide = Math.random() < 0.5 ? 1 : -1;
    }

    function initReducedMotionPose() {
      flightState = 'PERCHED';
      stateTime = 4.0;
      stateDuration = 14.0;
      toLocal = DESTINATIONS[0].unit.slice();
      perchHeadingLocal = defaultHeadingAt(toLocal);
      fromHeadingLocal = perchHeadingLocal.slice();
      currentDestMeta = { de: DESTINATIONS[0].de, en: DESTINATIONS[0].en };
      for (let i = 0; i < 14; i++) {
        const u = i / 13;
        const p = norm3(mix3(latLonToUnit(38, -20), toLocal, u));
        pushWakePoint(p, 0.14 + u * 0.62);
      }
      triggerRipple(toLocal);
      ripples[0].age = 0.58;
    }

    function evaluateButterflyPose(earthMat) {
      const flySize = isMobile ? 0.37 : 0.33;
      const surfaceHeight = 1.0 + flySize * 0.105;

      const targetViewDir = mulMat3Vec(earthMat, toLocal);
      const targetPos = scale3(targetViewDir, surfaceHeight);
      const perchFwdView = mulMat3Vec(earthMat, perchHeadingLocal);
      const perchedBasis = makeSurfaceBasis(targetViewDir, perchFwdView, 0, 0);

      if (flightState === 'PERCHED') {
        return {
          pos: targetPos,
          basis: perchedBasis,
          settle: 1.0,
          size: flySize,
          localSubPoint: toLocal,
          proximity: 1.0,
          bankSin: 0,
        };
      }

      if (flightState === 'ARRIVAL') {
        const u = clamp(stateTime / stateDuration);
        // Smooth monotonic glide-to-rest easing (no speed spikes, no direction reversal)
        const ease = 1 - Math.pow(1 - u, 2.35);
        const settle = smoothstep(0.62, 1.0, u);

        // Single serene monotonic arc sweeping Northeast across sunlit Atlantic directly onto Europe
        const p0 = isStacked ? [-0.52, -0.02, 1.24] : [-0.58, 0.08, 1.30];
        const mid = mix3(p0, targetPos, 0.5);
        const p1 = [
          mix(p0[0], targetPos[0], 0.34) - 0.04,
          mix(p0[1], targetPos[1], 0.34) + 0.08,
          Math.max(p0[2], targetPos[2]) + 0.14,
        ];
        const p2 = [
          mix(mid[0], targetPos[0], 0.62),
          mix(mid[1], targetPos[1], 0.62) + 0.04,
          targetPos[2] + 0.22,
        ];
        const p3 = targetPos;

        const evalBezier = (e) => {
          const inv = 1 - e;
          let pt = [
            inv * inv * inv * p0[0] + 3 * inv * inv * e * p1[0] + 3 * inv * e * e * p2[0] + e * e * e * p3[0],
            inv * inv * inv * p0[1] + 3 * inv * inv * e * p1[1] + 3 * inv * e * e * p2[1] + e * e * e * p3[1],
            inv * inv * inv * p0[2] + 3 * inv * inv * e * p1[2] + 3 * inv * e * e * p2[2] + e * e * e * p3[2],
          ];
          // Guarantee flight path always clears Earth's surface even if user rotates the globe
          const minR = surfaceHeight + Math.sin(clamp(e) * Math.PI) * 0.20;
          const r = len3(pt);
          if (r < minR) pt = scale3(norm3(pt), minR);
          return pt;
        };

        let pos = evalBezier(ease);
        const flutter = (1 - settle) * Math.sin(u * Math.PI);
        pos[0] += Math.sin(simTime * 1.1) * 0.018 * flutter;
        pos[1] += Math.cos(simTime * 0.95) * 0.016 * flutter;
        const posR = len3(pos);
        if (posR < surfaceHeight) pos = scale3(norm3(pos), surfaceHeight);

        // Dorsal-up surface-referenced tangent heading: strictly monotonic, NEVER reverses or tumbles
        const nextPos = evalBezier(Math.min(1, ease + 0.025));
        const rawFwd = sub3(nextPos, pos);
        const dorsalUp = norm3(mix3(norm3(pos), targetViewDir, 0.45 + 0.55 * settle));
        const glideFwd = slerpTangent(
          dorsalUp,
          len3(rawFwd) > 1e-4 ? norm3(rawFwd) : perchFwdView,
          perchFwdView,
          smoothstep(0.55, 1.0, u)
        );
        const gentleFlare = 0.12 * Math.sin(u * Math.PI) * (1 - settle);
        const gentleBank = -0.09 * Math.sin(u * Math.PI) * (1 - settle);
        const basis = makeSurfaceBasis(dorsalUp, glideFwd, gentleBank, gentleFlare);

        const distFromSurface = Math.max(0, len3(pos) - 1.0);
        const localSubPoint = norm3(mulMat3TransposeVec(earthMat, norm3(pos)));
        const proximity = Math.exp(-distFromSurface * 1.75);

        return {
          pos,
          basis,
          settle,
          size: flySize * mix(1.05, 1.0, settle),
          localSubPoint,
          proximity,
          bankSin: clamp(gentleBank * 3.0, -0.5, 0.5),
        };
      }

      // 'FLYING' state: pure horizon-tangent curved flight with dorsal back always serenely outward
      const u = clamp(stateTime / stateDuration);
      const takeoff = smoothstep(0, 0.24, u);
      const landing = smoothstep(0.74, 1.0, u);
      const settle = Math.max(1 - takeoff, landing);

      const dotFT = clamp(dot3(fromLocal, toLocal), -0.999, 0.999);
      const omega = Math.acos(dotFT);
      const sinO = Math.sin(omega);
      const sideAxis = norm3(cross3(fromLocal, toLocal));

      function evalArc(tParam) {
        const e = smoothstep(0, 1, clamp(tParam));
        let sub;
        if (sinO < 1e-3) {
          sub = toLocal.slice();
        } else {
          const w0 = Math.sin((1 - e) * omega) / sinO;
          const w1 = Math.sin(e * omega) / sinO;
          sub = norm3(add3(scale3(fromLocal, w0), scale3(toLocal, w1)));
        }
        // Subtle single-bow arc (no sharp S-reversal!)
        const bow = Math.sin(e * Math.PI) * 0.10 * flightCurveSide;
        if (len3(sideAxis) > 0.5) {
          sub = norm3(add3(sub, scale3(sideAxis, bow)));
        }
        const alt = Math.pow(Math.sin(e * Math.PI), 0.85) * (0.28 + Math.min(0.24, omega * 0.16));
        const vDir = mulMat3Vec(earthMat, sub);
        return { pos: scale3(vDir, surfaceHeight + alt), sub, vDir, alt, bow };
      }

      const curr = evalArc(u);
      const ahead = evalArc(Math.min(1, u + 0.02));
      const behind = evalArc(Math.max(0, u - 0.02));
      // Strictly horizontal surface tangent (completely independent of climb/descent altitude -> ZERO nose-dive or tumble!)
      const surfaceTanLocal = sub3(ahead.sub, behind.sub);
      const travelTanView = len3(surfaceTanLocal) > 1e-5
        ? mulMat3Vec(earthMat, norm3(surfaceTanLocal))
        : perchFwdView;

      // Smoothly turn inside the horizon tangent plane: takeoff heading -> cruise tangent -> arrival heading
      const fromFwdView = mulMat3Vec(earthMat, fromHeadingLocal);
      let desiredFwd = travelTanView;
      if (u < 0.30) {
        desiredFwd = slerpTangent(curr.vDir, fromFwdView, travelTanView, smoothstep(0, 0.30, u));
      } else if (u > 0.70) {
        desiredFwd = slerpTangent(curr.vDir, travelTanView, perchFwdView, smoothstep(0.70, 1.0, u));
      }

      const gentleFlare = 0.11 * Math.sin(u * Math.PI) * (1 - settle);
      const gentleBank = clamp(flightCurveSide * 0.11 * Math.sin(u * Math.PI) * (1 - settle), -0.14, 0.14);
      const basis = makeSurfaceBasis(curr.vDir, desiredFwd, gentleBank, gentleFlare);

      return {
        pos: curr.pos,
        basis,
        settle: u > 0.5 ? landing : 1 - takeoff,
        size: flySize * mix(1.05, 1.0, settle),
        localSubPoint: curr.sub,
        proximity: Math.exp(-curr.alt * 2.0),
        bankSin: clamp(gentleBank * 3.0, -0.5, 0.5),
      };
    }

    // =========================================================================
    // Build Dual-Layer Butterfly: Gossamer Silk Mesh + Typographic Filigree
    // =========================================================================

    function buildButterflyGeometry(pose, dt) {
      let glyphCount = 0;
      const { pos: bp, basis: b, size, settle, bankSin } = pose;

      const flapDepth = mix(1.16, 0.54, settle) + noise1(16, simTime, 5.4) * 0.04;
      const effort = mix(1.0, 0.65, settle);
      const bodyBob = Math.sin(wingPhase - 0.7) * 0.022 * (1 - settle);
      const breadth = 0.98 + noise1(12, simTime, 8.2) * 0.02;

      function localToView(lx, ly, lz, isLeg = false) {
        let wx = bp[0] + (b[0][0] * lx + b[1][0] * ly + b[2][0] * lz) * size;
        let wy = bp[1] + (b[0][1] * lx + b[1][1] * ly + b[2][1] * lz) * size;
        let wz = bp[2] + (b[0][2] * lx + b[1][2] * ly + b[2][2] * lz) * size;

        // Hard radial clearance outside Earth so wings and body can never dip into the planet
        const minR = isLeg ? 1.001 : 1.012;
        const rLen = Math.hypot(wx, wy, wz);
        if (rLen < minR) {
          const s = minR / Math.max(rLen, 1e-4);
          wx *= s;
          wy *= s;
          wz *= s;
        }

        // Exact perspective ray-sphere occlusion from camera (0, 0, CAM_DIST)
        const toZ = wz - CAM_DIST;
        const distToP = Math.hypot(wx, wy, toZ);
        const rdZ = toZ / Math.max(distToP, 1e-4);
        const bDot = CAM_DIST * rdZ;
        const occR = 0.992;
        const cTerm = CAM_DIST * CAM_DIST - occR * occR;
        const disc = bDot * bDot - cTerm;
        let vis = 1.0;
        if (disc > 0) {
          const tHit = -bDot - Math.sqrt(disc);
          if (tHit > 0) {
            vis = 1.0 - smoothstep(tHit - 0.015, tHit + 0.035, distToP);
          }
        }
        return [wx, wy, wz, vis];
      }

      function pushGlyph(vx, vy, vz, r, g, bl, a, glyph, pxSize) {
        if (glyphCount >= MAX_FLY_VERTS || a < 0.005) return;
        const o = glyphCount * flyStrideFloats;
        flyBuf[o] = vx;
        flyBuf[o + 1] = vy;
        flyBuf[o + 2] = vz;
        flyBuf[o + 3] = r;
        flyBuf[o + 4] = g;
        flyBuf[o + 5] = bl;
        flyBuf[o + 6] = a;
        flyBuf[o + 7] = glyph;
        flyBuf[o + 8] = pxSize;
        glyphCount++;
      }

      function evalWingPoint(side, f, tx, ty, u, sidePhase, sideBend) {
        const ax = 0.022;
        const ay = 0.16 - f * 0.025;
        const bell = Math.sin(u * Math.PI);
        const edge = u * u * u;
        const localPhase = wingPhase - u * u * 0.68 - f * 0.18 + sidePhase;
        const stroke = localPhase + 0.20 * (1 - Math.cos(localPhase));
        const fold = 0.5 - 0.5 * Math.cos(stroke);
        const hinge = 0.08 + fold * flapDepth + edge * sideBend;
        const hc = Math.cos(hinge);
        const hs = Math.sin(hinge);
        const flex = Math.sin(localPhase - 0.65 + f * 3.0) * edge * 0.05;

        const radial = ax + (tx * breadth - ax) * u + bell * 0.022;
        const lx = side * radial * hc;
        const ly = ay + (ty - ay) * u + bell * (0.032 - f * 0.052) - 0.34 + flex + bodyBob;
        const lz = radial * hs * 0.62 + bell * (0.042 + sideBend) + flex * 0.45;

        const nLocal = norm3([-side * hs * 0.62, 0.08, hc]);
        const nView = norm3([
          b[0][0] * nLocal[0] + b[1][0] * nLocal[1] + b[2][0] * nLocal[2],
          b[0][1] * nLocal[0] + b[1][1] * nLocal[1] + b[2][1] * nLocal[2],
          b[0][2] * nLocal[0] + b[1][2] * nLocal[1] + b[2][2] * nLocal[2],
        ]);
        const irid = clamp(Math.abs(dot3(nView, SUN_DIR)) * 0.72 + Math.abs(nView[2]) * 0.35, 0, 1);

        return { lx, ly, lz, nView, irid, hc, bell };
      }

      function wingColor(f, u, isForewing, irid, travel, veinBoost) {
        const span = clamp(f * 0.85 + irid * 0.25);
        const goldFactor = clamp(u * u * (0.68 + isForewing * 0.36) + veinBoost * 0.28 + travel * 0.15 - 0.08);

        // Night filigree (luminous aqua, opal, champagne gold, pearl)
        const coolRN = mix(0.28, 0.60, span);
        const coolGN = mix(0.87, 0.66, span);
        const coolBN = mix(0.94, 0.99, span);
        const warmRN = mix(0.98, 1.0, irid);
        const warmGN = mix(0.79, 0.86, irid);
        const warmBN = mix(0.46, 0.64, irid);
        let rN = mix(coolRN, warmRN, goldFactor);
        let gN = mix(coolGN, warmGN, goldFactor);
        let bN = mix(coolBN, warmBN, goldFactor);
        const pearl = clamp(veinBoost * 0.45 + travel * 0.30 * irid, 0, 0.76);
        rN = mix(rN, 0.99, pearl);
        gN = mix(gN, 0.96, pearl);
        bN = mix(bN, 0.92, pearl);

        if (dayFactor < 0.001) return [rN, gN, bN];

        // Day filigree (cerulean teal, royal indigo, antique ochre tips, deep Prussian ink veins)
        const coolRD = mix(0.05, 0.20, span);
        const coolGD = mix(0.45, 0.26, span);
        const coolBD = mix(0.56, 0.65, span);
        const warmRD = mix(0.74, 0.85, irid);
        const warmGD = mix(0.43, 0.56, irid);
        const warmBD = mix(0.07, 0.14, irid);
        let rD = mix(coolRD, warmRD, goldFactor);
        let gD = mix(coolGD, warmGD, goldFactor);
        let bD = mix(coolBD, warmBD, goldFactor);
        const inkVein = clamp(veinBoost * 0.34, 0, 0.42);
        rD = mix(rD, 0.10, inkVein);
        gD = mix(gD, 0.15, inkVein);
        bD = mix(bD, 0.28, inkVein);
        const glint = clamp(travel * 0.34 * irid, 0, 0.42);
        rD = mix(rD, 0.86, glint);
        gD = mix(gD, 0.58, glint);
        bD = mix(bD, 0.16, glint);

        return [
          mix(rN, rD, dayFactor),
          mix(gN, gD, dayFactor),
          mix(bN, bD, dayFactor),
        ];
      }

      const dayAlphaBoost = mix(1.0, 1.18, dayFactor);

      const emitMotesNow = dt > 0 && (moteEmitAccum += dt * mix(34, 7.0, settle)) >= 1;
      if (emitMotesNow) moteEmitAccum %= 1;

      for (let sideIdx = 0; sideIdx < 2; sideIdx++) {
        const side = sideIdx === 0 ? -1 : 1;
        const sideBend = noise1(side < 0 ? 32 : 33, simTime, 6.5) * 0.024 + side * bankSin * 0.055;
        const sidePhase = noise1(side < 0 ? 44 : 45, simTime, 7.0) * 0.05 + side * bankSin * 0.12;

        // 1. Update 3D Translucent Gossamer Silk Wing Mesh
        const meshBase = sideIdx * wingVertsPerSide;
        for (let fi = 0; fi < MESH_F; fi++) {
          const mo = MESH_OUTLINE[fi];
          for (let ui = 0; ui < MESH_U; ui++) {
            const u = mix(0.03, 1.0, ui / (MESH_U - 1));
            const wp = evalWingPoint(side, mo.f, mo.x, mo.y, u, sidePhase, sideBend);
            const [wx, wy, wz] = localToView(wp.lx, wp.ly, wp.lz);
            const idx = (meshBase + fi * MESH_U + ui) * wingMeshStrideFloats;
            wingMeshBuf[idx] = wx;
            wingMeshBuf[idx + 1] = wy;
            wingMeshBuf[idx + 2] = wz;
            wingMeshBuf[idx + 3] = wp.nView[0];
            wingMeshBuf[idx + 4] = wp.nView[1];
            wingMeshBuf[idx + 5] = wp.nView[2];
            wingMeshBuf[idx + 6] = mo.f;
            wingMeshBuf[idx + 7] = u;
          }
        }

        // 2. Airy Typographic Scale Stippling (balanced negative space over silk)
        for (let ri = 0; ri < FEATHER_COUNT; ri++) {
          const rib = WING_RIBS[ri];
          for (let si = 2; si < RADIAL_STEPS - 1; si++) {
            const u = si / (RADIAL_STEPS - 1);
            const lace = 0.5 + 0.5 * Math.sin(rib.f * 44.0 + u * 8.0) * Math.sin(u * 30.0 - rib.f * 7.0);
            if (lace < 0.42 && u > 0.16 && u < 0.88) continue;

            const wp = evalWingPoint(side, rib.f, rib.x, rib.y, u, sidePhase, sideBend);
            const [wx, wy, wz, vis] = localToView(wp.lx, wp.ly, wp.lz + 0.004);
            if (vis < 0.02) continue;

            const travel = 0.5 + 0.5 * Math.cos(u * 5.2 - simTime * 1.9 - rib.f * 2.4);
            const [r, g, bl] = wingColor(rib.f, u, rib.isForewing, wp.irid, travel, 0.0);
            const alpha = Math.min(0.96, (0.18 + lace * 0.26 + travel * 0.16) * (0.5 + wp.bell * 0.5) * dayAlphaBoost) * vis;
            const glyph = lace > 0.84 && travel > 0.58 ? 3 : lace > 0.66 ? 2 : 0;
            const pxSize = (isMobile ? 4.2 : 5.0) + travel * 1.4;
            pushGlyph(wx, wy, wz, r, g, bl, alpha, glyph, pxSize);
          }
        }

        // 3. Luminous Architectural Wing Veins with Travelling Light
        for (let vi = 0; vi < MAJOR_VEINS.length; vi++) {
          const vn = MAJOR_VEINS[vi];
          const steps = 28;
          for (let si = 1; si <= steps; si++) {
            const u = si / steps;
            const wp = evalWingPoint(side, vn.f, vn.x, vn.y, u, sidePhase, sideBend);
            const [wx, wy, wz, vis] = localToView(wp.lx, wp.ly, wp.lz + 0.010);
            if (vis < 0.02) continue;

            const travel = Math.pow(0.5 + 0.5 * Math.cos(u * 4.8 - simTime * 2.2 - vi * 0.65), 2.0);
            const [r, g, bl] = wingColor(vn.f, u, vn.isForewing, wp.irid, travel, 0.88);
            const alpha = Math.min(0.98, (0.50 + travel * 0.44) * (1 - u * 0.14) * dayAlphaBoost) * vis;
            const glyph = travel > 0.62 ? 4 : u > 0.5 ? 3 : 2;
            const pxSize = (isMobile ? 5.0 : 6.2) + travel * 2.3;
            pushGlyph(wx, wy, wz, r, g, bl, alpha, glyph, pxSize);
          }
        }

        // 4. Jewel-Sharp Scalloped Golden Perimeter & Wingtip Motes
        for (let i = 0; i < RIM_SAMPLES.length; i++) {
          const rm = RIM_SAMPLES[i];
          const wp = evalWingPoint(side, rm.f, rm.x, rm.y, 1.0, sidePhase, sideBend);
          const [wx, wy, wz, vis] = localToView(wp.lx, wp.ly, wp.lz + 0.008);
          if (vis < 0.02) continue;

          const shimmer = 0.5 + 0.5 * Math.sin(simTime * 2.5 + rm.f * 20.0 + side);
          const [r, g, bl] = wingColor(rm.f, 1.0, rm.isForewing, wp.irid, shimmer, 0.78);
          const isTip = rm.f > 0.16 && rm.f < 0.44 ? 1.0 : 0.45;
          const alpha = Math.min(0.98, (0.64 + shimmer * 0.34) * (0.80 + isTip * 0.20) * dayAlphaBoost) * vis;
          const glyph = (i % 6 === 0) ? 5 : (i % 2 === 0) ? 4 : 3;
          const pxSize = (isMobile ? 5.2 : 6.4) + isTip * 1.9 + shimmer * 1.4;
          pushGlyph(wx, wy, wz, r, g, bl, alpha, glyph, pxSize);

          if (emitMotesNow && (i === 20 || i === 28 || i === 58) && Math.random() < 0.46) {
            const driftVel = [
              (Math.random() - 0.5) * 0.055,
              0.012 + Math.random() * 0.028,
              (Math.random() - 0.5) * 0.04,
            ];
            spawnMote([wx, wy, wz], driftVel, 0.72 + Math.random() * 0.28, (isMobile ? 3.8 : 4.6) + Math.random() * 1.8);
          }
        }
      }

      // 5. Six Articulated Legs Gripping the Curved Earth When Settled
      const legR = mix(0.90, 0.14, dayFactor);
      const legG = mix(0.85, 0.19, dayFactor);
      const legB = mix(0.76, 0.30, dayFactor);
      const legAlpha = mix(0.44, 0.58, dayFactor);
      if (settle > 0.02) {
        for (let side = -1; side <= 1; side += 2) {
          for (let leg = 0; leg < 3; leg++) {
            const fx = side * (0.105 + leg * 0.018);
            const fy = 0.08 - leg * 0.13;
            const footZ = (Math.sqrt(Math.max(0.01, 1 - size * size * (fx * fx + fy * fy))) - 1) / size - 0.105;
            for (let s = 0; s <= 6; s++) {
              const u = s / 6;
              const lx = fx * u;
              const ly = mix(0.05 - leg * 0.09, fy, u);
              const lz = mix(0.01, footZ, u) + Math.sin(u * Math.PI) * 0.028;
              const [wx, wy, wz, vis] = localToView(lx, ly, lz, true);
              if (vis < 0.02) continue;
              pushGlyph(wx, wy, wz, legR, legG, legB, legAlpha * settle * vis, 0, isMobile ? 3.6 : 4.2);
            }
          }
        }
      }

      // 6. Slender Thorax, Abdomen & Gracefully Curved Antennae
      const bodyR = mix(0.97, 0.09, dayFactor);
      const bodyG = mix(0.94, 0.14, dayFactor);
      const bodyB = mix(0.88, 0.25, dayFactor);
      const bodyBaseA = mix(0.38, 0.54, dayFactor);
      const bodyPeakA = mix(0.56, 0.44, dayFactor);
      for (let s = 0; s <= 24; s++) {
        const u = s / 24;
        const tail = (1 - u) * (1 - u);
        const lx = tail * bankSin * 0.024;
        const ly = -0.34 + u * 0.60 + bodyBob;
        const lz = 0.032 + tail * Math.sin(wingPhase - 0.9) * 0.014 * effort;
        const [wx, wy, wz, vis] = localToView(lx, ly, lz);
        if (vis < 0.02) continue;
        const thorax = Math.sin(u * Math.PI);
        pushGlyph(wx, wy, wz, bodyR, bodyG, bodyB, (bodyBaseA + thorax * bodyPeakA) * vis, 12, (isMobile ? 4.8 : 5.8) + thorax * 1.4);
      }

      const antStemR = mix(0.86, 0.13, dayFactor);
      const antStemG = mix(0.91, 0.19, dayFactor);
      const antStemB = mix(0.97, 0.32, dayFactor);
      const antTipR = mix(0.99, 0.74, dayFactor);
      const antTipG = mix(0.84, 0.45, dayFactor);
      const antTipB = mix(0.56, 0.08, dayFactor);
      for (let side = -1; side <= 1; side += 2) {
        for (let s = 0; s <= 12; s++) {
          const u = s / 12;
          const curl = Math.sin(u * Math.PI * 0.78);
          const flex = u * u * (Math.sin(simTime * 1.9 + side * 0.4) * 0.007 + bankSin * 0.018);
          const lx = side * (0.006 + u * 0.068 + curl * 0.016) + flex;
          const ly = 0.22 + u * 0.16 + bodyBob;
          const lz = 0.036 + u * 0.014;
          const [wx, wy, wz, vis] = localToView(lx, ly, lz);
          if (vis < 0.02) continue;
          const isTip = s === 12;
          pushGlyph(
            wx, wy, wz,
            isTip ? antTipR : antStemR,
            isTip ? antTipG : antStemG,
            isTip ? antTipB : antStemB,
            (isTip ? 0.90 : mix(0.58, 0.68, dayFactor) * (1 - u * 0.35)) * vis,
            isTip ? 0 : (side < 0 ? 10 : 11),
            isTip ? (isMobile ? 5.0 : 5.8) : (isMobile ? 4.2 : 4.8)
          );
        }
      }

      // 7. Calligraphic Drifting Wingtip Motes
      const moteAlphaScale = mix(0.68, 0.56, dayFactor);
      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        if (dt > 0) {
          m.age += dt;
          if (m.age >= m.life) {
            motes.splice(i, 1);
            continue;
          }
          m.pos[0] += m.vel[0] * dt;
          m.pos[1] += m.vel[1] * dt;
          m.pos[2] += m.vel[2] * dt;
          m.vel[0] *= 0.985;
          m.vel[1] *= 0.985;
          m.vel[2] *= 0.985;
        }
        const tLife = m.age / m.life;
        const fade = Math.sin(tLife * Math.PI) * (1 - tLife * 0.42);
        const r = mix(mix(0.60, 0.99, m.warm), mix(0.10, 0.76, m.warm), dayFactor);
        const g = mix(mix(0.88, 0.84, m.warm), mix(0.48, 0.47, m.warm), dayFactor);
        const bl = mix(mix(0.96, 0.55, m.warm), mix(0.58, 0.10, m.warm), dayFactor);
        pushGlyph(m.pos[0], m.pos[1], m.pos[2], r, g, bl, fade * moteAlphaScale, m.glyph, m.size * (1 - tLife * 0.28));
      }

      return glyphCount;
    }

    // =========================================================================
    // Frame Loop & Multi-Pass WebGL2 Render
    // =========================================================================

    let paused = false;
    let rafId = 0;
    let lastTs = 0;
    let lastPose = null;

    function stepSimulation(dt) {
      simTime += dt;
      telemetryAccum += dt;
      advanceDayFactor(dt);

      if (!isDragging) {
        baseYaw += (TAU / 195) * dt + velYaw * dt;
        userPitch = clamp(userPitch + velPitch * dt, -0.58, 0.58);
        const decay = Math.pow(0.05, dt);
        velYaw *= decay;
        velPitch *= decay;
      }

      const lerpRate = 1 - Math.exp(-dt * 6.5);
      smoothParX += (pointerNormX - smoothParX) * lerpRate;
      smoothParY += (pointerNormY - smoothParY) * lerpRate;
      hoverStrength += (hoverTarget - hoverStrength) * (1 - Math.exp(-dt * 8.0));

      for (let i = 0; i < RIPPLE_COUNT; i++) {
        if (ripples[i].age >= 0) {
          ripples[i].age += dt;
          if (ripples[i].age > 4.0) ripples[i].age = -1;
        }
      }

      // 9-second graceful golden wake persistence across Earth's continents
      const wakeDecay = Math.exp(-dt * 0.24);
      for (let i = 0; i < WAKE_COUNT; i++) {
        wakeData[i * 4 + 3] *= wakeDecay;
      }

      stateTime += dt;
      const earthMat = getCurrentEarthMat();

      const beatPeriod = flightState === 'PERCHED' ? 3.5 : 1.46;
      wingPhase += (TAU / beatPeriod) * dt * (1 + Math.sin(simTime * 0.7) * 0.08);

      let forceTelemetry = false;
      if (flightState === 'ARRIVAL') {
        const arrivalTargetView = mulMat3Vec(earthMat, toLocal);
        if (arrivalTargetView[2] < 0.22) {
          toLocal = pickNextSunlitDestination(earthMat, toLocal);
          perchHeadingLocal = defaultHeadingAt(toLocal);
        }
        if (stateTime >= stateDuration) {
          flightState = 'PERCHED';
          stateTime = 0;
          stateDuration = 11.5 + Math.random() * 3.5;
          triggerRipple(toLocal);
          forceTelemetry = true;
        }
      } else if (flightState === 'FLYING' && stateTime >= stateDuration) {
        flightState = 'PERCHED';
        stateTime = 0;
        stateDuration = 11.0 + Math.random() * 4.0;
        triggerRipple(toLocal);
        forceTelemetry = true;
      } else if (flightState === 'PERCHED') {
        const perchedView = mulMat3Vec(earthMat, toLocal);
        if (stateTime >= stateDuration || (stateTime > 0.35 && perchedView[2] < 0.28)) {
          const nextTarget = pickNextSunlitDestination(earthMat, toLocal);
          fromHeadingLocal = perchHeadingLocal.slice();
          fromLocal = toLocal.slice();
          toLocal = nextTarget;
          const { endH } = computeFlightHeadings(fromLocal, toLocal);
          perchHeadingLocal = endH;
          flightState = 'FLYING';
          stateTime = 0;
          const arc = Math.acos(clamp(dot3(fromLocal, toLocal), -1, 1));
          stateDuration = clamp(4.2 + arc * 2.1, 4.4, 6.6);
          flightCurveSide = Math.random() < 0.5 ? 1 : -1;
          forceTelemetry = true;
        }
      }

      const pose = evaluateButterflyPose(earthMat);
      emitTelemetry(pose, forceTelemetry);

      wakeAccum += dt;
      const wakeInterval = flightState === 'PERCHED' ? 0.50 : 0.20;
      if (wakeAccum >= wakeInterval) {
        wakeAccum = 0;
        pushWakePoint(pose.localSubPoint, clamp(pose.proximity * (flightState === 'PERCHED' ? 0.58 : 0.96), 0.16, 1.0));
      }

      return { earthMat, pose };
    }

    function renderFrame(dt) {
      updateLayout();
      const earthMat = getCurrentEarthMat();
      const pose = dt > 0 ? stepSimulation(dt).pose : evaluateButterflyPose(earthMat);
      lastPose = pose;

      const pw = canvas.width;
      const ph = canvas.height;
      const cxPx = globeCx * dpr;
      const cyPx = (cssH - globeCy) * dpr;
      const radPx = globeRadius * dpr;

      for (let i = 0; i < RIPPLE_COUNT; i++) {
        rippleUniform[i * 4] = ripples[i].unit[0];
        rippleUniform[i * 4 + 1] = ripples[i].unit[1];
        rippleUniform[i * 4 + 2] = ripples[i].unit[2];
        rippleUniform[i * 4 + 3] = ripples[i].age;
      }

      const flyVertCount = buildButterflyGeometry(pose, dt);

      gl.bindBuffer(gl.ARRAY_BUFFER, wingMeshVbo);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, wingMeshBuf);

      gl.bindBuffer(gl.ARRAY_BUFFER, flyVbo);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, flyBuf.subarray(0, flyVertCount * flyStrideFloats));

      // ---- PASS 1: Scene FBO ----
      gl.bindFramebuffer(gl.FRAMEBUFFER, sceneRT.fbo);
      gl.viewport(0, 0, pw, ph);
      gl.disable(gl.BLEND);

      // 1a. Sky, stars & Fresnel atmosphere (adapts smoothly between obsidian night and cotton-paper daylight)
      gl.useProgram(skyProg);
      gl.bindVertexArray(emptyVao);
      gl.uniform2f(uSky.uRes, pw, ph);
      gl.uniform2f(uSky.uGlobeCenter, cxPx, cyPx);
      gl.uniform1f(uSky.uGlobeRadius, radPx);
      gl.uniform1f(uSky.uCamDist, CAM_DIST);
      gl.uniform3fv(uSky.uSunDir, SUN_DIR);
      gl.uniform1f(uSky.uTime, simTime);
      gl.uniform2f(uSky.uParallax, smoothParX, smoothParY);
      gl.uniform1f(uSky.uDay, dayFactor);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, atlasTex);

      // 1b. Natural Earth 110m + Armillary orbital ring
      gl.useProgram(earthProg);
      gl.bindVertexArray(earthVao);
      gl.uniformMatrix3fv(uEarth.uEarthMat, false, [
        earthMat[0], earthMat[3], earthMat[6],
        earthMat[1], earthMat[4], earthMat[7],
        earthMat[2], earthMat[5], earthMat[8],
      ]);
      gl.uniform2f(uEarth.uRes, pw, ph);
      gl.uniform2f(uEarth.uGlobeCenter, cxPx, cyPx);
      gl.uniform1f(uEarth.uGlobeRadius, radPx);
      gl.uniform1f(uEarth.uCamDist, CAM_DIST);
      gl.uniform1f(uEarth.uDpr, dpr);
      gl.uniform1f(uEarth.uSizeScale, glyphScale);
      gl.uniform3fv(uEarth.uSunDir, SUN_DIR);
      gl.uniform1f(uEarth.uTime, simTime);
      gl.uniform1f(uEarth.uDay, dayFactor);
      gl.uniform4f(
        uEarth.uFlyLocal,
        pose.localSubPoint[0],
        pose.localSubPoint[1],
        pose.localSubPoint[2],
        pose.proximity * (0.80 + 0.20 * Math.sin(wingPhase))
      );
      gl.uniform4fv(uEarth.uWake, wakeData);
      gl.uniform4fv(uEarth.uRipples, rippleUniform);
      gl.uniform4f(uEarth.uHoverLocal, hoverLocal[0], hoverLocal[1], hoverLocal[2], hoverStrength);
      gl.uniform1i(uEarth.uAtlas, 0);
      gl.uniform1f(uEarth.uGlyphCount, GLYPHS.length);
      gl.drawArrays(gl.POINTS, 0, earthPointCount);

      // 1c-i. Translucent iridescent gossamer silk wing mesh (soft premultiplied)
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(wingMeshProg);
      gl.bindVertexArray(wingMeshVao);
      gl.uniform2f(uWingMesh.uRes, pw, ph);
      gl.uniform2f(uWingMesh.uGlobeCenter, cxPx, cyPx);
      gl.uniform1f(uWingMesh.uGlobeRadius, radPx);
      gl.uniform1f(uWingMesh.uCamDist, CAM_DIST);
      gl.uniform3fv(uWingMesh.uSunDir, SUN_DIR);
      gl.uniform1f(uWingMesh.uTime, simTime);
      gl.uniform1f(uWingMesh.uDay, dayFactor);
      gl.drawElements(gl.TRIANGLES, wingIndexArray.length, gl.UNSIGNED_SHORT, 0);

      // 1c-ii. Crisp typographic filigree veins, rim, body, legs, antennae & motes
      gl.useProgram(flyProg);
      gl.bindVertexArray(flyVao);
      gl.uniform2f(uFly.uRes, pw, ph);
      gl.uniform2f(uFly.uGlobeCenter, cxPx, cyPx);
      gl.uniform1f(uFly.uGlobeRadius, radPx);
      gl.uniform1f(uFly.uCamDist, CAM_DIST);
      gl.uniform1f(uFly.uDpr, dpr * glyphScale);
      gl.uniform1i(uFly.uAtlas, 0);
      gl.uniform1f(uFly.uGlyphCount, GLYPHS.length);
      gl.drawArrays(gl.POINTS, 0, flyVertCount);

      // ---- PASS 2 & 3: Optical Bloom (skipped in full daylight for crisp archival paper & lower GPU load) ----
      gl.disable(gl.BLEND);
      gl.bindVertexArray(emptyVao);

      if (dayFactor < 0.999) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, bloomA.fbo);
        gl.viewport(0, 0, bloomA.w, bloomA.h);
        gl.useProgram(extractProg);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, sceneRT.tex);
        gl.uniform1i(uExtract.uScene, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        gl.useProgram(blurProg);
        gl.uniform1i(uBlur.uTex, 0);
        for (let pass = 0; pass < 2; pass++) {
          gl.bindFramebuffer(gl.FRAMEBUFFER, bloomB.fbo);
          gl.bindTexture(gl.TEXTURE_2D, bloomA.tex);
          gl.uniform2f(uBlur.uDir, (1.4 + pass * 0.95) / bloomA.w, 0);
          gl.drawArrays(gl.TRIANGLES, 0, 3);

          gl.bindFramebuffer(gl.FRAMEBUFFER, bloomA.fbo);
          gl.bindTexture(gl.TEXTURE_2D, bloomB.tex);
          gl.uniform2f(uBlur.uDir, 0, (1.4 + pass * 0.95) / bloomA.h);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        }
      }

      // ---- PASS 4: Final Composite + Blue-Noise Dither ----
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, pw, ph);
      gl.useProgram(compProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, sceneRT.tex);
      gl.uniform1i(uComp.uScene, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, bloomA.tex);
      gl.uniform1i(uComp.uBloom, 1);
      gl.uniform1f(uComp.uDay, dayFactor);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function loop(ts) {
      if (paused) return;
      const dt = lastTs ? Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000)) : 0.016;
      lastTs = ts;
      renderFrame(dt);
      rafId = requestAnimationFrame(loop);
    }

    // =========================================================================
    // Interaction (Parallax, Lantern Hover, Inertial Drag, Click to Call Butterfly)
    // =========================================================================

    function onPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      pointerNormX = clamp(((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1, -1, 1);
      pointerNormY = clamp(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1, -1, 1);

      if (isDragging) {
        const dx = e.clientX - lastDragX;
        const dy = e.clientY - lastDragY;
        if (Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY) > 6) {
          dragMoved = true;
        }
        lastDragX = e.clientX;
        lastDragY = e.clientY;
        const sensitivity = 2.4 / Math.max(globeRadius, 140);
        baseYaw += dx * sensitivity;
        userPitch = clamp(userPitch + dy * sensitivity, -0.58, 0.58);
        velYaw = dx * sensitivity * 16;
        velPitch = dy * sensitivity * 16;
        if (paused) renderFrame(0);
        return;
      }

      const hit = pickGlobePoint(e.clientX, e.clientY);
      if (hit) {
        hoverLocal = hit.localUnit;
        hoverTarget = 1.0;
        stageEl.classList.add('is-globe-hover');
      } else {
        hoverTarget = 0.0;
        stageEl.classList.remove('is-globe-hover');
      }
    }

    function onPointerDown(e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const hit = pickGlobePoint(e.clientX, e.clientY);
      if (!hit) return;
      if (e.cancelable) e.preventDefault();
      isDragging = true;
      dragMoved = false;
      dragStartX = lastDragX = e.clientX;
      dragStartY = lastDragY = e.clientY;
      velYaw = 0;
      velPitch = 0;
      stageEl.classList.add('is-dragging');
      if (stageEl.setPointerCapture) {
        try { stageEl.setPointerCapture(e.pointerId); } catch (_) {}
      }
    }

    function onPointerUp(e) {
      if (!isDragging) return;
      isDragging = false;
      stageEl.classList.remove('is-dragging');
      if (!dragMoved && !paused) {
        const hit = pickGlobePoint(e.clientX, e.clientY);
        if (hit) {
          triggerRipple(hit.localUnit);
          const earthMat = getCurrentEarthMat();
          if (lastPose) {
            commandFlyTo(hit.localUnit, earthMat, lastPose.pos);
            emitTelemetry(lastPose, true);
          }
        }
      }
    }

    function onPointerLeave() {
      hoverTarget = 0.0;
      stageEl.classList.remove('is-globe-hover');
    }

    stageEl.addEventListener('pointermove', onPointerMove);
    stageEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    stageEl.addEventListener('pointerleave', onPointerLeave);

    const resizeObs = new ResizeObserver(() => {
      updateLayout();
      if (paused) renderFrame(0);
    });
    resizeObs.observe(stageEl);

    window.addEventListener('scroll', () => {
      if (isStacked && paused) renderFrame(0);
    }, { passive: true });

    window.addEventListener('orientationchange', () => {
      setTimeout(() => {
        updateLayout();
        if (paused) renderFrame(0);
      }, 120);
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        cancelAnimationFrame(themeFadeRaf);
        lastTs = 0;
        themeFadeTs = 0;
      } else {
        if (lightSchemeQuery) {
          dayTarget = lightSchemeQuery.matches ? 1.0 : 0.0;
          dayFactor = dayTarget;
        }
        if (!paused) {
          lastTs = 0;
          rafId = requestAnimationFrame(loop);
        } else {
          renderFrame(0);
        }
      }
    });

    function runPausedThemeFade(ts) {
      if (!paused) {
        themeFadeRaf = 0;
        themeFadeTs = 0;
        return;
      }
      const fdt = themeFadeTs ? Math.min(0.05, Math.max(0.001, (ts - themeFadeTs) / 1000)) : 0.016;
      themeFadeTs = ts;
      const stillFading = advanceDayFactor(fdt);
      renderFrame(0);
      if (stillFading) {
        themeFadeRaf = requestAnimationFrame(runPausedThemeFade);
      } else {
        themeFadeRaf = 0;
        themeFadeTs = 0;
      }
    }

    if (lightSchemeQuery) {
      const onThemeChange = (e) => {
        dayTarget = e.matches ? 1.0 : 0.0;
        const prefersReduced = reducedMotionQuery && reducedMotionQuery.matches;
        if (prefersReduced || document.hidden) {
          cancelAnimationFrame(themeFadeRaf);
          themeFadeRaf = 0;
          themeFadeTs = 0;
          dayFactor = dayTarget;
          if (paused && !document.hidden) renderFrame(0);
          return;
        }
        if (paused) {
          cancelAnimationFrame(themeFadeRaf);
          themeFadeTs = 0;
          themeFadeRaf = requestAnimationFrame(runPausedThemeFade);
        }
      };
      if (typeof lightSchemeQuery.addEventListener === 'function') {
        lightSchemeQuery.addEventListener('change', onThemeChange);
      } else if (typeof lightSchemeQuery.addListener === 'function') {
        lightSchemeQuery.addListener(onThemeChange);
      }
    }

    return {
      start(reducedMotion = false) {
        updateLayout();
        if (lightSchemeQuery) {
          dayTarget = lightSchemeQuery.matches ? 1.0 : 0.0;
          dayFactor = dayTarget;
        }
        if (reducedMotion) {
          initReducedMotionPose();
          paused = true;
          renderFrame(0);
          if (lastPose) emitTelemetry(lastPose, true);
        } else {
          paused = false;
          lastTs = 0;
          renderFrame(0.016);
          if (lastPose) emitTelemetry(lastPose, true);
          rafId = requestAnimationFrame(loop);
        }
      },
      pause() {
        paused = true;
        cancelAnimationFrame(rafId);
        lastTs = 0;
      },
      resume() {
        if (!paused) return;
        paused = false;
        cancelAnimationFrame(themeFadeRaf);
        themeFadeRaf = 0;
        themeFadeTs = 0;
        lastTs = 0;
        rafId = requestAnimationFrame(loop);
      },
      isPaused() {
        return paused;
      },
      getStats() {
        return {
          renderer: 'webgl2-gossamer-filigree',
          theme: dayFactor >= 0.5 ? 'day' : 'night',
          earthPoints: earthPointCount,
          wingTriangles: wingIndexArray.length / 3,
          flightState,
          simTime: Number(simTime.toFixed(2)),
          motes: motes.length,
        };
      },
    };
  };

  function createCanvas2DFallback(canvas) {
    const ctx = canvas.getContext('2d');
    const lightQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
    function draw() {
      const isLight = Boolean(lightQuery && lightQuery.matches);
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(2, Math.round(rect.width * dpr));
      canvas.height = Math.max(2, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = isLight ? '#f4f1ea' : '#050811';
      ctx.fillRect(0, 0, rect.width, rect.height);
      const cx = rect.width > 960 ? rect.width * 0.725 : rect.width * 0.5;
      const cy = rect.width > 960 ? rect.height * 0.505 : rect.height * 0.74;
      const r = Math.min(rect.width * 0.27, rect.height * 0.42);
      const grad = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.25, r * 0.1, cx, cy, r * 1.25);
      if (isLight) {
        grad.addColorStop(0, 'rgba(250, 249, 245, 0.92)');
        grad.addColorStop(0.72, 'rgba(202, 212, 226, 0.42)');
        grad.addColorStop(1, 'rgba(244, 241, 234, 0)');
      } else {
        grad.addColorStop(0, 'rgba(130, 175, 220, 0.22)');
        grad.addColorStop(0.75, 'rgba(35, 62, 108, 0.14)');
        grad.addColorStop(1, 'rgba(5, 8, 17, 0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.25, 0, TAU);
      ctx.fill();
    }
    if (lightQuery) {
      if (typeof lightQuery.addEventListener === 'function') {
        lightQuery.addEventListener('change', draw);
      } else if (typeof lightQuery.addListener === 'function') {
        lightQuery.addListener(draw);
      }
    }
    return {
      start() { draw(); },
      pause() {},
      resume() {},
      isPaused() { return true; },
      getStats() { return { renderer: 'canvas2d-fallback', theme: lightQuery && lightQuery.matches ? 'day' : 'night' }; },
    };
  }
})();
