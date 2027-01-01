// Korenmolen De Vriendschap (x=428.6, z=-896.7) en De Nieuwe Molen (x=616.6, z=-638.7) in Veenendaal.
// Coördinaten uit OpenStreetMap (ODbL) t.o.v. rd=[165900, 448650]; draaiende wieken via haak('omgeving').
// Hoogtes worden na de pijplijn geverifieerd en waar nodig verfijnd vanuit AHN (r_ndsm.npy).
import * as T from 'three';
import { GB, propMat, opPlek, ground, addSeg } from 'openworld';

const STEEN_WIT = [0.85, 0.83, 0.79];
const STEEN_GRIJS = [0.58, 0.56, 0.52];
const DONKER_KAP = [0.15, 0.16, 0.17];
const ZWART_ROEDE = [0.1, 0.11, 0.12];
const HOUT_BRUIN = [0.32, 0.23, 0.15];
const ZEIL_CREME = [0.86, 0.81, 0.68];
const IJZER = [0.22, 0.23, 0.25];
const WIT = [0.92, 0.92, 0.9];

const MOLENS = [
  { naam: 'veenendaal-molen-vriendschap', x: 427.6, z: -897.2, asH: 20.5, rompR: 4.1, kapHoek: -0.6, steen: STEEN_WIT, snelheid: 0.42 },
  { naam: 'veenendaal-molen-nieuwemolen', x: 616.8, z: -638.9, asH: 19.5, rompR: 4.5, kapHoek: -0.6, steen: STEEN_GRIJS, snelheid: 0.36 },
];

const draaiers = [];

function maakWieken(vlucht = 12.2) {
  const b = new GB();
  const r0 = 1.9, B = 1.75;
  // As en askop
  b.col(IJZER).mat(0.45, 0.6).at(0, 0, -0.35, Math.PI / 2, 0, 0).cyl(0.28, 0.32, 1.3, 12);
  b.col(ZWART_ROEDE).mat(0.4).at(0, 0, 0.35).box(0.76, 0.76, 0.85);
  b.col(WIT).mat(0.35).at(0, 0, 0.82, Math.PI / 2, 0, 0).cyl(0.18, 0.22, 0.12, 10);

  for (let k = 0; k < 4; k++) {
    const w = (k * Math.PI) / 2;
    const c = Math.cos(w), s = Math.sin(w);
    const dz = k % 2 ? 0.16 : -0.18;
    // Roede
    b.col(ZWART_ROEDE).mat(0.45).at(c * (vlucht * 0.5), s * (vlucht * 0.5), dz, 0, 0, w).box(vlucht, 0.24, 0.24);
    // Houten hekwerk langs de roede
    const len = vlucht - r0;
    const mid = r0 + len * 0.5;
    b.col(HOUT_BRUIN).mat(0.78).at(c * mid - s * (B * 0.45), s * mid + c * (B * 0.45), dz + 0.04, 0, 0, w).box(len, B * 0.9, 0.06);
    // Zeildoek (deels voorgespannen)
    b.col(ZEIL_CREME).mat(0.85).at(c * (mid + 0.3) - s * (B * 0.42), s * (mid + 0.3) + c * (B * 0.42), dz + 0.08, 0, 0, w).box(len * 0.78, B * 0.78, 0.04);
  }
  return new T.Mesh(b.build(), propMat());
}

export function bouwMolens(scene) {
  for (const m of MOLENS) {
    const b = new GB();
    // Stelling + bovenste taps toelopende romp-kraag
    b.col(HOUT_BRUIN).mat(0.82).at(0, 6.2, 0).cyl(m.rompR + 2.1, m.rompR + 2.1, 0.32, 16);
    b.col(m.steen).mat(0.86).at(0, m.asH * 0.5, 0).cyl(m.rompR - 0.95, m.rompR + 0.25, m.asH - 0.8, 16);
    // Achtkantige donkere molenkap + staartwerk-accent
    b.col(DONKER_KAP).mat(0.68).at(0, m.asH + 0.35, 0).cyl(1.85, m.rompR - 0.85, 3.1, 12);
    b.col(WIT).mat(0.45).at(0, m.asH + 0.1, -(m.rompR - 0.6), 0.25, 0, 0).box(0.32, 0.32, 7.5);
    const lijf = new T.Mesh(b.build(), propMat());
    lijf.name = m.naam;
    lijf.castShadow = true;
    lijf.receiveShadow = true;

    const wieken = maakWieken(12.2);
    wieken.name = m.naam + '-wieken';
    wieken.castShadow = true;
    wieken.position.set(0, m.asH, m.rompR - 0.5);
    wieken.rotation.z = 0.45;

    const g = new T.Group();
    g.add(lijf, wieken);
    g.rotation.y = m.kapHoek;
    g.visible = false;
    scene.add(g);

    draaiers.push({ mesh: wieken, snelheid: m.snelheid });

    opPlek(m.x, m.z, () => {
      const y = ground(m.x, m.z).h;
      g.position.set(m.x, y, m.z);
      g.visible = true;
      addSeg([m.x - m.rompR, m.z - m.rompR, m.x + m.rompR, m.z - m.rompR, y, y + m.asH]);
    });
  }
}

export function draaiMolens(dt) {
  const stap = Math.min(dt || 0, 0.1);
  for (const d of draaiers) {
    d.mesh.rotation.z -= d.snelheid * stap;
  }
}
