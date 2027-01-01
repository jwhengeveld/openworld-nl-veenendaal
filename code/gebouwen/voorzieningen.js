// Herkenbare vrijstaande naamborden voor brandweer, politie, stations, zwembad, sporthallen en scholen in Veenendaal.
// Alle namen en coördinaten rechtstreeks uit OpenStreetMap (ODbL) t.o.v. rd=[165900, 448650].
// De gebouwen zelf komen volledig uit de Kadaster 3D Basisvoorziening (geen dubbele losse gevels).
// Gebouwd met uitsluitend 'openworld' en 'three'.
import * as T from 'three';
import { GB, propMat, opPlek, ground, addSeg, bordTex, signMesh } from 'openworld';

const STAAL = [0.18, 0.2, 0.22];
const ROOD = [0.74, 0.12, 0.1];
const WIT = [0.92, 0.92, 0.9];

const ZUILEN = [
  // Openbare diensten & OV (vrij geplaatst aan het voorplein/de stoep)
  { x: 662.3, z: 931.8, dx: -16, dz: 14, bg: '#991b1b', fg: '#ffffff', accent: '#f87171', l1: 'BRANDWEER', l2: 'VEENENDAAL', soort: 'brandweer' },
  { x: 756.6, z: 428.3, dx: 0, dz: 18, bg: '#1e3a8a', fg: '#ffffff', accent: '#facc15', l1: 'POLITIEBUREAU', l2: 'VEENENDAAL' },
  { x: 212.7, z: 676.2, dx: 18, dz: 6, bg: '#0b3f9e', fg: '#ffffff', accent: '#facc15', l1: 'STATION', l2: 'VEENENDAAL CENTRUM' },
  { x: -992.4, z: -222.1, dx: 6, dz: -18, bg: '#0b3f9e', fg: '#ffffff', accent: '#facc15', l1: 'STATION', l2: 'VEENENDAAL WEST' },
  // Sport & vrije tijd
  { x: -266.7, z: -20.7, dx: 0, dz: 14, bg: '#0369a1', fg: '#f0f9ff', accent: '#38bdf8', l1: 'ZWEMBAD', l2: 'DE VALLEI' },
  { x: -925.0, z: -239.9, dx: 0, dz: 14, bg: '#14532d', fg: '#f0fdf4', accent: '#4ade80', l1: 'SPORTHAL', l2: 'WEST' },
  { x: -485.1, z: -238.2, dx: 0, dz: 14, bg: '#14532d', fg: '#f0fdf4', accent: '#4ade80', l1: 'SPORTPARK', l2: 'PANHUIS' },
  { x: 1476.0, z: 949.4, dx: -14, dz: 0, bg: '#14532d', fg: '#f0fdf4', accent: '#4ade80', l1: 'SPORTPARK', l2: 'DE GROENE VELDEN' },
  // Middelbare en basisscholen (vrij op het schoolplein / bij de ingang)
  { x: 59.5, z: 526.1, dx: -22, dz: 12, bg: '#1d4ed8', fg: '#eff6ff', accent: '#f59e0b', l1: 'REMBRANDT', l2: 'COLLEGE' },
  { x: -1315.9, z: -166.0, dx: 18, dz: -10, bg: '#0f766e', fg: '#f0fdfa', accent: '#facc15', l1: 'ICHTHUS', l2: 'COLLEGE' },
  { x: 10.0, z: 1486.2, dx: 24, dz: -16, bg: '#1e40af', fg: '#eff6ff', accent: '#facc15', l1: 'CHRISTELIJK LYCEUM', l2: 'VEENENDAAL' },
  { x: -148.3, z: 72.7, dx: 0, dz: 10, bg: '#334155', fg: '#f8fafc', accent: '#38bdf8', l1: 'HET PERRON', l2: 'SCHOOL' },
  { x: -7.5, z: -69.4, dx: 0, dz: 10, bg: '#3f6212', fg: '#f7fee7', accent: '#a3e635', l1: 'JOHANNES', l2: 'CALVIJNSCHOOL' },
  { x: 64.8, z: 74.1, dx: 0, dz: 10, bg: '#9a3412', fg: '#fff7ed', accent: '#fdba74', l1: 'AAN DE BASIS', l2: 'MONTESSORI' },
  { x: 1133.8, z: 603.3, dx: 0, dz: 10, bg: '#0f766e', fg: '#f0fdfa', accent: '#5eead4', l1: 'ENGELENBURG', l2: 'SCHOOL' },
  { x: -1020.6, z: -49.5, dx: 0, dz: 10, bg: '#1d4ed8', fg: '#eff6ff', accent: '#93c5fd', l1: 'CBS HET BAKEN', l2: 'BASISSCHOOL' },
  { x: 1219.5, z: -337.1, dx: 0, dz: 10, bg: '#3f6212', fg: '#f7fee7', accent: '#a3e635', l1: 'DE PLANTAGE', l2: 'BASISSCHOOL' },
  { x: -674.6, z: -783.8, dx: 0, dz: 10, bg: '#7c2d12', fg: '#fff7ed', accent: '#fb923c', l1: 'DE SCHAKEL', l2: 'BASISSCHOOL' },
  { x: -473.8, z: 780.4, dx: 0, dz: 10, bg: '#334155', fg: '#f8fafc', accent: '#facc15', l1: 'PATRIMONIUM', l2: 'SCHOOL' },
  { x: -309.9, z: 188.5, dx: 0, dz: 10, bg: '#7e22ce', fg: '#faf5ff', accent: '#e879f9', l1: 'DE BLINK', l2: 'BASISSCHOOL' },
  // Extra wijken binnen de volledige gemeentegrens (Oost, Petenbos, Spitsbergen)
  { x: 2436.9, z: -49.0, dx: 0, dz: 16, bg: '#14532d', fg: '#f0fdf4', accent: '#4ade80', l1: 'SPORTHAL OOST', l2: 'SPIESHEEM 54' },
  { x: 2131.0, z: -344.5, dx: 0, dz: 14, bg: '#14532d', fg: '#f0fdf4', accent: '#4ade80', l1: 'SPORTPARK', l2: 'SPITSBERGEN' },
  { x: 2080.3, z: -843.2, dx: 0, dz: 12, bg: '#0f766e', fg: '#f0fdfa', accent: '#5eead4', l1: 'C.P. VAN LEERSUM', l2: 'BASISSCHOOL' },
  { x: 1728.7, z: 121.3, dx: 0, dz: 12, bg: '#1d4ed8', fg: '#eff6ff', accent: '#93c5fd', l1: 'SBO DE WINDROOS', l2: 'SCHOOL' },
  { x: 57.3, z: 2133.4, dx: 0, dz: 12, bg: '#9a3412', fg: '#fff7ed', accent: '#fdba74', l1: 'DE BURCHT', l2: 'PETENBOS' },
  { x: 85.9, z: 2075.3, dx: 0, dz: -12, bg: '#3f6212', fg: '#f7fee7', accent: '#a3e635', l1: 'MOZAÏEK', l2: 'PETENBOS' },
  { x: 1173.5, z: -1493.7, dx: 0, dz: 18, bg: '#4c1d95', fg: '#faf5ff', accent: '#c084fc', l1: 'DE BASILIEK', l2: 'WILTONSTRAAT 56' },
  { x: 1711.3, z: 475.1, dx: 0, dz: 14, bg: '#1e293b', fg: '#f8fafc', accent: '#f4b91d', l1: 'PNIËLKERK', l2: 'GHANDISTRAAT 2' },
];

export function bouwVoorzieningen(scene) {
  for (const item of ZUILEN) {
    const g = new GB();
    g.col(STAAL).mat(0.45).at(-1.3, 1.35, 0).cyl(0.07, 0.08, 2.7, 8);
    g.col(STAAL).mat(0.45).at(1.3, 1.35, 0).cyl(0.07, 0.08, 2.7, 8);
    if (item.soort === 'brandweer') {
      g.col(ROOD).mat(0.4).at(0, 2.8, 0).box(3.1, 0.16, 0.2);
      g.col(WIT).mat(0.35).at(0, 2.95, 0).cyl(0.14, 0.14, 0.18, 8);
    }
    const paal = new T.Mesh(g.build(), propMat());
    paal.castShadow = true;

    const tex = bordTex(
      item.bg,
      item.fg,
      [
        [item.l1, 42, 700, 58],
        [item.l2, 28, 600, 114],
      ],
      512,
      160,
      item.accent
    );
    const voor = signMesh(tex, 2.7, 0.88, 0.42);
    const achter = signMesh(tex, 2.7, 0.88, 0.42);
    achter.rotation.y = Math.PI;
    voor.position.set(0, 2.15, 0.06);
    achter.position.set(0, 2.15, -0.06);
    const groep = new T.Group();
    groep.add(paal, voor, achter);
    groep.visible = false;
    scene.add(groep);

    const sx = item.x + (item.dx ?? 0);
    const sz = item.z + (item.dz ?? 10);
    opPlek(sx, sz, t => {
      const y = ground(sx, sz).h;
      groep.position.set(sx, y, sz);
      groep.visible = true;
      addSeg([sx - 1.4, sz, sx + 1.4, sz, y, y + 2.6], t.k);
    });
  }
}
