// Vriendelijke Veenendaalse straatpraatjes via REGELS uit 'openworld'.
import { REGELS } from 'openworld';

export function voegPraatjesToe() {
  REGELS.ochtend?.push(
    'Goeiemorgen in {stad}! Mooie ochtend op {straat}.',
    'Op de fiets langs de Brouwersgracht naar de Markt.',
    'De trein op Veenendaal Centrum rijdt weer op tijd.'
  );
  REGELS.middag?.push(
    'Middag! Even een rondje langs De Cultuurfabriek en de Oude Kerk.',
    'Als de wind goed staat, zie je beide molens mooi draaien.',
    'Druk in het koopcentrum vandaag, gezellig hè!'
  );
}
