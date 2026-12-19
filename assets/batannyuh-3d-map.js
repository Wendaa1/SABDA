/**
 * Peta 3D HD Interaktif Desa Batannyuh
 * Diorama topografi resolusi tinggi (tekstur PBR prosedural, bayangan halus,
 * kontur sawah subak, atap genteng Bali, kanopi organik, dan riak air sungai).
 * Menggunakan data koordinat nyata Google Maps; informasi yang belum diketahui dikosongkan.
 */

const LAT0 = -8.5082;
const LNG0 = 115.1680;
const METERS_PER_LAT = 110574;
const METERS_PER_LNG = 110095;
const WORLD_SCALE = 0.015;

export function latLngToWorld(lat, lng) {
  return {
    x: (lng - LNG0) * METERS_PER_LNG * WORLD_SCALE,
    z: -(lat - LAT0) * METERS_PER_LAT * WORLD_SCALE
  };
}

export const VERIFIED_LOCATIONS = [
  {
    id: 'kantor-perbekel',
    name: 'Kantor Perbekel Desa Batannyuh',
    category: 'pemerintahan',
    categoryLabel: 'Pemerintahan',
    markerKind: 'kantor',
    lat: -8.5059829,
    lng: 115.1678842,
    roadOffset: -0.82,
    address: 'Jl. Wisnu Marga No.83, Batannyuh, Kec. Marga, Kab. Tabanan',
    note: 'Pusat administrasi Desa Batannyuh yang mengoordinasikan sinergi program TPS 3R, Bank Sampah, Teba Modern, dan pengelola lokal.',
    photo: 'assets/map-kantor-perbekel.jpg',
    photoSource: 'Google Street View · Jl. Wisnu Marga No. 83',
    actionLabel: 'Alur Simbiosis (Home)',
    actionHref: 'beranda.html'
  },
  {
    id: 'bale-banjar-belayu',
    name: 'Bale Banjar Batannyuh Belayu',
    category: 'pemerintahan',
    categoryLabel: 'Balai Banjar',
    markerKind: 'banjar',
    lat: -8.5052928,
    lng: 115.1682675,
    roadOffset: 0.82,
    address: 'Jl. Wisnu Marga No.61, Batannyuh, Kec. Marga, Kab. Tabanan',
    note: 'Simpul musyawarah warga pada koridor utara Jl. Wisnu Marga untuk sosialisasi pemilahan rumah tangga dan transisi Teba Modern.',
    photo: 'assets/map-bale-belayu.jpg',
    photoSource: 'Foto Google Maps · Bale Banjar Batannyuh Belayu',
    actionLabel: 'Skema Empowerment',
    actionHref: 'catatan.html'
  },
  {
    id: 'balai-umadiwang',
    name: 'Balai Banjar Umadiwang',
    category: 'pemerintahan',
    categoryLabel: 'Balai Banjar',
    markerKind: 'banjar',
    lat: -8.5114955,
    lng: 115.1671305,
    roadOffset: -0.82,
    displayZ: 5.05,
    address: 'Jl. Wisnu Marga, Batannyuh, Kec. Marga, Kab. Tabanan',
    note: 'Balai banjar di segmen selatan Jl. Wisnu Marga yang menjadi simpul keterlibatan warga dan pendataan Teba Modern.',
    photo: 'assets/map-balai-umadiwang.jpg',
    photoSource: 'Google Street View · Koridor Balai Umadiwang',
    actionLabel: 'Panduan Transisi Teba',
    actionHref: 'catatan.html'
  },
  {
    id: 'wiran-ukir',
    name: 'UD. Wiran Ukir',
    category: 'ukir',
    categoryLabel: 'Sentra Ukir Kayu',
    markerKind: 'ukir',
    lat: -8.5038206,
    lng: 115.1683811,
    roadOffset: 0.80,
    address: 'Jl. Wisnu Marga, Batannyuh, Kec. Marga, Kab. Tabanan',
    note: 'Bengkel seni ukir kayu tradisional Bali di ruas utara Jl. Wisnu Marga; serbuk dan potongan kayunya berpotensi masuk ke siklus briket dan media tanam.',
    photo: 'assets/map-wiran-ukir.jpg',
    photoSource: 'Foto Google Maps · Karya Gebyok UD. Wiran Ukir',
    actionLabel: 'Kisah Karya di Product',
    actionHref: 'etalase.html'
  },
  {
    id: 'danu-sari-ukir',
    name: 'Danu Sari Ukir',
    category: 'ukir',
    categoryLabel: 'Sentra Ukir Kayu',
    markerKind: 'ukir',
    lat: -8.5071324,
    lng: 115.1679143,
    roadOffset: 0.82,
    address: 'Jl. Wisnu Marga, Batannyuh, Kec. Marga, Kab. Tabanan',
    note: 'Perajin ukiran saka dan elemen arsitektur Bali di bagian tengah Jl. Wisnu Marga yang terhubung dalam jaringan pengrajin kayu desa.',
    photo: 'assets/map-danu-sari.jpg',
    photoSource: 'Foto Google Maps · Pilar Ukiran Danu Sari Ukir',
    actionLabel: 'Kisah Karya di Product',
    actionHref: 'etalase.html'
  },
  {
    id: 'pak-tu-ali',
    name: 'Usaha Ukir Pak Tu Ali',
    category: 'ukir',
    categoryLabel: 'Sentra Ukir Kayu',
    markerKind: 'ukir',
    lat: -8.509381,
    lng: 115.1672731,
    roadOffset: -0.82,
    address: 'Jl. Wisnu Marga, Batannyuh, Kec. Marga, Kab. Tabanan',
    note: 'Usaha ukir kayu di sisi tengah-selatan kawasan permukiman yang menghasilkan ukiran kayu khas Batannyuh serta residu serbuk kayu potensial.',
    photo: 'assets/map-pak-tu-ali.jpg',
    photoSource: 'Google Street View · Bengkel Ali Ukir',
    actionLabel: 'Kisah Karya di Product',
    actionHref: 'etalase.html'
  },
  {
    id: 'tubing-yeh-sungi-belayu',
    name: 'Wisata Tubing Yeh Sungi Belayu',
    category: 'sungai',
    categoryLabel: 'Koridor Yeh Sungi',
    markerKind: 'tubing',
    lat: -8.506274,
    lng: 115.1706095,
    address: 'Lembah Timur Sungai Yeh Sungi, kawasan Batannyuh - Belayu',
    note: 'Titik rekreasi air river tubing di lembah timur Desa Batannyuh dengan panorama bendung sungai dan tebing tropis.',
    photo: 'assets/map-tubing-belayu.jpg',
    photoSource: 'Foto Google Maps · Wisata Tubing Yeh Sungi Belayu',
    actionLabel: 'Potensi Sungai (Product)',
    actionHref: 'etalase.html'
  },
  {
    id: 'tubing-yeh-sungi',
    name: 'Tubing Yeh Sungi',
    category: 'sungai',
    categoryLabel: 'Koridor Yeh Sungi',
    markerKind: 'tubing',
    lat: -8.5061444,
    lng: 115.1706339,
    offsetZ: -0.78,
    offsetX: 0.35,
    address: 'Lembah Timur Sungai Yeh Sungi, Kec. Marga, Kab. Tabanan',
    note: 'Jalur susur sungai Tukad Yeh Sungi yang menjadi daya tarik wisata alam desa serta indikator langsung kebersihan aliran sungai.',
    photo: 'assets/sabda-doc-yehsungi.jpg',
    photoSource: 'Dokumentasi Asli · Aliran Tukad Yeh Sungi',
    actionLabel: 'Potensi Sungai (Product)',
    actionHref: 'etalase.html'
  },
  {
    id: 'yeh-sungi-selatan',
    name: 'Koridor Sungai Yeh Sungi (Selatan)',
    category: 'sungai',
    categoryLabel: 'Koridor Yeh Sungi',
    markerKind: 'river-corridor',
    lat: -8.513521,
    lng: 115.169876,
    address: 'Sisi tenggara lembah Tukad Yeh Sungi, Desa Batannyuh',
    note: 'Segmen aliran sungai bagian selatan yang mengapit lereng timur Batannyuh menuju area hilir dan subak.',
    photo: 'assets/sabda-doc-yehsungi.jpg',
    photoSource: 'Dokumentasi Asli · Koridor Yeh Sungi Batannyuh',
    actionLabel: 'Aksi Yowana Corner',
    actionHref: 'pojok-pemuda.html'
  }
].map((loc) => {
  const pt = latLngToWorld(loc.lat, loc.lng);
  const wz = typeof loc.displayZ === 'number' ? loc.displayZ : pt.z + (loc.offsetZ || 0);
  const wx = typeof loc.roadOffset === 'number' ? (-0.45 - 0.148 * wz + loc.roadOffset) : pt.x + (loc.offsetX || 0);
  return {
    ...loc,
    worldX: wx,
    worldZ: wz,
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${loc.lat},${loc.lng}`
  };
});

const CATEGORY_COLORS = {
  pemerintahan: '#ecc46b',
  ukir: '#e68a4d',
  sungai: '#5ed49b'
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function wisnuMargaX(z) {
  return -0.45 - 0.148 * z;
}

function eastRiverX(z) {
  const t = (z + 11) / 22;
  return 5.45 - t * 2.55 + Math.sin(t * Math.PI * 1.65) * 0.52;
}

function westRiverX(z) {
  const t = (z + 11) / 22;
  return -4.35 - Math.sin(t * Math.PI * 1.35) * 0.92;
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function sampleElevation(x, z) {
  const baseSlope = -z * 0.032;
  const wx = wisnuMargaX(z);
  const rxEast = eastRiverX(z);
  const rxWest = westRiverX(z);

  const ridgeMask = smoothstep(rxWest + 0.3, rxWest + 1.8, x) *
    (1 - smoothstep(rxEast - 2.1, rxEast - 0.5, x));
  const settlementHeight = ridgeMask * 1.36;

  /* Dataran sawah terasering (Subak Kukuh barat dan Belayu timur) */
  const outerWest = 1 - smoothstep(rxWest - 2.4, rxWest - 0.7, x);
  const outerEast = smoothstep(rxEast + 1.15, rxEast + 2.95, x);
  const terraceWave = z * 0.9 + x * 0.22;
  const terraceSteps = (Math.floor(terraceWave) + smoothstep(0.15, 0.85, terraceWave - Math.floor(terraceWave))) * 0.085;
  const outerElevation = (outerWest * 0.65 + outerEast * 0.72) + (outerWest + outerEast) * (0.14 - terraceSteps * 0.35);

  const distEastRiver = Math.abs(x - rxEast);
  const eastGorge = Math.exp(-(distEastRiver * distEastRiver) / 1.48) * 1.05;

  const distWestRiver = Math.abs(x - rxWest);
  const westGorge = Math.exp(-(distWestRiver * distWestRiver) / 1.15) * 0.74;

  const distWisnu = Math.abs(x - wx);
  const roadFlatten = Math.exp(-(distWisnu * distWisnu) / 0.16) * ridgeMask * 0.07;

  return baseSlope + settlementHeight + outerElevation - eastGorge - westGorge - roadFlatten;
}

/* Generator Tekstur PBR Topografi HD 1024x1024 (Peta Sawah Subak, Garis Kontur, & Tanah) */
function createTerrainTextures(THREE, terrainW, terrainD, isDark) {
  const size = 1024;
  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = size;
  diffCanvas.height = size;
  const dCtx = diffCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const dImg = dCtx.createImageData(size, size);
  const rImg = rCtx.createImageData(size, size);
  const dData = dImg.data;
  const rData = rImg.data;

  const rand = mulberry32(20261217);
  /* Noise halus cepat via hash koordinat agar kontur tetap tajam */
  const hash2 = (px, py) => {
    const n = Math.sin(px * 12.9898 + py * 78.233) * 43758.5453;
    return n - Math.floor(n);
  };

  for (let py = 0; py < size; py++) {
    const z = ((py / size) - 0.5) * terrainD;
    const rxEast = eastRiverX(z);
    const rxWest = westRiverX(z);
    const wx = wisnuMargaX(z);
    const sahaX = wx - 1.55;
    const pilahX = wx + 1.55;

    for (let px = 0; px < size; px++) {
      const x = ((px / size) - 0.5) * terrainW;
      const elev = sampleElevation(x, z);
      const grain = (hash2(px * 0.5, py * 0.5) - 0.5) * 14;

      const distEast = Math.abs(x - rxEast);
      const distWest = Math.abs(x - rxWest);
      const inRidge = x > rxWest + 0.65 && x < rxEast - 0.75;
      const isOuter = x < rxWest - 0.55 || x > rxEast + 0.75;

      let r = 86, g = 98, b = 72;
      let rough = 228;

      if (distEast < 1.35 || distWest < 1.05) {
        /* Lembah hijau lembap & batu sungai */
        const bedFactor = smoothstep(0.2, 1.25, Math.min(distEast, distWest));
        r = 24 + bedFactor * 26 + grain * 0.6;
        g = 46 + bedFactor * 42 + grain * 0.8;
        b = 40 + bedFactor * 16 + grain * 0.5;
        rough = Math.round(135 + bedFactor * 85);
      } else if (inRidge) {
        /* Punggungan permukiman: tanah subur, pekarangan, & bahu jalan */
        const nearMain = Math.min(
          Math.abs(x - wx),
          (z >= -4.8 && z <= 6.2) ? Math.abs(x - sahaX) : 99,
          (z >= -4.8 && z <= 6.2) ? Math.abs(x - pilahX) : 99,
          (Math.abs(x - wx) < 2.2) ? Math.abs(z - 5.75) : 99
        );
        const yardMask = Math.exp(-(nearMain * nearMain) / 0.25);
        r = 88 + yardMask * 44 + grain;
        g = 96 + yardMask * 32 + grain;
        b = 69 + yardMask * 30 + grain * 0.8;
        rough = Math.round(230 - yardMask * 30);
      } else if (isOuter) {
        /* Petak Sawah Terasering Subak (padi muda, tergenang air, pematang tanah) */
        const fieldU = x * 1.15 + Math.sin(z * 0.4) * 0.35;
        const fieldV = z * 0.92 + x * 0.14;
        const cellX = Math.floor(fieldU);
        const cellZ = Math.floor(fieldV);
        const fx = fieldU - cellX;
        const fz = fieldV - cellZ;
        const isBund = fx < 0.065 || fz < 0.075;
        const plotRand = hash2(cellX + 19, cellZ + 47);

        if (isBund) {
          /* Pematang tanah sawah */
          r = 74 + grain * 0.7;
          g = 68 + grain * 0.6;
          b = 50 + grain * 0.5;
          rough = 238;
        } else if (plotRand < 0.26) {
          /* Petak tergenang air memantulkan langit */
          r = 46 + grain * 0.4;
          g = 86 + grain * 0.5;
          b = 74 + grain * 0.5;
          rough = 58;
        } else if (plotRand < 0.68) {
          /* Padi hijau subur */
          r = 62 + plotRand * 18 + grain * 0.7;
          g = 112 + plotRand * 18 + grain * 0.8;
          b = 54 + grain * 0.5;
          rough = 175;
        } else {
          /* Padi menguning siap panen */
          r = 114 + grain * 0.7;
          g = 122 + grain * 0.7;
          b = 56 + grain * 0.5;
          rough = 195;
        }
      }

      /* Garis kontur elevasi topografi tipis setiap 0.24 unit tinggi */
      const contourFrac = ((elev + 5) / 0.24) % 1;
      if (contourFrac < 0.055 && distEast > 0.48 && distWest > 0.42) {
        r *= 0.86;
        g *= 0.86;
        b *= 0.86;
      }

      if (isDark) {
        r *= 0.84;
        g *= 0.86;
        b *= 0.86;
      }

      const idx = (py * size + px) * 4;
      dData[idx] = Math.max(0, Math.min(255, Math.round(r)));
      dData[idx + 1] = Math.max(0, Math.min(255, Math.round(g)));
      dData[idx + 2] = Math.max(0, Math.min(255, Math.round(b)));
      dData[idx + 3] = 255;

      rData[idx] = rough;
      rData[idx + 1] = rough;
      rData[idx + 2] = rough;
      rData[idx + 3] = 255;
    }
  }

  dCtx.putImageData(dImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  const mapTex = new THREE.CanvasTexture(diffCanvas);
  mapTex.anisotropy = 8;
  if ('colorSpace' in mapTex && THREE.SRGBColorSpace) mapTex.colorSpace = THREE.SRGBColorSpace;
  mapTex.needsUpdate = true;

  const roughTex = new THREE.CanvasTexture(roughCanvas);
  roughTex.anisotropy = 4;
  roughTex.needsUpdate = true;

  /* Sedikit variasi noise micro via rand agar compiler tidak menandai variabel mati */
  void rand();
  return { mapTex, roughTex };
}

/* Normal map riak air sungai prosedural 512x512 seamless */
function createWaterNormalTexture(THREE) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const data = img.data;

  const twoPi = Math.PI * 2;
  for (let y = 0; y < size; y++) {
    const v = (y / size) * twoPi;
    for (let x = 0; x < size; x++) {
      const u = (x / size) * twoPi;
      const dx = Math.cos(u * 4 + v * 2) * 0.45 + Math.cos(u * 7 - v * 5) * 0.25;
      const dy = Math.sin(v * 5 + u * 3) * 0.45 + Math.sin(v * 9 + u * 2) * 0.25;
      const nx = Math.max(0, Math.min(255, Math.round((dx * 0.5 + 0.5) * 255)));
      const ny = Math.max(0, Math.min(255, Math.round((dy * 0.5 + 0.5) * 255)));
      const idx = (y * size + x) * 4;
      data[idx] = nx;
      data[idx + 1] = ny;
      data[idx + 2] = 240;
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 16);
  tex.needsUpdate = true;
  return tex;
}

/* Tekstur aspal jalan desa lengkap dengan marka tengah dan trotoar tipis */
function createRoadTexture(THREE, hasDashedCenter) {
  const w = 128;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#474642';
  ctx.fillRect(0, 0, w, h);

  /* Tepi bahu jalan batu kapur Bali */
  ctx.fillStyle = '#8b8372';
  ctx.fillRect(0, 0, 11, h);
  ctx.fillRect(w - 11, 0, 11, h);

  /* Tekstur butir aspal tipis */
  const rand = mulberry32(9182);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  for (let i = 0; i < 600; i++) {
    ctx.fillRect(12 + rand() * (w - 24), rand() * h, 2, 2);
  }

  if (hasDashedCenter) {
    ctx.fillStyle = 'rgba(244, 239, 226, 0.72)';
    for (let y = 16; y < h; y += 52) {
      ctx.fillRect(w * 0.5 - 2, y, 4, 26);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 14);
  tex.anisotropy = 8;
  if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/* Tekstur potongan lapisan tanah geologi di sisi diorama */
function createStrataTexture(THREE) {
  const w = 256;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, '#4a3d2f');
  grad.addColorStop(0.22, '#3c3127');
  grad.addColorStop(0.58, '#282522');
  grad.addColorStop(1.0, '#171917');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const rand = mulberry32(404);
  for (let i = 0; i < 18; i++) {
    const y = i * 14 + rand() * 6;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 240, 215, 0.04)' : 'rgba(0, 0, 0, 0.14)';
    ctx.fillRect(0, y, w, 3 + rand() * 4);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(4, 1);
  if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export async function initBatannyuh3DMap() {
  const root = document.getElementById('peta-3d');
  if (!root) return;

  const gridEl = document.getElementById('map3dGrid');
  const stageEl = document.getElementById('map3dStage');
  const canvasWrap = document.getElementById('map3dCanvasWrap');
  const panelEl = document.getElementById('map3dPanel');
  const closeBtn = document.getElementById('map3dCloseBtn');
  const fullscreenBtn = document.getElementById('map3dFullscreenBtn');
  const compassBtn = document.getElementById('map3dCompassBtn');
  const compassHeadingEl = document.getElementById('map3dCompassHeading');
  const compassArrowEl = document.getElementById('map3dCompassArrow');
  const tooltipEl = document.getElementById('map3dTooltip');
  const detailTitleEl = document.getElementById('map3dDetailTitle');
  const detailCatEl = document.getElementById('map3dDetailCat');
  const detailAddrEl = document.getElementById('map3dDetailAddr');
  const detailNoteEl = document.getElementById('map3dDetailNote');
  const detailActionsEl = document.getElementById('map3dDetailActions');
  const photoFrameEl = document.getElementById('map3dPhotoFrame');
  const detailPhotoEl = document.getElementById('map3dDetailPhoto');
  const photoSourceEl = document.getElementById('map3dPhotoSource');
  const photoEmptyEl = document.getElementById('map3dPhotoEmpty');

  if (!gridEl || !stageEl || !canvasWrap || !panelEl) return;

  const filterButtons = Array.from(root.querySelectorAll('[data-map-filter]'));
  const layerButtons = Array.from(root.querySelectorAll('[data-map-layer]'));
  const cameraButtons = Array.from(root.querySelectorAll('[data-map-cam]'));

  let activeFilter = 'all';
  let selectedId = null;
  let hoveredId = null;
  const layerState = {
    roads: true,
    river: true,
    boundary: true
  };

  let onSelectMarkerHook = null;
  let onClearSelectionHook = null;
  let onFilterHook = null;
  let onLayerHook = null;
  let onCameraHook = null;
  let onResizeRequestHook = null;

  function updateDetailCard(loc) {
    if (!loc) return;
    selectedId = loc.id;
    gridEl.classList.add('has-selection');
    panelEl.hidden = false;

    detailTitleEl.textContent = loc.name;
    detailCatEl.textContent = loc.categoryLabel;
    detailCatEl.setAttribute('data-cat', loc.category);
    detailAddrEl.textContent = loc.address;
    detailNoteEl.textContent = loc.note;

    if (loc.photo && detailPhotoEl && photoFrameEl && photoEmptyEl && photoSourceEl) {
      photoFrameEl.classList.remove('is-loaded');
      detailPhotoEl.onload = () => photoFrameEl.classList.add('is-loaded');
      detailPhotoEl.onerror = () => {
        detailPhotoEl.hidden = true;
        photoSourceEl.hidden = true;
        photoEmptyEl.hidden = false;
        photoFrameEl.classList.add('is-loaded');
      };
      detailPhotoEl.src = loc.photo;
      detailPhotoEl.alt = `Dokumentasi lokasi ${loc.name}, Desa Batannyuh`;
      detailPhotoEl.hidden = false;
      photoSourceEl.textContent = loc.photoSource || 'Dokumentasi Lokasi';
      photoSourceEl.hidden = false;
      photoEmptyEl.hidden = true;
      if (detailPhotoEl.complete) photoFrameEl.classList.add('is-loaded');
    } else if (detailPhotoEl && photoFrameEl && photoEmptyEl && photoSourceEl) {
      detailPhotoEl.hidden = true;
      detailPhotoEl.removeAttribute('src');
      photoSourceEl.hidden = true;
      photoEmptyEl.hidden = false;
      photoFrameEl.classList.add('is-loaded');
    }

    detailActionsEl.innerHTML = `
      <a class="map3d-mini-btn primary" href="${loc.actionHref}">${loc.actionLabel}</a>
      <a class="map3d-mini-btn" href="${loc.mapsUrl}" target="_blank" rel="noopener">Google Maps ↗</a>
    `;

    if (onResizeRequestHook) {
      window.requestAnimationFrame(() => onResizeRequestHook());
    }
  }

  function clearSelection() {
    selectedId = null;
    gridEl.classList.remove('has-selection');
    panelEl.hidden = true;
    if (onClearSelectionHook) onClearSelectionHook();
    if (onResizeRequestHook) {
      window.requestAnimationFrame(() => onResizeRequestHook());
    }
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => clearSelection());
  }

  let wasNativeFs = false;

  function toggleFullscreenMode() {
    const isNativeFs = document.fullscreenElement === gridEl;
    const isCssFs = gridEl.classList.contains('is-fullscreen');
    if (isCssFs || isNativeFs) {
      gridEl.classList.remove('is-fullscreen');
      if (isNativeFs && document.exitFullscreen) {
        Promise.resolve(document.exitFullscreen()).catch(() => {});
      }
      syncFullscreenState();
      return;
    }
    gridEl.classList.add('is-fullscreen');
    syncFullscreenState();
    if (document.fullscreenEnabled && gridEl.requestFullscreen) {
      Promise.resolve(gridEl.requestFullscreen()).catch(() => {});
    }
  }

  function syncFullscreenState() {
    const active = document.fullscreenElement === gridEl || gridEl.classList.contains('is-fullscreen');
    if (fullscreenBtn) {
      fullscreenBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
      fullscreenBtn.textContent = active ? 'Exit' : 'Fullscreen';
    }
    if (onResizeRequestHook) {
      window.requestAnimationFrame(() => onResizeRequestHook());
      window.setTimeout(() => onResizeRequestHook(), 80);
    }
  }

  document.addEventListener('fullscreenchange', () => {
    const curNative = document.fullscreenElement === gridEl;
    if (wasNativeFs && !curNative) {
      gridEl.classList.remove('is-fullscreen');
    }
    wasNativeFs = curNative;
    syncFullscreenState();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && gridEl.classList.contains('is-fullscreen')) {
      gridEl.classList.remove('is-fullscreen');
      syncFullscreenState();
    }
  });

  if (compassBtn) {
    compassBtn.addEventListener('click', () => {
      if (onCameraHook) onCameraHook('north');
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.mapFilter || 'all';
      filterButtons.forEach((b) => {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      if (selectedId && !VERIFIED_LOCATIONS.some((l) => l.id === selectedId && (activeFilter === 'all' || l.category === activeFilter))) {
        clearSelection();
      }
      if (onFilterHook) onFilterHook(activeFilter);
    });
  });

  layerButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.mapLayer;
      if (!key || !(key in layerState)) return;
      layerState[key] = !layerState[key];
      btn.setAttribute('aria-pressed', layerState[key] ? 'true' : 'false');
      if (onLayerHook) onLayerHook(key, layerState[key]);
    });
  });

  cameraButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const camAct = btn.dataset.mapCam;
      if (camAct === 'fullscreen') {
        toggleFullscreenMode();
        return;
      }
      if (onCameraHook) onCameraHook(camAct);
    });
  });

  let THREE, OrbitControls;
  try {
    const mods = await Promise.race([
      Promise.all([
        import('three'),
        import('three/examples/jsm/controls/OrbitControls.js')
      ]),
      new Promise((_, reject) => window.setTimeout(() => reject(new Error('Three 3D map timeout')), 3000))
    ]);
    THREE = mods[0];
    OrbitControls = mods[1].OrbitControls;
  } catch (_err) {
    start2DFallback();
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch (_err) {
    start2DFallback();
    return;
  }

  const getIsDark = () => document.documentElement.getAttribute('data-landing-theme') === 'dark';
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCompactDevice = (window.innerWidth || 1280) < 768;

  const scene = new THREE.Scene();
  const initialW = canvasWrap.clientWidth || 1240;
  const initialH = canvasWrap.clientHeight || 670;
  const camera = new THREE.PerspectiveCamera(36, initialW / initialH, 0.2, 150);
  camera.position.set(11.4, 15.2, 17.6);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(initialW, initialH);
  if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  }
  if ('ACESFilmicToneMapping' in THREE) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
  }
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;

  canvasWrap.innerHTML = '';
  canvasWrap.appendChild(renderer.domElement);

  /* Pencahayaan lingkungan prosedural via PMREMGenerator untuk kilau air, atap, dan pin */
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const envSky = new THREE.Mesh(
      new THREE.SphereGeometry(20, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0xffe8c2, side: THREE.BackSide })
    );
    const envGround = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 36),
      new THREE.MeshBasicMaterial({ color: 0x2a4530 })
    );
    envGround.rotation.x = -Math.PI / 2;
    envGround.position.y = -3;
    envScene.add(envSky, envGround);
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    pmrem.dispose();
  } catch (_e) { /* Aman bila GPU menolak PMREM */ }

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enableZoom = false;
  controls.maxPolarAngle = Math.PI * 0.36;
  controls.minPolarAngle = 0.18;
  controls.minDistance = 8.5;
  controls.maxDistance = 30;
  controls.target.set(0.2, 0.72, 0.45);
  controls.update();

  /* Pencahayaan Matahari Tropis + Langit Sejuk + Bayangan 2048px */
  const hemiLight = new THREE.HemisphereLight(0xfff5e4, 0x2d4432, 0.85);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xfff1d4, 1.55);
  dirLight.position.set(14, 21, 10);
  dirLight.castShadow = true;
  const shadowRes = isCompactDevice ? 1024 : 2048;
  dirLight.shadow.mapSize.set(shadowRes, shadowRes);
  dirLight.shadow.camera.left = -14;
  dirLight.shadow.camera.right = 14;
  dirLight.shadow.camera.top = 15;
  dirLight.shadow.camera.bottom = -15;
  dirLight.shadow.camera.near = 2;
  dirLight.shadow.camera.far = 52;
  dirLight.shadow.bias = -0.0004;
  dirLight.shadow.normalBias = 0.028;
  scene.add(dirLight);

  const fillLight = new THREE.DirectionalLight(0x9bd9b5, 0.36);
  fillLight.position.set(-14, 9, -11);
  scene.add(fillLight);

  /* 1. Topografi Resolusi Tinggi + Tekstur PBR Sawah Subak & Kontur */
  const terrainW = 24;
  const terrainD = 26;
  const segX = isCompactDevice ? 156 : 208;
  const segZ = isCompactDevice ? 168 : 224;
  const terrainGeo = new THREE.PlaneGeometry(terrainW, terrainD, segX, segZ);
  terrainGeo.rotateX(-Math.PI / 2);

  const posAttr = terrainGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    posAttr.setY(i, sampleElevation(x, z));
  }
  terrainGeo.computeVertexNormals();

  const terrainTextures = createTerrainTextures(THREE, terrainW, terrainD, false);

  const terrainMat = new THREE.MeshStandardMaterial({
    map: terrainTextures.mapTex,
    roughnessMap: terrainTextures.roughTex,
    roughness: 1.0,
    metalness: 0.05
  });
  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  scene.add(terrainMesh);

  /* Dinding Lapisan Tanah Geologi Pejal Bertekstur Strata */
  const strataTex = createStrataTexture(THREE);
  const plinthMat = new THREE.MeshStandardMaterial({
    map: strataTex,
    roughness: 0.92,
    metalness: 0.04,
    side: THREE.DoubleSide
  });

  function buildTerrainSkirt() {
    const baseBottom = -2.15;
    const hw = terrainW * 0.5;
    const hd = terrainD * 0.5;
    const positions = [];
    const uvs = [];
    const indices = [];

    const addEdgeWall = (samples, flipOrder) => {
      const startIdx = positions.length / 3;
      const totalLen = samples.length - 1 || 1;
      samples.forEach(([sx, sz], idx) => {
        const sy = sampleElevation(sx, sz);
        const u = idx / totalLen;
        positions.push(sx, sy, sz);
        uvs.push(u, 1);
        positions.push(sx, baseBottom, sz);
        uvs.push(u, 0);
      });
      for (let i = 0; i < samples.length - 1; i++) {
        const b = startIdx + i * 2;
        if (flipOrder) {
          indices.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
        } else {
          indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
        }
      }
    };

    const northSamples = [];
    const southSamples = [];
    for (let i = 0; i <= segX; i++) {
      const x = -hw + (i / segX) * terrainW;
      northSamples.push([x, -hd]);
      southSamples.push([x, hd]);
    }
    const westSamples = [];
    const eastSamples = [];
    for (let i = 0; i <= segZ; i++) {
      const z = -hd + (i / segZ) * terrainD;
      westSamples.push([-hw, z]);
      eastSamples.push([hw, z]);
    }

    addEdgeWall(southSamples, false);
    addEdgeWall(northSamples, true);
    addEdgeWall(eastSamples, true);
    addEdgeWall(westSamples, false);

    const skirtGeo = new THREE.BufferGeometry();
    skirtGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    skirtGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    skirtGeo.setIndex(indices);
    skirtGeo.computeVertexNormals();
    return new THREE.Mesh(skirtGeo, plinthMat);
  }

  const skirtMesh = buildTerrainSkirt();
  const bottomCap = new THREE.Mesh(
    new THREE.PlaneGeometry(terrainW, terrainD),
    new THREE.MeshStandardMaterial({ color: 0x161816, roughness: 0.95 })
  );
  bottomCap.rotation.x = Math.PI / 2;
  bottomCap.position.y = -2.15;
  scene.add(skirtMesh, bottomCap);

  /* Helper Pita Ber-UV untuk Sungai dan Jalan Raya */
  function buildTexturedRibbon(points, halfWidth, yOffset, mat) {
    const curve = new THREE.CatmullRomCurve3(points);
    const steps = 120;
    const verts = [];
    const uvs = [];
    const indices = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const p = curve.getPointAt(t);
      const tan = curve.getTangentAt(t);
      const nx = -tan.z;
      const nz = tan.x;
      const len = Math.hypot(nx, nz) || 1;
      const ox = (nx / len) * halfWidth;
      const oz = (nz / len) * halfWidth;
      const py = sampleElevation(p.x, p.z) + yOffset;
      verts.push(p.x + ox, py, p.z + oz);
      uvs.push(0, t);
      verts.push(p.x - ox, py, p.z - oz);
      uvs.push(1, t);
      if (i < steps) {
        const b = i * 2;
        /* Urutan indeks berlawanan jarum jam agar permukaan pita menghadap +Y (ke atas) */
        indices.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    return mesh;
  }

  /* 2. Sungai HD Berkilau dengan Normal Map Mengalir + Kanopi Organik + Batang Pohon */
  const riverGroup = new THREE.Group();
  scene.add(riverGroup);

  const eastRiverPts = [];
  const westRiverPts = [];
  for (let z = -11.5; z <= 11.5; z += 1.2) {
    eastRiverPts.push(new THREE.Vector3(eastRiverX(z), 0, z));
    westRiverPts.push(new THREE.Vector3(westRiverX(z), 0, z));
  }

  const waterNormalTex = createWaterNormalTexture(THREE);
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x2b9582,
    emissive: 0x0f3b34,
    emissiveIntensity: 0.32,
    normalMap: waterNormalTex,
    normalScale: new THREE.Vector2(0.45, 0.45),
    roughness: 0.14,
    metalness: 0.42,
    transparent: true,
    opacity: 0.92
  });
  riverGroup.add(
    buildTexturedRibbon(eastRiverPts, 0.45, 0.18, waterMat),
    buildTexturedRibbon(westRiverPts, 0.25, 0.13, waterMat)
  );

  /* Kanopi Pepohonan Tropis Multi-Gumpal Organik + Batang (Cast Shadows) */
  const trunkGeo = new THREE.CylinderGeometry(0.032, 0.052, 0.34, 7);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4b382a, roughness: 0.92 });
  const crownGeo = new THREE.IcosahedronGeometry(0.24, 1);
  const crownMat = new THREE.MeshStandardMaterial({ roughness: 0.78, metalness: 0.04 });

  const treeSlots = [];
  const treeRand = mulberry32(771);
  for (let i = 0; i < 88; i++) {
    const isEast = i < 54;
    const z = -10.8 + treeRand() * 21.6;
    const sideDir = (i % 2 === 0 ? 1 : -1);
    const sideDist = 0.68 + treeRand() * 0.72;
    const x = (isEast ? eastRiverX(z) : westRiverX(z)) + sideDir * sideDist;
    if (Math.abs(x) > terrainW * 0.47 || Math.abs(z) > terrainD * 0.47) continue;
    treeSlots.push({ x, z, scale: 0.75 + treeRand() * 0.55 });
  }

  const trunksMesh = new THREE.InstancedMesh(trunkGeo, trunkMat, treeSlots.length);
  const crownsMesh = new THREE.InstancedMesh(crownGeo, crownMat, treeSlots.length * 3);
  trunksMesh.castShadow = true;
  crownsMesh.castShadow = true;
  crownsMesh.receiveShadow = true;

  const dummy = new THREE.Object3D();
  const foliagePalette = [
    new THREE.Color(0x2d5e36),
    new THREE.Color(0x3f7540),
    new THREE.Color(0x214a2b),
    new THREE.Color(0x528245)
  ];

  let crownIdx = 0;
  treeSlots.forEach((slot, i) => {
    const gy = sampleElevation(slot.x, slot.z);
    dummy.position.set(slot.x, gy + 0.17 * slot.scale, slot.z);
    dummy.rotation.set(0, treeRand() * Math.PI, 0);
    dummy.scale.setScalar(slot.scale);
    dummy.updateMatrix();
    trunksMesh.setMatrixAt(i, dummy.matrix);

    const offsets = [
      [0, 0.42, 0, 1.05],
      [0.14, 0.34, 0.1, 0.78],
      [-0.13, 0.35, -0.09, 0.74]
    ];
    offsets.forEach(([ox, oy, oz, sc]) => {
      dummy.position.set(
        slot.x + ox * slot.scale,
        gy + oy * slot.scale,
        slot.z + oz * slot.scale
      );
      dummy.rotation.set(treeRand() * 0.6, treeRand() * Math.PI, treeRand() * 0.6);
      dummy.scale.set(slot.scale * sc, slot.scale * sc * 0.88, slot.scale * sc);
      dummy.updateMatrix();
      crownsMesh.setMatrixAt(crownIdx, dummy.matrix);
      crownsMesh.setColorAt(crownIdx, foliagePalette[(i + crownIdx) % foliagePalette.length]);
      crownIdx++;
    });
  });
  if (crownsMesh.instanceColor) crownsMesh.instanceColor.needsUpdate = true;
  riverGroup.add(trunksMesh, crownsMesh);

  /* 3. 4 Ruas Jalan Beraspal HD + Kompleks Rumah Tradisional Atap Genteng Bali */
  const roadGroup = new THREE.Group();
  scene.add(roadGroup);

  const mainRoadTex = createRoadTexture(THREE, true);
  const sideRoadTex = createRoadTexture(THREE, false);
  const mainRoadMat = new THREE.MeshStandardMaterial({
    map: mainRoadTex,
    roughness: 0.68,
    metalness: 0.06,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });
  const sideRoadMat = new THREE.MeshStandardMaterial({
    map: sideRoadTex,
    roughness: 0.74,
    metalness: 0.05,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });

  const wisnuPts = [];
  const sahaDewaPts = [];
  const pilahPts = [];
  for (let z = -11.2; z <= 9.2; z += 1.0) {
    wisnuPts.push(new THREE.Vector3(wisnuMargaX(z), 0, z));
    if (z >= -4.8 && z <= 6.2) {
      sahaDewaPts.push(new THREE.Vector3(wisnuMargaX(z) - 1.55, 0, z));
      pilahPts.push(new THREE.Vector3(wisnuMargaX(z) + 1.55, 0, z));
    }
  }
  const bejiPts = [
    new THREE.Vector3(wisnuMargaX(5.8) - 2.15, 0, 5.85),
    new THREE.Vector3(wisnuMargaX(5.8), 0, 5.75),
    new THREE.Vector3(wisnuMargaX(5.8) + 2.15, 0, 5.65)
  ];

  roadGroup.add(
    buildTexturedRibbon(wisnuPts, 0.26, 0.145, mainRoadMat),
    buildTexturedRibbon(sahaDewaPts, 0.17, 0.125, sideRoadMat),
    buildTexturedRibbon(pilahPts, 0.17, 0.125, sideRoadMat),
    buildTexturedRibbon(bejiPts, 0.18, 0.13, sideRoadMat)
  );

  /* Rumah berpondasi + dinding krem + atap limas genteng terakota (bebas badan jalan) */
  const houseSlots = [];
  const houseRand = mulberry32(31415);
  for (let z = -8.2; z <= 6.5; z += 0.74) {
    if (Math.abs(z - 5.75) < 0.65) continue;
    const lanes = [-2.22, -0.84, 0.84, 2.22];
    const wx = wisnuMargaX(z);
    for (let l = 0; l < lanes.length; l++) {
      if (houseRand() < 0.30) continue;
      const hx = wx + lanes[l] + (houseRand() - 0.5) * 0.08;
      if (hx <= westRiverX(z) + 1.25 || hx >= eastRiverX(z) - 1.35) continue;
      /* Jarak aman terhadap as Jl. Wisnu Marga dan jalan samping */
      if (Math.abs(hx - wx) < 0.60) continue;
      if (z >= -5.2 && z <= 6.6) {
        if (Math.abs(hx - (wx - 1.55)) < 0.50 || Math.abs(hx - (wx + 1.55)) < 0.50) continue;
      }
      /* Sisakan ruang bersih di dekat penanda landmark interaktif utama */
      const nearLandmark = VERIFIED_LOCATIONS.some((v) => v.markerKind !== 'tubing' && v.markerKind !== 'river-corridor' && Math.hypot(v.worldX - hx, v.worldZ - z) < 0.92);
      if (nearLandmark) continue;
      houseSlots.push({
        x: hx,
        z,
        w: 0.28 + houseRand() * 0.10,
        h: 0.15 + houseRand() * 0.07,
        d: 0.28 + houseRand() * 0.10,
        rot: -0.145 + (houseRand() - 0.5) * 0.05
      });
    }
  }

  const wallGeo = new THREE.BoxGeometry(1, 1, 1);
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xede5d4, roughness: 0.84 });
  const roofGeo = new THREE.ConeGeometry(0.78, 0.42, 4);
  roofGeo.rotateY(Math.PI / 4);
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xa45136, roughness: 0.66, metalness: 0.08 });

  const wallInstanced = new THREE.InstancedMesh(wallGeo, wallMat, houseSlots.length);
  const roofInstanced = new THREE.InstancedMesh(roofGeo, roofMat, houseSlots.length);
  wallInstanced.castShadow = true;
  wallInstanced.receiveShadow = true;
  roofInstanced.castShadow = true;
  roofInstanced.receiveShadow = true;

  const roofTones = [
    new THREE.Color(0x8e4c3a),
    new THREE.Color(0x7e4233),
    new THREE.Color(0x9a5540),
    new THREE.Color(0x753e30)
  ];

  houseSlots.forEach((hs, idx) => {
    const gy = sampleElevation(hs.x, hs.z);
    dummy.position.set(hs.x, gy + hs.h * 0.5 + 0.02, hs.z);
    dummy.rotation.set(0, hs.rot, 0);
    dummy.scale.set(hs.w, hs.h, hs.d);
    dummy.updateMatrix();
    wallInstanced.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(hs.x, gy + hs.h + 0.12, hs.z);
    dummy.rotation.set(0, hs.rot, 0);
    dummy.scale.set(hs.w * 1.18, 0.52, hs.d * 1.18);
    dummy.updateMatrix();
    roofInstanced.setMatrixAt(idx, dummy.matrix);
    roofInstanced.setColorAt(idx, roofTones[idx % roofTones.length]);
  });
  if (roofInstanced.instanceColor) roofInstanced.instanceColor.needsUpdate = true;
  roadGroup.add(wallInstanced, roofInstanced);

  /* Jembatan Desa Melintasi Tukad Yeh Sungi (menambah detail hidup lembah timur) */
  const bridgeWoodMat = new THREE.MeshStandardMaterial({ color: 0x7c5338, roughness: 0.78 });
  const bridgeStoneMat = new THREE.MeshStandardMaterial({ color: 0x5c5b57, roughness: 0.88 });
  [-1.8, 5.72].forEach((bz) => {
    const rx = eastRiverX(bz);
    const bridgeGroup = new THREE.Group();
    const deckY = sampleElevation(rx, bz) + 0.34;
    bridgeGroup.position.set(rx, deckY, bz);
    bridgeGroup.rotation.y = -0.14;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.06, 0.34), bridgeWoodMat);
    deck.castShadow = true;
    deck.receiveShadow = true;
    const railL = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.09, 0.03), bridgeWoodMat);
    railL.position.set(0, 0.065, 0.15);
    const railR = railL.clone();
    railR.position.z = -0.15;
    const pierL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.34), bridgeStoneMat);
    pierL.position.set(-0.5, -0.15, 0);
    const pierR = pierL.clone();
    pierR.position.x = 0.5;
    bridgeGroup.add(deck, railL, railR, pierL, pierR);
    riverGroup.add(bridgeGroup);
  });

  /* 4. Garis Batas Poligon Luar Desa + Partikel Kunang-Kunang / Serbuk Sinar */
  const boundaryGroup = new THREE.Group();
  scene.add(boundaryGroup);

  const outerBoundaryCoords = [
    [-4.3, -4.6], [-2.5, -5.8], [0.8, -5.5], [2.4, -7.8], [5.8, -8.5],
    [4.4, -2.5], [3.5, 2.8], [2.9, 7.6], [-0.4, 7.2], [-3.8, 7.0],
    [-4.9, 4.1], [-4.4, 0.5], [-4.3, -4.6]
  ];
  const boundaryPts = outerBoundaryCoords.map(([bx, bz]) => (
    new THREE.Vector3(bx, sampleElevation(bx, bz) + 0.24, bz)
  ));
  const boundaryGeo = new THREE.BufferGeometry().setFromPoints(boundaryPts);
  const boundaryMat = new THREE.LineDashedMaterial({
    color: 0xf0c96e,
    dashSize: 0.55,
    gapSize: 0.26,
    transparent: true,
    opacity: 0.95
  });
  const boundaryLine = new THREE.Line(boundaryGeo, boundaryMat);
  boundaryLine.computeLineDistances();
  boundaryGroup.add(boundaryLine);

  /* Partikel Sinar Lembut Lembah Sungai & Sawah (Meningkatkan atmosfer 3D) */
  const ambientCount = 86;
  const ambientPositions = new Float32Array(ambientCount * 3);
  const ambientPhases = new Float32Array(ambientCount);
  const ambientRand = mulberry32(4291);
  for (let i = 0; i < ambientCount; i++) {
    const px = -7.5 + ambientRand() * 15.0;
    const pz = -9.5 + ambientRand() * 19.0;
    const py = sampleElevation(px, pz) + 0.55 + ambientRand() * 1.65;
    ambientPositions[i * 3] = px;
    ambientPositions[i * 3 + 1] = py;
    ambientPositions[i * 3 + 2] = pz;
    ambientPhases[i] = ambientRand() * Math.PI * 2;
  }
  const ambientGeo = new THREE.BufferGeometry();
  ambientGeo.setAttribute('position', new THREE.BufferAttribute(ambientPositions, 3));
  const ambientMat = new THREE.PointsMaterial({
    color: 0xf7dca0,
    size: 0.16,
    transparent: true,
    opacity: 0.62,
    depthWrite: false
  });
  const ambientMotes = new THREE.Points(ambientGeo, ambientMat);
  scene.add(ambientMotes);

  /* 5. Landmark 3D Ikonik + Cincin Suar Tanah (Tanpa Pin) */
  const landmarkGroup = new THREE.Group();
  scene.add(landmarkGroup);
  const landmarkObjects = [];
  const landmarkHitTargets = [];

  const innerHaloGeo = new THREE.RingGeometry(0.46, 0.58, 40);
  innerHaloGeo.rotateX(-Math.PI / 2);
  const activeHaloMat = new THREE.MeshBasicMaterial({
    color: 0xf4efe2,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.94
  });
  const activeHaloMesh = new THREE.Mesh(innerHaloGeo, activeHaloMat);
  activeHaloMesh.visible = false;
  scene.add(activeHaloMesh);

  const outerHaloGeo = new THREE.RingGeometry(0.64, 0.72, 40);
  outerHaloGeo.rotateX(-Math.PI / 2);
  const outerHaloMat = new THREE.MeshBasicMaterial({
    color: 0xecc46b,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.65
  });
  const activeOuterHaloMesh = new THREE.Mesh(outerHaloGeo, outerHaloMat);
  activeOuterHaloMesh.visible = false;
  scene.add(activeOuterHaloMesh);

  const stonePlinthMat = new THREE.MeshStandardMaterial({ color: 0x3b3833, roughness: 0.84 });
  const sandstoneMat = new THREE.MeshStandardMaterial({ color: 0xc2b59b, roughness: 0.82 });
  const ivoryWallMat = new THREE.MeshStandardMaterial({ color: 0xf4efe2, roughness: 0.74 });
  const terracottaRoofMat = new THREE.MeshStandardMaterial({ color: 0xd9623b, roughness: 0.48, metalness: 0.14 });
  const goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xf3cc6a, emissive: 0x996d1a, emissiveIntensity: 0.52, metalness: 0.72, roughness: 0.22 });
  const teakWoodMat = new THREE.MeshStandardMaterial({ color: 0x6e4126, roughness: 0.76 });
  const carvedSlabMat = new THREE.MeshStandardMaterial({ color: 0xc88042, roughness: 0.52, metalness: 0.16 });
  const bambooMat = new THREE.MeshStandardMaterial({ color: 0xa3854c, roughness: 0.78 });
  const tubeRedMat = new THREE.MeshStandardMaterial({ color: 0xe64b3a, roughness: 0.32, metalness: 0.08 });
  const beaconDiscGeo = new THREE.CircleGeometry(0.49, 36);
  beaconDiscGeo.rotateX(-Math.PI / 2);
  const beaconRingGeo = new THREE.RingGeometry(0.44, 0.55, 40);
  beaconRingGeo.rotateX(-Math.PI / 2);

  function buildLandmarkVisual(kind, glowMat, ringMat) {
    const g = new THREE.Group();

    const disc = new THREE.Mesh(beaconDiscGeo, glowMat);
    disc.position.y = 0.015;
    const beaconRing = new THREE.Mesh(beaconRingGeo, ringMat);
    beaconRing.position.y = 0.024;
    g.add(disc, beaconRing);

    if (kind === 'kantor') {
      const batur = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.1, 0.58), stonePlinthMat);
      batur.position.y = 0.05;
      batur.castShadow = true;
      batur.receiveShadow = true;

      const hall = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.26, 0.44), ivoryWallMat);
      hall.position.y = 0.23;
      hall.castShadow = true;

      const roof1 = new THREE.Mesh(new THREE.ConeGeometry(0.54, 0.24, 4), terracottaRoofMat);
      roof1.rotation.y = Math.PI / 4;
      roof1.position.y = 0.44;
      roof1.castShadow = true;

      const roof2 = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.2, 4), terracottaRoofMat);
      roof2.rotation.y = Math.PI / 4;
      roof2.position.y = 0.57;
      roof2.castShadow = true;

      const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.07, 0), goldTrimMat);
      finial.position.y = 0.71;

      const gateL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.08), sandstoneMat);
      gateL.position.set(-0.14, 0.16, 0.28);
      const gateR = gateL.clone();
      gateR.position.x = 0.14;
      g.add(batur, hall, roof1, roof2, finial, gateL, gateR);
    } else if (kind === 'banjar') {
      const batur = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.09, 0.5), stonePlinthMat);
      batur.position.y = 0.045;
      batur.castShadow = true;

      const core = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.22, 0.36), ivoryWallMat);
      core.position.y = 0.2;
      core.castShadow = true;

      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.25, 4), terracottaRoofMat);
      roof.rotation.y = Math.PI / 4;
      roof.position.y = 0.4;
      roof.castShadow = true;

      const ridge = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), goldTrimMat);
      ridge.position.y = 0.55;
      g.add(batur, core, roof, ridge);
    } else if (kind === 'territory') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.09, 8), sandstoneMat);
      base.position.y = 0.045;
      base.castShadow = true;

      const splitL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.32, 0.1), sandstoneMat);
      splitL.position.set(-0.12, 0.24, 0);
      splitL.castShadow = true;
      const splitR = splitL.clone();
      splitR.position.x = 0.12;

      const crest = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), goldTrimMat);
      crest.position.y = 0.31;
      g.add(base, splitL, splitR, crest);
    } else if (kind === 'ukir') {
      const deck = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.06, 0.48), teakWoodMat);
      deck.position.y = 0.03;
      deck.castShadow = true;

      const workshop = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.2, 0.36), teakWoodMat);
      workshop.position.y = 0.16;
      workshop.castShadow = true;

      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.43, 0.2, 4), terracottaRoofMat);
      roof.rotation.y = Math.PI / 4;
      roof.position.y = 0.35;
      roof.castShadow = true;

      const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.07, 0.04), goldTrimMat);
      lintel.position.set(0, 0.24, 0.19);

      const carvedPanel = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.04), carvedSlabMat);
      carvedPanel.position.set(0.24, 0.16, 0.18);
      carvedPanel.rotation.y = -0.35;
      carvedPanel.castShadow = true;
      g.add(deck, workshop, roof, lintel, carvedPanel);
    } else if (kind === 'tubing') {
      const raft = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.068, 12, 24), tubeRedMat);
      raft.rotation.x = Math.PI / 2;
      raft.position.y = 0.15;
      raft.castShadow = true;

      const innerFloat = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.05, 16), goldTrimMat);
      innerFloat.position.y = 0.14;

      const jetty = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.16), bambooMat);
      jetty.position.set(-0.24, 0.07, 0);
      jetty.castShadow = true;
      g.add(raft, innerFloat, jetty);
    } else {
      const weir = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.16), stonePlinthMat);
      weir.position.y = 0.07;
      weir.castShadow = true;
      const crest = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.04, 0.08), goldTrimMat);
      crest.position.set(0, 0.15, 0);
      g.add(weir, crest);
    }

    return { visualGroup: g, beaconRing };
  }

  VERIFIED_LOCATIONS.forEach((loc) => {
    const groundY = sampleElevation(loc.worldX, loc.worldZ);
    const baseOffset = (loc.markerKind === 'tubing' || loc.markerKind === 'river-corridor') ? 0.16 : 0.04;
    const colorHex = CATEGORY_COLORS[loc.category] || '#ecc46b';
    const holder = new THREE.Group();
    holder.position.set(loc.worldX, groundY + baseOffset, loc.worldZ);
    holder.rotation.y = (loc.markerKind === 'kantor' || loc.markerKind === 'banjar' || loc.markerKind === 'ukir') ? -0.145 : 0;

    const glowMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide
    });
    const ringMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide
    });

    const { visualGroup, beaconRing } = buildLandmarkVisual(loc.markerKind, glowMat, ringMat);

    const hitTarget = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.62, 0.85, 12),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitTarget.position.y = 0.35;
    hitTarget.userData.locId = loc.id;

    holder.add(visualGroup, hitTarget);
    landmarkGroup.add(holder);
    landmarkObjects.push({
      loc,
      holder,
      visualGroup,
      glowMat,
      ringMat,
      beaconRing,
      baseY: groundY + baseOffset,
      labelOffset: loc.markerKind === 'kantor' ? 0.96 : (loc.markerKind === 'tubing' ? 0.62 : 0.82)
    });
    landmarkHitTargets.push(hitTarget);
  });

  const desiredTarget = new THREE.Vector3(0.2, 0.72, 0.45);
  const desiredCamPos = new THREE.Vector3(11.4, 15.2, 17.6);
  let shouldTweenCamera = false;

  function focusMarker(loc, moveCamera) {
    if (!loc) return;
    const gy = sampleElevation(loc.worldX, loc.worldZ);
    const haloY = gy + ((loc.markerKind === 'tubing' || loc.markerKind === 'river-corridor') ? 0.19 : 0.08);
    activeHaloMesh.position.set(loc.worldX, haloY, loc.worldZ);
    activeOuterHaloMesh.position.set(loc.worldX, haloY + 0.008, loc.worldZ);
    outerHaloMat.color.set(CATEGORY_COLORS[loc.category] || '#ecc46b');
    activeHaloMesh.visible = true;
    activeOuterHaloMesh.visible = true;

    landmarkObjects.forEach((item) => {
      const active = item.loc.id === loc.id;
      item.visualGroup.scale.setScalar(active ? 1.18 : 1.0);
      item.glowMat.opacity = active ? 0.48 : 0.22;
      item.ringMat.opacity = active ? 0.98 : 0.78;
    });

    if (moveCamera) {
      desiredTarget.set(loc.worldX, gy + 0.55, loc.worldZ);
      desiredCamPos.set(loc.worldX + 6.4, gy + 8.4, loc.worldZ + 8.4);
      shouldTweenCamera = true;
    }
  }

  function resetFocusHighlight() {
    activeHaloMesh.visible = false;
    activeOuterHaloMesh.visible = false;
    landmarkObjects.forEach((item) => {
      item.visualGroup.scale.setScalar(1.0);
      item.glowMat.opacity = 0.22;
      item.ringMat.opacity = 0.78;
    });
  }

  function applyFilterToMarkers(filter) {
    landmarkObjects.forEach((item) => {
      const vis = filter === 'all' || item.loc.category === filter;
      item.holder.visible = vis;
    });
    renderer.shadowMap.needsUpdate = true;
  }

  function applyThemeColors() {
    const dark = getIsDark();
    const bgHex = dark ? 0x121916 : 0xe9e1d0;
    renderer.setClearColor(bgHex, 1);
    scene.fog = new THREE.Fog(bgHex, 28, 60);
    terrainMat.color.setHex(dark ? 0xd2dad4 : 0xffffff);
    dirLight.intensity = dark ? 1.35 : 1.58;
    hemiLight.intensity = dark ? 0.8 : 0.88;
    ambientMat.opacity = dark ? 0.82 : 0.45;
  }

  applyThemeColors();
  resetFocusHighlight();
  renderer.shadowMap.needsUpdate = true;

  const themeObserver = new MutationObserver(applyThemeColors);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-landing-theme'] });

  onSelectMarkerHook = (loc, moveCam) => focusMarker(loc, moveCam);
  onClearSelectionHook = () => resetFocusHighlight();
  onFilterHook = (filter) => applyFilterToMarkers(filter);
  onLayerHook = (key, visible) => {
    if (key === 'roads') roadGroup.visible = visible;
    if (key === 'river') riverGroup.visible = visible;
    if (key === 'boundary') boundaryGroup.visible = visible;
    renderer.shadowMap.needsUpdate = true;
  };
  onCameraHook = (action) => {
    if (action === 'reset') {
      desiredTarget.set(0.2, 0.72, 0.45);
      desiredCamPos.set(11.4, 15.2, 17.6);
      shouldTweenCamera = true;
    } else if (action === 'north') {
      desiredTarget.set(0.0, 0.72, 0.25);
      desiredCamPos.set(0.0, 14.8, 19.2);
      shouldTweenCamera = true;
    } else if (action === 'top') {
      desiredTarget.set(-0.2, 0.8, 0.0);
      desiredCamPos.set(-0.2, 24.0, 2.2);
      shouldTweenCamera = true;
    } else if (action === 'zoom-in' || action === 'zoom-out') {
      const offset = camera.position.clone().sub(controls.target);
      const factor = action === 'zoom-in' ? 0.78 : 1.26;
      const newLen = Math.max(controls.minDistance, Math.min(controls.maxDistance, offset.length() * factor));
      offset.setLength(newLen);
      desiredTarget.copy(controls.target);
      desiredCamPos.copy(controls.target).add(offset);
      shouldTweenCamera = true;
    }
  };

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDownPos = null;

  function pickMarkerAt(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const activeTargets = landmarkHitTargets.filter((mesh) => mesh.parent && mesh.parent.visible);
    const hits = raycaster.intersectObjects(activeTargets, false);
    if (!hits.length) return null;
    const hitId = hits[0].object.userData.locId;
    return VERIFIED_LOCATIONS.find((l) => l.id === hitId) || null;
  }

  renderer.domElement.addEventListener('pointerdown', (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
    shouldTweenCamera = false;
  });

  renderer.domElement.addEventListener('pointermove', (e) => {
    const loc = pickMarkerAt(e.clientX, e.clientY);
    const nextHoverId = loc ? loc.id : null;
    if (nextHoverId !== hoveredId) {
      hoveredId = nextHoverId;
      landmarkObjects.forEach((item) => {
        const isSel = item.loc.id === selectedId;
        const isHov = item.loc.id === hoveredId;
        item.visualGroup.scale.setScalar(isSel ? 1.18 : (isHov ? 1.1 : 1.0));
        item.glowMat.opacity = isSel ? 0.48 : (isHov ? 0.36 : 0.22);
      });
    }
    renderer.domElement.style.cursor = loc ? 'pointer' : 'grab';
  });

  renderer.domElement.addEventListener('pointerleave', () => {
    hoveredId = null;
    landmarkObjects.forEach((item) => {
      const isSel = item.loc.id === selectedId;
      item.visualGroup.scale.setScalar(isSel ? 1.18 : 1.0);
      item.glowMat.opacity = isSel ? 0.48 : 0.22;
    });
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!pointerDownPos) return;
    const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    pointerDownPos = null;
    if (moved > 8) return;
    const loc = pickMarkerAt(e.clientX, e.clientY);
    if (!loc) return;
    updateDetailCard(loc);
    focusMarker(loc, true);
  });

  function updateFloatingLabel() {
    if (!tooltipEl) return;
    const targetId = hoveredId || selectedId;
    if (!targetId) {
      tooltipEl.hidden = true;
      return;
    }
    const markerObj = landmarkObjects.find((p) => p.loc.id === targetId && p.holder.visible);
    if (!markerObj) {
      tooltipEl.hidden = true;
      return;
    }
    const worldPt = new THREE.Vector3(markerObj.loc.worldX, markerObj.baseY + markerObj.labelOffset, markerObj.loc.worldZ);
    worldPt.project(camera);
    if (worldPt.z > 1) {
      tooltipEl.hidden = true;
      return;
    }
    const cw = canvasWrap.clientWidth || 1240;
    const ch = canvasWrap.clientHeight || 670;
    const sx = (worldPt.x * 0.5 + 0.5) * cw;
    const sy = (-worldPt.y * 0.5 + 0.5) * ch;
    const minTop = cw < 480 ? 124 : 96;
    const maxBottom = cw < 480 ? ch - 96 : ch - 76;
    tooltipEl.hidden = false;
    tooltipEl.textContent = markerObj.loc.name;
    tooltipEl.style.left = `${Math.max(108, Math.min(cw - 108, sx))}px`;
    tooltipEl.style.top = `${Math.max(minTop, Math.min(maxBottom, sy))}px`;
  }

  function handleResize() {
    const nw = canvasWrap.clientWidth || 1240;
    const nh = canvasWrap.clientHeight || 670;
    if (nw < 10 || nh < 10) return;
    camera.aspect = nw / nh;
    camera.updateProjectionMatrix();
    renderer.setSize(nw, nh);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  }
  onResizeRequestHook = handleResize;
  window.addEventListener('resize', handleResize);
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => handleResize());
    ro.observe(canvasWrap);
  }

  let isSectionVisible = true;
  if ('IntersectionObserver' in window) {
    const visIo = new IntersectionObserver((entries) => {
      isSectionVisible = entries[0] ? entries[0].isIntersecting : true;
    }, { threshold: 0.02 });
    visIo.observe(root);
  }

  function formatCompassCardinal(bearingDeg) {
    const dirs = ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut'];
    const idx = Math.round(((bearingDeg % 360) + 360) % 360 / 45) % 8;
    return dirs[idx];
  }

  let clockTime = 0;
  let lastNow = performance.now();

  function tick(now) {
    requestAnimationFrame(tick);
    if (!isSectionVisible) {
      lastNow = now;
      return;
    }
    const dt = Math.min(0.05, (now - lastNow) / 1000);
    lastNow = now;

    if (!prefersReducedMotion) {
      clockTime += dt;
      if (activeHaloMesh.visible) {
        activeHaloMesh.scale.setScalar(1 + Math.sin(clockTime * 3.1) * 0.12);
        activeOuterHaloMesh.scale.setScalar(1 + Math.cos(clockTime * 3.1) * 0.14);
      }
      landmarkObjects.forEach((item, idx) => {
        if (item.loc.markerKind === 'tubing') {
          item.visualGroup.position.y = Math.sin(clockTime * 2.2 + idx) * 0.025;
        }
        item.beaconRing.scale.setScalar(1 + Math.sin(clockTime * 2.0 + idx * 0.7) * 0.055);
      });
      waterNormalTex.offset.y = (waterNormalTex.offset.y - dt * 0.24) % 1;
      waterMat.emissiveIntensity = 0.32 + Math.sin(clockTime * 2.2) * 0.07;
      ambientMotes.rotation.y = Math.sin(clockTime * 0.18) * 0.015;
    }

    if (shouldTweenCamera) {
      const alpha = Math.min(1, dt * 4.5);
      controls.target.lerp(desiredTarget, alpha);
      camera.position.lerp(desiredCamPos, alpha);
      if (camera.position.distanceTo(desiredCamPos) < 0.08) {
        shouldTweenCamera = false;
      }
    }

    controls.update();

    const deg = (controls.getAzimuthalAngle() * 180) / Math.PI;
    if (compassArrowEl) {
      compassArrowEl.style.transform = `rotate(${deg.toFixed(1)}deg)`;
    }
    if (compassHeadingEl) {
      const facingBearing = Math.round(((360 - deg) % 360 + 360) % 360) % 360;
      compassHeadingEl.textContent = `Hadap ${formatCompassCardinal(facingBearing)} · ${facingBearing}°`;
    }

    updateFloatingLabel();
    renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);

  function start2DFallback() {
    const c = document.createElement('canvas');
    c.style.width = '100%';
    c.style.height = '100%';
    c.style.display = 'block';
    canvasWrap.innerHTML = '';
    canvasWrap.appendChild(c);
    const ctx = c.getContext('2d');
    if (!ctx) return;

    const screenPts = [];
    function drawFallback() {
      const w = canvasWrap.clientWidth || 1000;
      const h = canvasWrap.clientHeight || 620;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const dark = getIsDark();
      ctx.fillStyle = dark ? '#0b0e0d' : '#e9e1d0';
      ctx.fillRect(0, 0, w, h);

      const toScreen = (wx, wz) => ({
        x: w * 0.5 + (wx - wz * 0.25) * (w / 22),
        y: h * 0.5 + (wz * 0.72) * (h / 18)
      });

      if (layerState.river) {
        ctx.strokeStyle = '#3ba88f';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let z = -11; z <= 11; z += 1) {
          const p = toScreen(eastRiverX(z), z);
          if (z === -11) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        ctx.lineWidth = 5;
        ctx.beginPath();
        for (let z = -11; z <= 11; z += 1) {
          const p = toScreen(westRiverX(z), z);
          if (z === -11) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      if (layerState.roads) {
        ctx.strokeStyle = dark ? '#cfc4ae' : '#6c624d';
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let z = -11; z <= 9; z += 1) {
          const p = toScreen(wisnuMargaX(z), z);
          if (z === -11) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      screenPts.length = 0;
      VERIFIED_LOCATIONS.forEach((loc) => {
        if (activeFilter !== 'all' && loc.category !== activeFilter) return;
        const p = toScreen(loc.worldX, loc.worldZ);
        const isSel = loc.id === selectedId;
        screenPts.push({ loc, x: p.x, y: p.y });
        ctx.beginPath();
        ctx.arc(p.x, p.y, isSel ? 12 : 9, 0, Math.PI * 2);
        ctx.strokeStyle = CATEGORY_COLORS[loc.category] || '#ecc46b';
        ctx.lineWidth = isSel ? 3.5 : 2.5;
        ctx.stroke();
        ctx.fillStyle = isSel ? CATEGORY_COLORS[loc.category] : 'rgba(20,24,21,0.75)';
        ctx.fill();
      });
    }

    c.addEventListener('click', (e) => {
      const rect = c.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const hit = screenPts.find((s) => Math.hypot(s.x - px, s.y - py) < 18);
      if (hit) {
        updateDetailCard(hit.loc);
        drawFallback();
      }
    });

    onSelectMarkerHook = () => drawFallback();
    onClearSelectionHook = () => drawFallback();
    onFilterHook = () => drawFallback();
    onLayerHook = () => drawFallback();
    onResizeRequestHook = drawFallback;
    window.addEventListener('resize', drawFallback);
    drawFallback();
  }
}

initBatannyuh3DMap();
