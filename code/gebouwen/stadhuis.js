// Gemeentehuis Veenendaal (Raadhuisplein 1), De Cultuurfabriek & Bibliotheek (Kees Stipplein 74), en Theater De Lampegiet (Kerkewijk 10).
// Alle coördinaten rechtstreeks uit OpenStreetMap (ODbL) t.o.v. rd=[165900, 448650]. De gebouwen zelf komen uit de 3D Basisvoorziening;
// hier voegen we alleen strakke vlaggenmasten en vrijstaande naamborden toe op het open plein.
// Gebouwd met uitsluitend 'openworld' en 'three'.
import * as T from 'three';
import { GB, propMat, opPlek, ground, addSeg, bordTex, signMesh } from 'openworld';

const WIT = [0.92, 0.92, 0.9];
const ROOD = [0.74, 0.13, 0.12];
const BLAUW = [0.12, 0.28, 0.62];
const ORANJE = [0.85, 0.45, 0.08];

function zetBord(scene, x, z, yOff, w, h, rotY, bg, fg, lijnen, accent = null) {
  const tex = bordTex(bg, fg, lijnen, 512, 160, accent);
  const voor = signMesh(tex, w, h, 0.42);
  const achter = signMesh(tex, w, h, 0.42);
  achter.rotation.y = Math.PI;
  achter.position.z = -0.06;
  voor.position.z = 0.06;
  const g = new T.Group();
  g.add(voor, achter);
  g.rotation.y = rotY;
  g.visible = false;
  scene.add(g);
  opPlek(x, z, () => {
    const y = ground(x, z).h;
    g.position.set(x, y + yOff, z);
    g.visible = true;
  });
}

export function bouwStadhuisEnCultuur(scene) {
  // 1. Gemeentehuis Veenendaal (Raadhuisplein 1: x=789.7, z=257.8) — vrijstaande masten en bord op het open voorplein aan de zuidkant
  const gx = 789.7, gz = 257.8;
  const vb = new GB();
  for (const dx of [-8.8, -6.2, 6.2]) {
    vb.col(WIT).mat(0.35).at(dx, 4.8, 0).cyl(0.06, 0.08, 9.6, 8);
    vb.col(ORANJE).mat(0.3).at(dx, 9.7, 0).cyl(0.11, 0.11, 0.22, 8);
  }
  vb.col(ROOD).mat(0.75).at(-8.8 + 0.95, 8.8, 0).box(1.85, 0.45, 0.04);
  vb.col(WIT).mat(0.75).at(-8.8 + 0.95, 8.35, 0).box(1.85, 0.45, 0.04);
  vb.col(BLAUW).mat(0.75).at(-8.8 + 0.95, 7.9, 0).box(1.85, 0.45, 0.04);
  vb.col(BLAUW).mat(0.75).at(-6.2 + 0.95, 8.4, 0).box(1.85, 1.15, 0.04);
  vb.col(WIT).mat(0.75).at(6.2 + 0.95, 8.4, 0).box(1.85, 1.15, 0.04);
  const masten = new T.Mesh(vb.build(), propMat());
  masten.name = 'veenendaal-gemeentehuis-masten';
  masten.visible = false;
  masten.castShadow = true;
  scene.add(masten);

  opPlek(gx + 2, gz + 34, t => {
    const y = ground(gx + 2, gz + 34).h;
    masten.position.set(gx + 2, y, gz + 34);
    masten.visible = true;
    for (const dx of [-8.8, -6.2, 6.2]) {
      addSeg([gx + 2 + dx - 0.15, gz + 34, gx + 2 + dx + 0.15, gz + 34, y, y + 3], t.k);
    }
  });

  zetBord(
    scene, gx + 2, gz + 32.5, 2.9, 4.6, 1.25, 0,
    '#0f2a4a', '#f8fafc',
    [['GEMEENTEHUIS', 44, 700, 60], ['VEENENDAAL · RAADHUISPLEIN 1', 25, 600, 114, '#e2e8f0']],
    '#f4b91d'
  );

  // 2. De Cultuurfabriek & Bibliotheek Veenendaal (Kees Stipplein 74: x=915.3, z=-152.2) — bord vrij op het Kees Stipplein
  zetBord(
    scene, 954, -150, 3.0, 4.9, 1.32, Math.PI / 2,
    '#7c2d12', '#fff7ed',
    [['DE CULTUURFABRIEK', 40, 700, 58], ['BIBLIOTHEEK & DE MUZEN', 26, 600, 114, '#fed7aa']],
    '#fb923c'
  );

  // 3. Theater De Lampegiet (Kerkewijk 10: x=477.1, z=178.6) — bord vrij op het theaterplein aan de oostzijde
  zetBord(
    scene, 514, 184, 3.1, 4.6, 1.25, Math.PI / 2,
    '#4c1d95', '#faf5ff',
    [['DE LAMPEGIET', 44, 700, 60], ['THEATER VEENENDAAL', 28, 600, 114, '#ddd6fe']],
    '#c084fc'
  );
}
