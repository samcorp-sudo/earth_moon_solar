import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import { PLYLoader } from "three/examples/jsm/loaders/PLYLoader.js";
import "./style.css";
import "./exploration.css";
import "./analog-3d.css";
import "./palette.css";
import { EARTH_ANALOG_SITES } from "./analog-data.js";
import { siteHeader } from "./site-header.js";

const app = document.querySelector("#app");

app.innerHTML = `
  <main class="world-shell analog-lab">
    ${siteHeader("analog3d")}
    <canvas class="analog-lab-canvas" aria-label="Interactive 3D analog terrain viewer"></canvas>
    <section class="analog-lab-heading">
      <span class="eyebrow">ANALYSIS WORKSPACE</span>
      <h1>Analog <em>3D Lab</em></h1>
      <p>Generate a terrain model, inspect an Earth analog, or load a local 3D asset for analysis.</p>
    </section>

    <aside class="analog-lab-controls" aria-label="3D lab controls">
      <div class="analog-lab-control-block">
        <label for="analog-preset">Earth analog</label>
        <select id="analog-preset">
          ${EARTH_ANALOG_SITES.map((site, index) => `<option value="${index}">${site.shortName}</option>`).join("")}
        </select>
      </div>
      <div class="analog-lab-control-block">
        <label for="terrain-style">Surface style</label>
        <select id="terrain-style">
          <option value="balanced">Balanced relief</option>
          <option value="natural">Natural vertical scale</option>
          <option value="exaggerated">Enhanced relief</option>
        </select>
      </div>
      <div class="analog-lab-control-block">
        <label for="nasa-source">NASA / mission data</label>
        <select id="nasa-source">
          <option value="earth" selected>NASA Earth elevation</option>
          <option value="moon">NASA Moon LOLA elevation</option>
          <option value="mars">Mars surface imagery (no DEM)</option>
        </select>
      </div>
      <div class="analog-lab-control-block analog-lab-toggles">
        <label><input id="wireframe-toggle" type="checkbox"> Wireframe</label>
        <label><input id="grid-toggle" type="checkbox" checked> Grid</label>
        <label><input id="rotate-toggle" type="checkbox" checked> Auto rotate</label>
      </div>
      <div class="analog-lab-control-block">
        <label for="model-upload">Local 3D model</label>
        <input id="model-upload" type="file" accept=".glb,.gltf,.obj,.stl,.ply" />
      </div>
      <div class="analog-lab-actions">
        <button id="reset-view" type="button">Reset view</button>
        <button id="capture-model" type="button">Capture</button>
      </div>
    </aside>

    <aside class="analog-lab-analysis" aria-live="polite">
      <span class="eyebrow">MODEL ANALYSIS</span>
      <h2 id="analysis-name">Craters of the Moon, Idaho</h2>
      <div class="analog-lab-metrics">
        <div><strong id="metric-vertices">—</strong><span>Vertices</span></div>
        <div><strong id="metric-triangles">—</strong><span>Triangles</span></div>
        <div><strong id="metric-size">—</strong><span>Scale</span></div>
      </div>
      <dl>
        <dt>Target</dt><dd id="analysis-target">—</dd>
        <dt>Mission factors</dt><dd id="analysis-factors">—</dd>
        <dt>Source type</dt><dd id="analysis-source">NASA Earth elevation</dd>
      </dl>
      <div class="analog-lab-environment">
        <span class="eyebrow">ENVIRONMENT DATA</span>
        <dl>
          <dt>Soil / surface</dt><dd id="env-soil">—</dd>
          <dt>Nutrients</dt><dd id="env-nutrients">—</dd>
          <dt>Atmosphere / gases</dt><dd id="env-gases">—</dd>
          <dt>Wind</dt><dd id="env-wind">—</dd>
          <dt>Temperature</dt><dd id="env-temperature">—</dd>
        </dl>
      </div>
      <p class="analog-lab-disclaimer">Earth relief uses NASA-derived elevation. Moon relief uses the bundled LOLA height map. Mars uses a color texture; this build does not represent Mars MOLA elevation. Local soil, nutrient, wind, and temperature values are not bundled and should be verified with field or station observations.</p>
    </aside>

    <div class="analog-lab-status" role="status"></div>
  </main>
`;

const canvas = document.querySelector(".analog-lab-canvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.setClearColor(0x04010e);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 0.01, 500);
camera.position.set(10, 8, 12);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.055;
controls.minDistance = 4;
controls.maxDistance = 36;
controls.target.set(0, 0, 0);

scene.add(new THREE.HemisphereLight(0xc6d6ff, 0x3a2c20, 1.8));
const sun = new THREE.DirectionalLight(0xffe6ba, 3.2);
sun.position.set(-8, 12, 7);
scene.add(sun);

const grid = new THREE.GridHelper(24, 24, 0x9f8c62, 0x263c50);
grid.position.y = -1.25;
scene.add(grid);

let modelRoot = new THREE.Group();
scene.add(modelRoot);
let currentPreset = 0;

function environmentProfile(site) {
  const text = `${site.keyFactors || ""} ${site.works || ""}`.toLowerCase();
  const earth = {
    soil: "Field soil profile not bundled",
    nutrients: "N-P-K and organic nutrients require local lab sampling",
    gases: "Earth atmosphere: approximately 78% N₂, 21% O₂, 0.04% CO₂",
    wind: "Local wind not bundled; add station or satellite time series",
    temperature: "Local air/soil temperatures not bundled; add station data",
  };

  if (text.includes("permafrost") || text.includes("ice")) {
    earth.soil = "Ice-cemented or permafrost ground; frozen soil and ground ice";
    earth.nutrients = "Minimal biological nutrient data; lab analysis required";
  } else if (text.includes("lava") || text.includes("volcanic")) {
    earth.soil = "Basaltic volcanic soil, ash, tephra, lava rock";
    earth.nutrients = "Nutrient composition varies locally; lab analysis required";
  } else if (text.includes("sulfate") || text.includes("perchlorate") || text.includes("desert")) {
    earth.soil = "Arid mineral-rich soil; sulfates, oxides, and perchlorates may occur";
    earth.nutrients = "Organic nutrient content is typically low; sample-specific analysis required";
  } else if (text.includes("dune") || text.includes("aeolian")) {
    earth.soil = "Loose mineral sand, dunes, desert pavement, and alluvial fans";
    earth.nutrients = "Organic nutrients are usually sparse; sample-specific analysis required";
  } else if (text.includes("impact") || text.includes("crater")) {
    earth.soil = "Impact breccia, impact melt, ejecta, and disturbed bedrock";
    earth.nutrients = "N-P-K and organic nutrient values require local sampling";
  } else if (text.includes("iron") || text.includes("hematite") || text.includes("sulfur")) {
    earth.soil = "Iron- and sulfur-rich soil; jarosite and sulfate minerals";
    earth.nutrients = "Acidic conditions and nutrient availability require lab analysis";
  }

  if (site.targetBody === "Moon") {
    return {
      ...earth,
      targetName: "Moon reference",
      targetData: "Vacuum/exosphere; no breathable atmosphere or surface wind",
      targetTemperature: "Surface can vary roughly from −173°C to +127°C",
    };
  }

  return {
    ...earth,
    targetName: "Mars reference",
    targetData: "Atmosphere ~95.3% CO₂, 2.7% N₂, 1.6% Ar",
    targetTemperature: "Mean surface temperature about −63°C",
  };
}

function seededNoise(x, y, seed) {
  const value = Math.sin(x * 12.9898 + y * 78.233 + seed * 37.719) * 43758.5453;
  return value - Math.floor(value);
}

async function generateTerrain(siteIndex, style, source = "earth") {
  modelRoot.removeFromParent();
  modelRoot = new THREE.Group();
  scene.add(modelRoot);

  const geometry = new THREE.PlaneGeometry(12, 12, 110, 110);
  geometry.rotateX(-Math.PI / 2);
  const position = geometry.attributes.position;
  const site = EARTH_ANALOG_SITES[siteIndex];
  const imagePath = source === "moon"
    ? "/textures/moon/height.png"
    : source === "mars"
      ? "/textures/solar/mars.jpg"
      : "/textures/earth-bump.jpg";

  const image = await new Promise((resolve, reject) => {
    const loader = new THREE.TextureLoader();
    loader.load(imagePath, (texture) => resolve(texture.image), undefined, reject);
  });

  const sampleCanvas = document.createElement("canvas");
  sampleCanvas.width = image.width;
  sampleCanvas.height = image.height;
  const context = sampleCanvas.getContext("2d", { willReadFrequently: true });
  context.drawImage(image, 0, 0);
  const pixels = context.getImageData(0, 0, image.width, image.height).data;

  let centerLat = site.latitude;
  let centerLon = site.longitude;
  let sourceLabel = "NASA-derived Earth elevation";
  if (source === "moon") {
    const targetMatch = site.target.match(/([\d.]+)°\s*([NS]),\s*([-\d.]+)°\s*([EW])/);
    if (targetMatch) {
      centerLat = Number(targetMatch[1]) * (targetMatch[2] === "S" ? -1 : 1);
      centerLon = Number(targetMatch[3]) * (targetMatch[4] === "W" ? -1 : 1);
    }
    sourceLabel = "NASA LRO / LOLA Moon elevation";
  } else if (source === "mars") {
    sourceLabel = "Bundled Mars surface imagery · no DEM";
  }

  const cropWidth = source === "moon" ? 18 : 8;
  const cropHeight = source === "moon" ? 18 : 8;
  const exaggeration = style === "natural" ? 0.35 : style === "exaggerated" ? 2.2 : 1.15;

  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i);
    const z = position.getZ(i);
    const lon = centerLon + (x / 6) * cropWidth;
    const lat = centerLat - (z / 6) * cropHeight;
    const u = ((lon + 180) % 360 + 360) % 360 / 360;
    const v = THREE.MathUtils.clamp((90 - lat) / 180, 0, 0.999);
    const px = Math.min(image.width - 1, Math.max(0, Math.round(u * (image.width - 1))));
    const py = Math.min(image.height - 1, Math.max(0, Math.round(v * (image.height - 1))));
    const pixelIndex = (py * image.width + px) * 4;
    const gray = pixels[pixelIndex];

    let height;
    if (source === "moon") {
      height = (gray / 255 * 24 - 12) * 0.032 * exaggeration;
    } else if (source === "mars") {
      const red = pixels[pixelIndex];
      const green = pixels[pixelIndex + 1];
      const blue = pixels[pixelIndex + 2];
      height = (((red + green + blue) / 765) - 0.5) * 0.18 * exaggeration;
    } else {
      height = (gray / 255 - 0.5) * 1.15 * exaggeration;
    }
    position.setY(i, height);
  }
  position.needsUpdate = true;
  geometry.computeVertexNormals();

  const texture = new THREE.CanvasTexture(sampleCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  const u = ((centerLon + 180) % 360 + 360) % 360 / 360;
  const v = THREE.MathUtils.clamp((90 - centerLat) / 180, 0, 0.999);
  texture.repeat.set(
    THREE.MathUtils.clamp(cropWidth / 360, 0.01, 1),
    THREE.MathUtils.clamp(cropHeight / 180, 0.01, 1),
  );
  texture.offset.set(
    THREE.MathUtils.clamp(u - cropWidth / 720, 0, 1 - texture.repeat.x),
    THREE.MathUtils.clamp(v - cropHeight / 360, 0, 1 - texture.repeat.y),
  );
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const material = new THREE.MeshStandardMaterial({
    map: texture,
    roughness: 0.82,
    metalness: 0.04,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  modelRoot.add(mesh);

  analyzeObject(modelRoot, sourceLabel);
  updateAnalysis(siteIndex);
  fitCameraToObject(modelRoot);
}

function analyzeObject(root, sourceName) {
  let vertices = 0;
  let triangles = 0;
  const box = new THREE.Box3();
  box.setFromObject(root);

  root.traverse((object) => {
    if (!object.isMesh || !object.geometry) return;
    const geometry = object.geometry;
    vertices += geometry.attributes.position?.count || 0;
    triangles += geometry.index
      ? geometry.index.count / 3
      : (geometry.attributes.position?.count || 0) / 3;
  });

  const size = box.getSize(new THREE.Vector3());
  document.querySelector("#metric-vertices").textContent = vertices.toLocaleString();
  document.querySelector("#metric-triangles").textContent = Math.round(triangles).toLocaleString();
  document.querySelector("#metric-size").textContent = `${Math.max(size.x, size.y, size.z).toFixed(1)} u`;
  document.querySelector("#analysis-source").textContent = sourceName;
}

function updateAnalysis(index) {
  const site = EARTH_ANALOG_SITES[index];
  const profile = environmentProfile(site);
  document.querySelector("#analysis-name").textContent = site.shortName;
  document.querySelector("#analysis-target").textContent = site.target;
  document.querySelector("#analysis-factors").textContent = site.keyFactors;
  document.querySelector("#env-soil").textContent = profile.soil;
  document.querySelector("#env-nutrients").textContent = profile.nutrients;
  document.querySelector("#env-gases").textContent = `${profile.gases} · Target: ${profile.targetData}`;
  document.querySelector("#env-wind").textContent = `${profile.wind}`;
  document.querySelector("#env-temperature").textContent =
    `${profile.temperature} · ${profile.targetName}: ${profile.targetTemperature}`;
  document.querySelector(".analog-lab-status").textContent = `${site.shortName} loaded`;
}

function fitCameraToObject(root) {
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const radius = Math.max(size.x, size.y, size.z) * 1.35;
  controls.target.copy(center);
  camera.position.copy(center).add(new THREE.Vector3(radius, radius * 0.7, radius));
  camera.lookAt(center);
  controls.update();
}

function loadUploaded(file) {
  const extension = file.name.split(".").pop().toLowerCase();
  const status = document.querySelector(".analog-lab-status");
  status.textContent = `Loading ${file.name}…`;
  const url = URL.createObjectURL(file);
  const onObject = (object) => {
    modelRoot.removeFromParent();
    modelRoot = new THREE.Group();
    modelRoot.add(object);
    scene.add(modelRoot);
    fitCameraToObject(modelRoot);
    analyzeObject(modelRoot, `${extension.toUpperCase()} upload`);
    document.querySelector("#analysis-name").textContent = file.name;
    document.querySelector("#analysis-target").textContent = "Local model";
    document.querySelector("#analysis-factors").textContent = "Inspect geometry, scale, silhouette, and mesh density.";
    document.querySelector("#env-soil").textContent = "Not available for uploaded geometry";
    document.querySelector("#env-nutrients").textContent = "Not available";
    document.querySelector("#env-gases").textContent = "Not available";
    document.querySelector("#env-wind").textContent = "Not available";
    document.querySelector("#env-temperature").textContent = "Not available";
    status.textContent = `${file.name} loaded`;
    URL.revokeObjectURL(url);
  };
  const onError = () => {
    status.textContent = `Could not load ${file.name}. Try GLB, OBJ, STL, or PLY.`;
    URL.revokeObjectURL(url);
  };

  if (extension === "glb" || extension === "gltf") {
    new GLTFLoader().load(url, (gltf) => onObject(gltf.scene), undefined, onError);
  } else if (extension === "obj") {
    new OBJLoader().load(url, onObject, undefined, onError);
  } else if (extension === "stl") {
    new STLLoader().load(url, (geometry) => {
      const mesh = new THREE.Mesh(
        geometry,
        new THREE.MeshStandardMaterial({ color: 0xb9a77e, roughness: 0.72 }),
      );
      onObject(mesh);
    }, undefined, onError);
  } else if (extension === "ply") {
    new PLYLoader().load(url, (geometry) => {
      geometry.computeVertexNormals();
      const mesh = new THREE.Mesh(
        geometry,
        new THREE.MeshStandardMaterial({ color: 0xb9a77e, roughness: 0.72 }),
      );
      onObject(mesh);
    }, undefined, onError);
  } else {
    onError();
  }
}

const preset = document.querySelector("#analog-preset");
const styleSelect = document.querySelector("#terrain-style");
const nasaSource = document.querySelector("#nasa-source");
const wireframe = document.querySelector("#wireframe-toggle");
const gridToggle = document.querySelector("#grid-toggle");
const rotate = document.querySelector("#rotate-toggle");

preset.addEventListener("change", () => {
  currentPreset = Number(preset.value);
  const source = EARTH_ANALOG_SITES[currentPreset].targetBody === "Moon" ? "moon" : "earth";
  nasaSource.value = source;
  generateTerrain(currentPreset, styleSelect.value, source);
});

styleSelect.addEventListener("change", () =>
  generateTerrain(currentPreset, styleSelect.value, nasaSource.value),
);

nasaSource.addEventListener("change", () =>
  generateTerrain(currentPreset, styleSelect.value, nasaSource.value),
);

wireframe.addEventListener("change", () => {
  modelRoot.traverse((object) => {
    if (object.isMesh) object.material.wireframe = wireframe.checked;
  });
});

gridToggle.addEventListener("change", () => {
  grid.visible = gridToggle.checked;
});

document.querySelector("#model-upload").addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (file) loadUploaded(file);
});

document.querySelector("#reset-view").addEventListener("click", () => fitCameraToObject(modelRoot));
document.querySelector("#capture-model").addEventListener("click", () => {
  renderer.render(scene, camera);
  const link = document.createElement("a");
  link.download = "terra-sync-analog-model.png";
  link.href = renderer.domElement.toDataURL("image/png");
  link.click();
});

document.querySelector("#nav-science")?.addEventListener("click", () => {
  location.href = "/resources.html";
});

window.addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

generateTerrain(0, "balanced", "earth");

function animate() {
  requestAnimationFrame(animate);
  if (rotate.checked) modelRoot.rotation.y += 0.0018;
  controls.update();
  renderer.render(scene, camera);
}
animate();
