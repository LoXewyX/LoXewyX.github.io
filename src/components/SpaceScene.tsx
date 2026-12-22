import { useEffect, useRef } from 'preact/hooks';
import * as THREE from 'three';

const DEG = Math.PI / 180;
const PLANET_RADIUS = 1.62;
const SAT_ORBIT = 2.58;
const PROBE_ORBIT = 2.92;
const OUTER_ORBIT = 3.25;
const MOON_ORBIT = 3.14;

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value |= 0;
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function latLonToVector(lat: number, lon: number, radius: number) {
  const phi = (90 - lat) * DEG;
  const theta = (lon + 180) * DEG;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function createGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  if (context) {
    const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.22, 'rgba(150, 225, 255, 0.72)');
    gradient.addColorStop(0.52, 'rgba(42, 118, 255, 0.22)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, 256, 256);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function addCircleLine(
  parent: THREE.Object3D,
  radius: number,
  material: THREE.LineBasicMaterial | THREE.LineDashedMaterial,
  segments = 180,
  dashed = false,
) {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i < segments; i += 1) {
    const angle = (i / segments) * Math.PI * 2;
    points.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
  }
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const line = new THREE.LineLoop(geometry, material);
  if (dashed) line.computeLineDistances();
  parent.add(line);
  return line;
}

/* -------------------------------------------------------------------------- */
/*  Shaders                                                                   */
/* -------------------------------------------------------------------------- */

const NOISE_GLSL = `
  float hash31(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(
        mix(hash31(i + vec3(0.0, 0.0, 0.0)), hash31(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(hash31(i + vec3(0.0, 1.0, 0.0)), hash31(i + vec3(1.0, 1.0, 0.0)), f.x),
        f.y
      ),
      mix(
        mix(hash31(i + vec3(0.0, 0.0, 1.0)), hash31(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(hash31(i + vec3(0.0, 1.0, 1.0)), hash31(i + vec3(1.0, 1.0, 1.0)), f.x),
        f.y
      ),
      f.z
    );
  }
  float fbm3(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise3(p);
      p = p * 2.03 + vec3(1.7, 9.2, 3.1);
      amplitude *= 0.5;
    }
    return value;
  }
`;

const planetVertex = `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vPos;
  void main() {
    vPos = position;
    vNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vViewDir = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const planetFragment = `
  uniform float uTime;
  uniform float uHyper;
  uniform vec3 uSunDir;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vPos;
  ${NOISE_GLSL}
  void main() {
    vec3 n = normalize(vNormal);
    vec3 viewDir = normalize(vViewDir);
    vec3 p = normalize(vPos);
    vec3 sunDir = normalize(uSunDir);

    float sun = max(dot(n, sunDir), 0.0);
    float day = smoothstep(0.0, 0.32, sun);

    // Continents: layered fbm with a slow drift so the surface feels alive.
    vec3 drift = vec3(uTime * 0.004, 0.0, 0.0);
    float landVal = fbm3(p * 2.15 + vec3(1.3, 0.4, 2.1) + drift);
    float land = smoothstep(0.515, 0.555, landVal);
    float highland = smoothstep(0.58, 0.74, landVal);

    vec3 oceanDeep = vec3(0.008, 0.035, 0.095);
    vec3 oceanShallow = vec3(0.02, 0.17, 0.32);
    vec3 landLow = vec3(0.045, 0.15, 0.17);
    vec3 landHigh = vec3(0.11, 0.36, 0.38);
    vec3 ocean = mix(oceanDeep, oceanShallow, smoothstep(0.36, 0.52, landVal));
    vec3 terrain = mix(landLow, landHigh, highland);
    vec3 base = mix(ocean, terrain, land);

    // Blueprint contour lines on land.
    float contour = abs(fract(landVal * 19.0) - 0.5) * 2.0;
    float contourLine = smoothstep(0.84, 0.98, contour) * land;
    base += vec3(0.20, 0.72, 0.80) * contourLine * 0.38;

    // Latitude / longitude blueprint grid.
    float lat = asin(clamp(p.y, -1.0, 1.0));
    float lon = atan(p.z, p.x);
    float latLine = smoothstep(0.982, 1.0, abs(sin(lat * 12.0)));
    float lonLine = smoothstep(0.982, 1.0, abs(sin(lon * 12.0)));
    float grid = max(latLine, lonLine);
    base += vec3(0.16, 0.58, 0.80) * grid * 0.17;

    // Lighting: soft wrap, crisp specular on water, warm terminator.
    float wrap = max(dot(n, sunDir) * 0.5 + 0.5, 0.0);
    vec3 lit = base * (0.30 + sun * 1.35) + base * wrap * 0.16;
    vec3 halfVec = normalize(sunDir + viewDir);
    float spec = pow(max(dot(n, halfVec), 0.0), 56.0) * (1.0 - land) * 0.65 * day;
    lit += vec3(0.55, 0.86, 1.0) * spec;
    float terminator = smoothstep(0.0, 0.22, sun) * (1.0 - smoothstep(0.22, 0.58, sun));
    lit += vec3(1.0, 0.42, 0.18) * terminator * 0.22;

    // City lights on the night side.
    float cityNoise = fbm3(p * 15.0 + vec3(4.0, 1.0, 7.0));
    float cities = smoothstep(0.64, 0.78, cityNoise) * land * (1.0 - day);
    vec3 cityColor = mix(vec3(1.0, 0.62, 0.32), vec3(0.45, 0.88, 1.0), step(0.55, noise3(p * 27.0)));
    lit += cityColor * cities * 1.7;

    // Atmospheric rim.
    float fres = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0);
    lit += vec3(0.20, 0.62, 1.0) * fres * (0.22 + day * 0.78);

    // Hyperdrive boost.
    lit += vec3(0.10, 0.45, 0.85) * uHyper * (0.25 + grid * 0.8 + fres * 0.9);

    gl_FragColor = vec4(lit, 1.0);
  }
`;

const cloudVertex = `
  varying vec3 vNormal;
  varying vec3 vPos;
  void main() {
    vPos = position;
    vNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const cloudFragment = `
  uniform float uTime;
  uniform vec3 uSunDir;
  varying vec3 vNormal;
  varying vec3 vPos;
  ${NOISE_GLSL}
  void main() {
    vec3 p = normalize(vPos);
    float swirl = fbm3(vec3(p.x * 3.1 + uTime * 0.012, p.y * 5.2, p.z * 3.1));
    float detail = fbm3(p * 9.0 + vec3(uTime * 0.02, 2.0, 0.0));
    float mask = smoothstep(0.50, 0.72, swirl * 0.78 + detail * 0.22);
    float sun = max(dot(normalize(vNormal), normalize(uSunDir)), 0.0);
    float alpha = mask * (0.06 + sun * 0.42);
    vec3 color = mix(vec3(0.35, 0.55, 0.75), vec3(0.86, 0.97, 1.0), sun);
    gl_FragColor = vec4(color, alpha);
  }
`;

const ringVertex = `
  varying vec2 vLocal;
  void main() {
    vLocal = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ringFragment = `
  uniform float uTime;
  uniform float uHyper;
  varying vec2 vLocal;
  void main() {
    float r = length(vLocal);
    float t = clamp((r - 1.90) / 0.40, 0.0, 1.0);
    float edge = smoothstep(0.0, 0.10, t) * (1.0 - smoothstep(0.84, 1.0, t));
    float gap = smoothstep(0.40, 0.45, t) * (1.0 - smoothstep(0.52, 0.57, t));
    float bands = 0.42 + 0.58 * (0.5 + 0.5 * sin(r * 96.0 + uTime * 0.15)) * (0.62 + 0.38 * sin(r * 213.0 + 0.7));
    float alpha = edge * bands * (1.0 - gap * 0.88) * (0.52 + uHyper * 0.3);
    vec3 color = mix(vec3(0.18, 0.52, 1.0), vec3(0.74, 0.96, 1.0), bands);
    color += vec3(0.25, 0.65, 1.0) * uHyper * 0.5;
    gl_FragColor = vec4(color, alpha);
  }
`;

const atmosphereFragment = `
  varying vec3 vNormal;
  varying vec3 vView;
  uniform float uPower;
  uniform float uStrength;
  uniform float uHyper;
  void main() {
    float fresnel = pow(clamp(0.7 - dot(vNormal, vView), 0.0, 1.2), uPower);
    vec3 color = mix(vec3(0.06, 0.32, 0.95), vec3(0.46, 0.92, 1.0), fresnel);
    color += vec3(0.2, 0.55, 1.0) * uHyper * 0.6;
    gl_FragColor = vec4(color, fresnel * uStrength);
  }
`;

const atmosphereVertex = `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

function createAtmosphere(radius: number, power: number, strength: number) {
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uPower: { value: power },
      uStrength: { value: strength },
      uHyper: { value: 0 },
    },
    vertexShader: atmosphereVertex,
    fragmentShader: atmosphereFragment,
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    depthWrite: false,
  });
  return new THREE.Mesh(new THREE.SphereGeometry(radius, 64, 48), material);
}

function buildScene(container: HTMLDivElement, renderer: THREE.WebGLRenderer, reduceMotion: boolean) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 90);
  camera.position.set(0, 0.12, 10.2);

  const root = new THREE.Group();
  root.position.set(0, 0.08, 0);
  scene.add(root);

  const sunDir = new THREE.Vector3(5.5, 3.8, 7).normalize();

  // Deep-space glow behind the planet.
  const glowTexture = createGlowTexture();
  const makeGlow = (color: number, opacity: number, scale: number, x: number, y: number, z: number) => {
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color,
        opacity,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    sprite.scale.set(scale, scale, 1);
    sprite.position.set(x, y, z);
    root.add(sprite);
  };
  makeGlow(0x246dff, 0.55, 8.6, -0.35, 0.15, -3.2);
  makeGlow(0x1b4bff, 0.32, 5.2, 1.35, -1.35, -2.2);
  makeGlow(0xff7c45, 0.12, 3.4, -2.2, 1.15, -2.5);

  // Lights for the solid props (planet and clouds use their own shaders).
  scene.add(new THREE.AmbientLight(0x1c3250, 1.2));
  const keyLight = new THREE.DirectionalLight(0xb6efff, 3.8);
  keyLight.position.copy(sunDir).multiplyScalar(9);
  scene.add(keyLight);
  const fillLight = new THREE.DirectionalLight(0x2f64ff, 2.4);
  fillLight.position.set(-5, -1.5, 2.5);
  scene.add(fillLight);
  const rimLight = new THREE.PointLight(0xff7c45, 26, 9, 2);
  rimLight.position.set(-2.8, 0.9, -2.2);
  scene.add(rimLight);

  // Planet body with procedural surface, clouds and atmosphere.
  const globe = new THREE.Group();
  root.add(globe);

  const planetMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uHyper: { value: 0 },
      uSunDir: { value: sunDir.clone() },
    },
    vertexShader: planetVertex,
    fragmentShader: planetFragment,
  });
  const planet = new THREE.Mesh(new THREE.SphereGeometry(PLANET_RADIUS, 128, 96), planetMaterial);
  globe.add(planet);

  const cloudMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: sunDir.clone() },
    },
    vertexShader: cloudVertex,
    fragmentShader: cloudFragment,
    transparent: true,
    depthWrite: false,
  });
  const clouds = new THREE.Mesh(new THREE.SphereGeometry(PLANET_RADIUS * 1.016, 96, 64), cloudMaterial);
  globe.add(clouds);

  const atmosphereInner = createAtmosphere(PLANET_RADIUS * 1.14, 3.3, 0.62);
  const atmosphereOuter = createAtmosphere(PLANET_RADIUS * 1.3, 2.2, 0.18);
  root.add(atmosphereInner, atmosphereOuter);

  // Planetary rings with bands and a gap.
  const ringGroup = new THREE.Group();
  ringGroup.rotation.set(-Math.PI / 2 + 22 * DEG, 0, 12 * DEG);
  root.add(ringGroup);
  const ringMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uHyper: { value: 0 },
    },
    vertexShader: ringVertex,
    fragmentShader: ringFragment,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const rings = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.3, 192, 4), ringMaterial);
  ringGroup.add(rings);

  // Brighter equator, highlighted meridian and a dashed survey arc.
  const equatorPoints: THREE.Vector3[] = [];
  for (let lon = 0; lon <= 360; lon += 2) {
    equatorPoints.push(latLonToVector(0, lon, PLANET_RADIUS * 1.012));
  }
  const equatorMaterial = new THREE.LineBasicMaterial({
    color: 0x8ceeff,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(equatorPoints), equatorMaterial));

  const meridianPoints: THREE.Vector3[] = [];
  for (let lat = -90; lat <= 90; lat += 2) {
    meridianPoints.push(latLonToVector(lat, 12, PLANET_RADIUS * 1.018));
  }
  const meridianMaterial = new THREE.LineBasicMaterial({
    color: 0x8ceeff,
    transparent: true,
    opacity: 0.6,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(meridianPoints), meridianMaterial));

  const arcPoints: THREE.Vector3[] = [];
  for (let lat = 18; lat <= 78; lat += 2) {
    arcPoints.push(latLonToVector(lat, 75, PLANET_RADIUS * 1.024));
  }
  const arcGeometry = new THREE.BufferGeometry().setFromPoints(arcPoints);
  const arcMaterial = new THREE.LineDashedMaterial({
    color: 0xb6f6ff,
    transparent: true,
    opacity: 0.8,
    dashSize: 0.09,
    gapSize: 0.06,
    depthWrite: false,
  });
  const surveyArc = new THREE.Line(arcGeometry, arcMaterial);
  surveyArc.computeLineDistances();
  globe.add(surveyArc);

  // Surface nodes with pulsing beacons and network arcs.
  const nodeGeometry = new THREE.SphereGeometry(0.026, 8, 8);
  const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0xb4f7ff });
  const nodes = [
    { lat: 41.156, lon: 1.107, size: 1.6 },
    { lat: 40.416, lon: -3.703, size: 1.05 },
    { lat: 48.856, lon: 2.352, size: 0.95 },
    { lat: 51.507, lon: -0.128, size: 0.9 },
    { lat: 35.676, lon: 139.65, size: 1.05 },
    { lat: -33.868, lon: 151.209, size: 0.95 },
    { lat: 40.712, lon: -74.006, size: 1.05 },
    { lat: -23.55, lon: -46.633, size: 0.9 },
    { lat: 19.076, lon: 72.877, size: 0.9 },
    { lat: -1.292, lon: 36.821, size: 0.85 },
  ];
  const nodeMaterials: THREE.MeshBasicMaterial[] = [];
  const nodeBeacons: Array<{ sprite: THREE.Sprite; offset: number }> = [];
  nodes.forEach(({ lat, lon, size }, index) => {
    const material = nodeMaterial.clone();
    nodeMaterials.push(material);
    const position = latLonToVector(lat, lon, PLANET_RADIUS * 1.018);
    const node = new THREE.Mesh(nodeGeometry, material);
    node.position.copy(position);
    node.scale.setScalar(size);
    globe.add(node);

    const beacon = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color: 0x8feeff,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    beacon.position.copy(latLonToVector(lat, lon, PLANET_RADIUS * 1.03));
    beacon.scale.setScalar(0.16 * size);
    globe.add(beacon);
    nodeBeacons.push({ sprite: beacon, offset: index * 0.9 });
  });

  const networkArcs: THREE.Line[] = [];
  const arcPairs: Array<[number, number]> = [
    [0, 1],
    [0, 2],
    [2, 3],
    [1, 6],
    [0, 4],
    [0, 9],
    [4, 5],
  ];
  arcPairs.forEach(([from, to], index) => {
    const start = latLonToVector(nodes[from].lat, nodes[from].lon, PLANET_RADIUS * 1.02);
    const end = latLonToVector(nodes[to].lat, nodes[to].lon, PLANET_RADIUS * 1.02);
    const distance = start.distanceTo(end);
    const mid = start
      .clone()
      .add(end)
      .multiplyScalar(0.5)
      .normalize()
      .multiplyScalar(PLANET_RADIUS * (1.12 + Math.min(distance * 0.16, 0.32)));
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(48));
    const material = new THREE.LineBasicMaterial({
      color: index % 2 === 0 ? 0x7fe6ff : 0x4f9dff,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const line = new THREE.Line(geometry, material);
    globe.add(line);
    networkArcs.push(line);
  });

  // Orbital plane, rings and markers.
  const orbitGroup = new THREE.Group();
  orbitGroup.rotation.set(-22 * DEG, 0, 16 * DEG);
  root.add(orbitGroup);

  const satOrbitMaterial = new THREE.LineBasicMaterial({
    color: 0x68d8ff,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
  });
  addCircleLine(orbitGroup, SAT_ORBIT, satOrbitMaterial, 200);

  const dashedOrbitMaterial = new THREE.LineDashedMaterial({
    color: 0x9aeeff,
    transparent: true,
    opacity: 0.34,
    dashSize: 0.13,
    gapSize: 0.1,
    depthWrite: false,
  });
  addCircleLine(orbitGroup, PROBE_ORBIT, dashedOrbitMaterial, 200, true);

  const outerOrbitMaterial = new THREE.LineBasicMaterial({
    color: 0x3b9eff,
    transparent: true,
    opacity: 0.2,
    depthWrite: false,
  });
  addCircleLine(orbitGroup, OUTER_ORBIT, outerOrbitMaterial, 220);

  const addOrbitArc = (radius: number, arc: number, startAngle: number, color: number, opacity: number) => {
    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.008, 6, 160, arc), material);
    mesh.rotation.x = Math.PI / 2;
    mesh.rotation.z = startAngle;
    orbitGroup.add(mesh);
    return mesh;
  };
  addOrbitArc(SAT_ORBIT, Math.PI * 1.18, 0.35, 0x7cecff, 0.86);
  addOrbitArc(PROBE_ORBIT, Math.PI * 0.55, 2.9, 0xa9f4ff, 0.7);
  addOrbitArc(OUTER_ORBIT, Math.PI * 0.28, 0.9, 0x4f9dff, 0.6);

  // Degree ticks on the outer orbit.
  const tickVertices: number[] = [];
  for (let i = 0; i < 72; i += 1) {
    const angle = (i / 72) * Math.PI * 2;
    const inner = i % 6 === 0 ? OUTER_ORBIT - 0.05 : OUTER_ORBIT - 0.02;
    tickVertices.push(Math.cos(angle) * inner, 0, Math.sin(angle) * inner);
    tickVertices.push(Math.cos(angle) * (OUTER_ORBIT + 0.02), 0, Math.sin(angle) * (OUTER_ORBIT + 0.02));
  }
  const tickGeometry = new THREE.BufferGeometry();
  tickGeometry.setAttribute('position', new THREE.Float32BufferAttribute(tickVertices, 3));
  orbitGroup.add(
    new THREE.LineSegments(
      tickGeometry,
      new THREE.LineBasicMaterial({
        color: 0x8fdcff,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      }),
    ),
  );

  // Moon on its own tilted orbit.
  const moonOrbit = new THREE.Group();
  moonOrbit.rotation.set(34 * DEG, 0, -20 * DEG);
  root.add(moonOrbit);
  const moonOrbitMaterial = new THREE.LineDashedMaterial({
    color: 0x9fb9d6,
    transparent: true,
    opacity: 0.24,
    dashSize: 0.08,
    gapSize: 0.09,
    depthWrite: false,
  });
  addCircleLine(moonOrbit, MOON_ORBIT, moonOrbitMaterial, 180, true);
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(0.135, 32, 24),
    new THREE.MeshStandardMaterial({
      color: 0x9fb6c9,
      metalness: 0.15,
      roughness: 0.92,
      emissive: 0x0a1a2a,
      emissiveIntensity: 0.8,
    }),
  );
  moonOrbit.add(moon);

  // Satellite built from primitive shapes.
  const metalMaterial = new THREE.MeshStandardMaterial({
    color: 0xd7e3ef,
    metalness: 0.86,
    roughness: 0.22,
    emissive: 0x0a1f33,
    emissiveIntensity: 0.7,
  });
  const panelMaterial = new THREE.MeshStandardMaterial({
    color: 0x0a2d4f,
    metalness: 0.45,
    roughness: 0.24,
    emissive: 0x0c5484,
    emissiveIntensity: 1.25,
  });
  const panelLineMaterial = new THREE.MeshBasicMaterial({ color: 0x7fe6ff });
  const beaconMaterial = new THREE.MeshBasicMaterial({ color: 0xc4fbff });

  const satellite = new THREE.Group();
  const satBody = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.34), metalMaterial);
  satellite.add(satBody);

  [-1, 1].forEach((side) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.028, 0.045), metalMaterial);
    arm.position.x = side * 0.2;
    satellite.add(arm);

    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.022, 0.29), panelMaterial);
    panel.position.x = side * 0.5;
    satellite.add(panel);

    [-0.08, 0.08].forEach((offset) => {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.026, 0.008), panelLineMaterial);
      strip.position.set(side * 0.5, 0, offset);
      satellite.add(strip);
    });
    [-0.12, 0, 0.12].forEach((offset) => {
      const cell = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.026, 0.27), panelLineMaterial);
      cell.position.set(side * 0.5 + offset, 0, 0);
      satellite.add(cell);
    });
  });

  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.28, 6), metalMaterial);
  antenna.position.y = 0.25;
  satellite.add(antenna);

  const dish = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.06, 16, 1, true), metalMaterial);
  dish.position.set(0, 0.13, 0.2);
  dish.rotation.x = 1.1;
  satellite.add(dish);

  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), beaconMaterial);
  beacon.position.y = 0.4;
  satellite.add(beacon);

  const satLight = new THREE.PointLight(0x6fe8ff, 2.4, 1.5, 2);
  satellite.add(satLight);
  orbitGroup.add(satellite);

  // A small probe on a second orbit.
  const probe = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.07, 0),
    new THREE.MeshStandardMaterial({
      color: 0x0a2940,
      metalness: 0.7,
      roughness: 0.25,
      emissive: 0x39d5ff,
      emissiveIntensity: 2.2,
    }),
  );
  orbitGroup.add(probe);

  // Starfield: far dust plus a few bright stars.
  const random = seededRandom(41156);
  const buildStars = (count: number, minRadius: number, maxRadius: number, size: number, opacity: number) => {
    const positions: number[] = [];
    const colors: number[] = [];
    const color = new THREE.Color();
    for (let i = 0; i < count; i += 1) {
      const radius = minRadius + random() * (maxRadius - minRadius);
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      positions.push(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi),
      );
      const tint = random();
      if (tint > 0.86) color.setHex(0xffd2b0);
      else if (tint > 0.55) color.setHex(0xb9e9ff);
      else color.setHex(0x6d8cb8);
      colors.push(color.r, color.g, color.b);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size,
      vertexColors: true,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(geometry, material);
    scene.add(points);
    return material;
  };
  const starMaterial = buildStars(900, 7, 24, 0.045, 0.82);
  const brightStarMaterial = buildStars(90, 6, 18, 0.1, 0.9);

  // Occasional shooting star.
  const comet = new THREE.Group();
  const cometSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xc8f6ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  cometSprite.scale.set(0.55, 0.55, 1);
  comet.add(cometSprite);
  const cometTrail = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(-1.1, 0.42, 0)]),
    new THREE.LineBasicMaterial({
      color: 0x9bf2ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  comet.add(cometTrail);
  comet.rotation.z = -0.36;
  scene.add(comet);

  // Interaction and animation state.
  let pointerX = 0;
  let pointerY = 0;
  let targetPointerX = 0;
  let targetPointerY = 0;
  let scrollProgress = 0;
  let satAngle = 0.72;
  let probeAngle = 3.7;
  let moonAngle = 1.4;
  let elapsed = 0;
  let hyperdrive = 0;
  let hyperTarget = 0;
  let pulse = 0;
  let rafId = 0;
  let running = false;
  let inView = true;
  const clock = new THREE.Clock();
  const baseOrbitTilt = 16 * DEG;

  const draw = () => renderer.render(scene, camera);

  const update = (dt: number) => {
    elapsed += dt;
    hyperdrive += (hyperTarget - hyperdrive) * Math.min(1, dt * 2.6);
    pulse = Math.max(0, pulse - dt * 0.85);
    const speed = 1 + hyperdrive * 16;

    pointerX += (targetPointerX - pointerX) * 0.045;
    pointerY += (targetPointerY - pointerY) * 0.045;

    globe.rotation.y += dt * 0.085 * speed;
    clouds.rotation.y += dt * 0.028 * speed;
    satAngle += dt * 0.25 * speed;
    probeAngle -= dt * 0.34 * speed;
    moonAngle += dt * 0.14 * speed;

    satellite.position.set(Math.cos(satAngle) * SAT_ORBIT, 0, Math.sin(satAngle) * SAT_ORBIT);
    satellite.rotation.set(
      Math.sin(elapsed * 0.7) * 0.1,
      -(satAngle + Math.PI / 2),
      Math.sin(elapsed * 0.55) * 0.12,
    );
    probe.position.set(Math.cos(probeAngle) * PROBE_ORBIT, 0, Math.sin(probeAngle) * PROBE_ORBIT);
    probe.rotation.x += dt * 0.5 * speed;
    probe.rotation.y += dt * 0.7 * speed;
    moon.position.set(Math.cos(moonAngle) * MOON_ORBIT, 0, Math.sin(moonAngle) * MOON_ORBIT);
    moon.rotation.y += dt * 0.08;

    orbitGroup.rotation.z = baseOrbitTilt + Math.sin(elapsed * 0.16) * 0.025;
    root.rotation.y += (pointerX * 0.24 - root.rotation.y) * 0.04;
    root.rotation.x += (pointerY * 0.13 - 0.02 - root.rotation.x) * 0.04;
    root.position.y = 0.08 - scrollProgress * 0.95;

    // Planet pulse (easter egg) and hyperdrive.
    const scale = 1 + pulse * 0.055 + hyperdrive * 0.04;
    globe.scale.setScalar(scale);
    camera.position.z = 10.2 - hyperdrive * 0.9;
    planetMaterial.uniforms.uTime.value = elapsed;
    planetMaterial.uniforms.uHyper.value = hyperdrive + pulse * 0.6;
    cloudMaterial.uniforms.uTime.value = elapsed;
    ringMaterial.uniforms.uTime.value = elapsed;
    ringMaterial.uniforms.uHyper.value = hyperdrive + pulse * 0.8;
    const innerUniforms = (atmosphereInner.material as THREE.ShaderMaterial).uniforms;
    const outerUniforms = (atmosphereOuter.material as THREE.ShaderMaterial).uniforms;
    innerUniforms.uHyper.value = hyperdrive + pulse * 0.7;
    outerUniforms.uHyper.value = hyperdrive + pulse * 0.7;

    nodeMaterials.forEach((material, index) => {
      material.opacity = 0.7 + Math.sin(elapsed * 1.8 + index * 1.7) * 0.3;
    });
    nodeBeacons.forEach(({ sprite, offset }) => {
      const wave = 0.5 + 0.5 * Math.sin(elapsed * 2.1 + offset);
      sprite.material.opacity = 0.25 + wave * 0.45 + pulse * 0.4;
      sprite.scale.setScalar(0.12 + wave * 0.1 + pulse * 0.12);
    });
    networkArcs.forEach((line, index) => {
      (line.material as THREE.LineBasicMaterial).opacity =
        0.22 + 0.22 * (0.5 + 0.5 * Math.sin(elapsed * 1.3 + index * 1.1)) + pulse * 0.35;
    });
    beaconMaterial.color.setHSL(0.52, 1, 0.72 + Math.sin(elapsed * 4) * 0.16);
    starMaterial.opacity = 0.78 + Math.sin(elapsed * 0.7) * 0.07;
    brightStarMaterial.opacity = 0.82 + Math.sin(elapsed * 1.1 + 1.2) * 0.1;

    // Shooting star cycle.
    const cycle = (elapsed % 9.5) / 9.5;
    if (cycle < 0.16) {
      const progress = cycle / 0.16;
      comet.position.set(-6.2 + progress * 12.4, 3.4 - progress * 4.4, -3.2);
      const fade = Math.sin(progress * Math.PI);
      cometSprite.material.opacity = fade * 0.95;
      (cometTrail.material as THREE.LineBasicMaterial).opacity = fade * 0.7;
    } else {
      cometSprite.material.opacity = 0;
      (cometTrail.material as THREE.LineBasicMaterial).opacity = 0;
    }
  };

  const tick = () => {
    if (!running) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    update(dt);
    draw();
    rafId = requestAnimationFrame(tick);
  };

  const start = () => {
    if (running || reduceMotion || !inView || document.hidden) return;
    running = true;
    clock.getDelta();
    rafId = requestAnimationFrame(tick);
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(rafId);
  };

  const resize = () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width === 0 || height === 0) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (reduceMotion) draw();
  };

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    targetPointerX = (event.clientX / window.innerWidth) * 2 - 1;
    targetPointerY = (event.clientY / window.innerHeight) * 2 - 1;
  };

  const onScroll = () => {
    const rect = container.getBoundingClientRect();
    const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    scrollProgress = THREE.MathUtils.clamp(progress, 0, 1);
    if (reduceMotion) draw();
  };

  const onVisibilityChange = () => {
    if (document.hidden) stop();
    else start();
  };

  const onHyperdrive = (event: Event) => {
    hyperTarget = (event as CustomEvent<{ on?: boolean }>).detail?.on ? 1 : 0;
  };

  const onPulse = () => {
    pulse = 1;
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      inView = entries[0]?.isIntersecting ?? true;
      if (inView) start();
      else stop();
    },
    { threshold: 0.01 },
  );
  intersectionObserver.observe(container);

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('loxe:hyperdrive', onHyperdrive);
  window.addEventListener('loxe:pulse', onPulse);
  document.addEventListener('visibilitychange', onVisibilityChange);
  container.addEventListener('webglcontextlost', (event) => event.preventDefault());

  resize();
  onScroll();
  draw();
  if (!reduceMotion) start();

  return () => {
    stop();
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('loxe:hyperdrive', onHyperdrive);
    window.removeEventListener('loxe:pulse', onPulse);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    scene.traverse((object) => {
      const node = object as THREE.Mesh;
      if (node.geometry) node.geometry.dispose();
      const material = node.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(material)) material.forEach((item) => item.dispose());
      else material?.dispose();
    });
    glowTexture.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
}

export function SpaceScene() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = wrapRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      container.classList.add('space-scene--fallback');
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.className = 'space-scene__canvas';
    container.appendChild(renderer.domElement);

    try {
      return buildScene(container, renderer, reduceMotion);
    } catch {
      renderer.domElement.remove();
      renderer.dispose();
      container.classList.add('space-scene--fallback');
    }
  }, []);

  return (
    <div class="space-scene" ref={wrapRef} aria-hidden="true">
      <div class="space-scene__fallback">
        <span class="fallback-orbit fallback-orbit--one" />
        <span class="fallback-orbit fallback-orbit--two" />
        <span class="fallback-planet" />
      </div>
    </div>
  );
}
