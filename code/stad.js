// Ingang van de eigen code voor Veenendaal.
// Alleen de vaste ingang 'openworld' en relatieve paden worden gebruikt.
import { haak } from 'openworld';
import { bouwStadhuisEnCultuur } from './gebouwen/stadhuis.js';
import { bouwOudeKerk } from './gebouwen/oudekerk.js';
import { bouwMolens, draaiMolens } from './gebouwen/molens.js';
import { bouwVoorzieningen } from './gebouwen/voorzieningen.js';
import { voegPraatjesToe } from './sfeer/praatjes.js';

voegPraatjesToe();

haak('bouwLaat', scene => {
  try {
    bouwStadhuisEnCultuur(scene);
    bouwOudeKerk(scene);
    bouwMolens(scene);
    bouwVoorzieningen(scene);
  } catch (e) {
    console.warn('veenendaal eigen bouw:', e);
  }
});

haak('omgeving', dt => {
  try {
    draaiMolens(dt);
  } catch (e) {
    console.warn('veenendaal molens:', e);
  }
});
