// Oude Kerk aan de Markt in Veenendaal (Markt 9b, OpenStreetMap x=508.2, z=14.0).
// Helder wit/crème gepleisterde kerkgevel, zwarte boogdeur, hoge boogramen met witte roeden en dakruiter met uurwerk.
// Gebouwd met uitsluitend 'openworld' en 'three'.
import * as T from 'three';
import { GB, propMat, opPlek, ground, addSeg, bordTex, signMesh } from 'openworld';

const WIT_PLEISTER = [0.92, 0.9, 0.85];
const DONKER_LEI = [0.16, 0.175, 0.195];
const ZWART_DEUR = [0.09, 0.1, 0.11];
const GLAS_DONKER = [0.14, 0.2, 0.26];
const WIT_ROEDE = [0.95, 0.95, 0.93];
const GOUD = [0.82, 0.62, 0.16];
const KOPER_GROEN = [0.24, 0.42, 0.36];

// Exacte piek en middelpunt uit AHN (r_ndsm.npy): x=516.5, z=15.0 (piek 20.14 m, dak mediaan 10.09 m).
const KERK_X = 516.5;
const KERK_Z = 15.0;
const NOK_HOOGTE = 10.6;

export function bouwOudeKerk(scene) {
  const b = new GB();

  // Dakruiter (achtkantig klokkentorentje op de nok van de kerk)
  b.col(DONKER_LEI).mat(0.65).at(0, NOK_HOOGTE + 1.2, 0).box(2.7, 2.5, 2.7);
  b.col(WIT_PLEISTER).mat(0.75).at(0, NOK_HOOGTE + 3.6, 0, 0, Math.PI / 8, 0).cyl(1.35, 1.45, 2.6, 8);
  // Galmgaten
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const dx = Math.sin(a) * 1.38;
    const dz = Math.cos(a) * 1.38;
    b.col(ZWART_DEUR).mat(0.5).at(dx, NOK_HOOGTE + 3.55, dz, 0, a, 0).box(0.58, 1.15, 0.1);
  }
  // Wijzerplaten op de dakruiter
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const dx = Math.sin(a) * 1.37;
    const dz = Math.cos(a) * 1.37;
    b.col(ZWART_DEUR).mat(0.4).at(dx, NOK_HOOGTE + 1.45, dz, 0, a, 0).box(0.95, 0.95, 0.08);
    b.col(WIT_ROEDE).mat(0.3).at(dx * 1.03, NOK_HOOGTE + 1.45, dz * 1.03, 0, a, 0).box(0.76, 0.76, 0.06);
    b.col(GOUD).mat(0.25).at(dx * 1.06, NOK_HOOGTE + 1.56, dz * 1.06, 0, a, 0).box(0.05, 0.28, 0.05);
  }
  // Spits, bol en windvaan
  b.col(DONKER_LEI).mat(0.6).at(0, NOK_HOOGTE + 8.1, 0, 0, Math.PI / 8, 0).cyl(0.12, 1.48, 6.4, 8);
  b.col(KOPER_GROEN).mat(0.4).at(0, NOK_HOOGTE + 11.4, 0).cyl(0.18, 0.18, 0.4, 10);
  b.col(GOUD).mat(0.2).at(0, NOK_HOOGTE + 12.1, 0).cyl(0.04, 0.04, 1.25, 8);
  b.col(GOUD).mat(0.2).at(0.18, NOK_HOOGTE + 12.55, 0).box(0.48, 0.22, 0.04);

  const ruiter = new T.Mesh(b.build(), propMat());
  ruiter.name = 'veenendaal-oudekerk-dakruiter';
  ruiter.visible = false;
  ruiter.castShadow = true;
  scene.add(ruiter);

  opPlek(KERK_X, KERK_Z, () => {
    const y = ground(KERK_X, KERK_Z).h;
    ruiter.position.set(KERK_X, y, KERK_Z);
    ruiter.visible = true;
    addSeg([KERK_X - 2.0, KERK_Z - 2.0, KERK_X + 2.0, KERK_Z - 2.0, y, y + 12]);
  });

  // Klein monumentenbord aan de open marktzijde (zonder dubbele pui-muur op de echte 3D-kerk)
  const tex = bordTex(
    '#1e293b', '#f8fafc',
    [['OUDE KERK', 46, 700, 60], ['MARKT 9B · VEENENDAAL', 28, 600, 114, '#e2e8f0']],
    512, 160, '#f4b91d'
  );
  const voor = signMesh(tex, 3.2, 1.0, 0.42);
  const achter = signMesh(tex, 3.2, 1.0, 0.42);
  achter.rotation.y = Math.PI;
  voor.position.z = 0.05;
  achter.position.z = -0.05;
  const g = new T.Group();
  g.add(voor, achter);
  g.visible = false;
  scene.add(g);
  opPlek(508.2, -10.5, () => {
    const y = ground(508.2, -10.5).h;
    g.position.set(508.2, y + 2.3, -10.5);
    g.visible = true;
  });
}
