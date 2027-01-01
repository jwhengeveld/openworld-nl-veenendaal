# Bijdragen aan Veenendaal

Bedankt dat je wilt meebouwen aan **Veenendaal**! Door de modulaire opzet (`inhoud/` en `code/`) kun je kleine, gerichte pull requests insturen zonder dat je in dezelfde regels zit als een andere bijdrager.

## Welk bestand pas je aan?

| Wat je wilt doen | Bestand |
|---|---|
| Een herkenbare plek, fotoplek of titelbeeld toevoegen | `inhoud/plekken.json` |
| Een wijk- of buurtnaam verbeteren | `inhoud/wijken.json` |
| Een race, kartbaan, vliegring, ster of missie toevoegen | `inhoud/spellen.json` |
| Bus-, tram- of treinlijnen / drukke haltes aanpassen | `inhoud/ov.json` |
| Een gat, onderdoorgang of vervangen pand (`eigen`) melden | `inhoud/gaten.json` |
| Inwonernaam, firmanamen, dichtheid of sfeer bijwerken | `inhoud/sfeer.json` |
| Een herkenbaar gebouw in 3D nabouwen | `code/gebouwen/<naam>.js` (+ aanroepen in `code/stad.js`) |
| Een eigen `.glb`-model toevoegen | `modellen/<naam>.glb` (+ inladen in `code/gebouwen/<naam>.js`) |
| Lokale praatjes of sfeereffecten | `code/sfeer/<naam>.js` |
| Winkels of pijplijninstellingen voor een nieuwe kaartbouw | `scripts/winkels.txt` of `scripts/pijplijn.json` |
| Vertalingen (Nederlands / Engels) | `teksten/nl.json` / `teksten/en.json` |

## Werkwijze (kort)

1. Maak een branch en pas alleen het relevante bestand aan.
2. Hoog `versie` op in `pack.json` en `stad.json` (bij een nieuwe uitgave).
3. Draai in de map van de [Openworld Engine](https://github.com/jwhengeveld/openworld-engine):
   ```sh
   node ../openworld-engine/tools/compileer.mjs uitgeven .
   node ../openworld-engine/tools/compileer.mjs nakijken .
   node ../openworld-engine/tools/compileer.mjs proef .
   ```
4. Open een pull request. De automatische controle (`nakijken.yml`) kijkt schema's, controlegetallen en code-invoer direct na.

## 3D-modellen (`.glb`)

- Zet `.glb`-bestanden in `modellen/` en laad ze met `bestand('modellen/<naam>.glb')` en `laadGlb(url)` uit `'openworld'` (ze worden ook automatisch meegenomen op de Nintendo Switch).
- Exporteer als **GLB 2.0 zonder Draco- of Meshopt-compressie** (max. 50 MB per bestand, praktisch liever 0,5–5 MB).
- Vervang je een bestaand 3D-pand? Meld het oude vlak in `inhoud/gaten.json` en voeg met `addSeg(...)` botswanden toe in `opPlek(...)`.

## Regels voor betrouwbare data

- **Alleen open data of eigen waarnemingen** (PDOK BGT/BAG/AHN/luchtfoto, OpenStreetMap, CBS, OVapi, Wikidata/Rijksmonumenten).
- **Nooit** Google Maps, Street View of foto's/logo's van anderen gebruiken — ook niet om naar te kijken.
- **Niets verzinnen**: twijfel je over een bouwjaar, naam of winkel? Vermeld het in `docs/open-vragen.json`.
- **Kindvriendelijk**: houd namen en teksten geschikt voor alle leeftijden.

---

## English

Contributions to **Veenendaal** are welcome! The city pack is split into small files under `inhoud/` and `code/` so PRs stay focused and conflict-free:

- Landmarks/views → `inhoud/plekken.json`
- Neighbourhoods → `inhoud/wijken.json`
- Races, kart tracks, missions, collectibles → `inhoud/spellen.json`
- Public transport → `inhoud/ov.json`
- Building/ground cutouts → `inhoud/gaten.json`
- Atmosphere, local company names → `inhoud/sfeer.json`
- Custom 3D landmarks → `code/gebouwen/<name>.js` (wired in `code/stad.js`)
- Custom `.glb` models → `modellen/<name>.glb` (loaded via `bestand()` + `laadGlb()` from `'openworld'`; export GLB 2.0 without Draco/Meshopt, add cutouts in `inhoud/gaten.json` and collision walls via `addSeg()`; automatically included in Switch builds)

Run `uitgeven` and `nakijken` from the Openworld Engine before opening a PR. Only use open data (never Google imagery/Street View) and never invent facts.
