# Voor agents

Deze repository is een stadspakket: **Veenendaal**. Gemaakt voor de [Openworld Engine](https://github.com/jwhengeveld/openworld-engine), een open-wereldspel in de browser, op pc/Mac, Android en Nintendo Switch. Er is geen bouwstap. `ENGINE` hieronder is een kopie van de engine naast deze map:

```sh
git clone --filter=blob:none https://github.com/jwhengeveld/openworld-engine ../openworld-engine
```

## Mappenoverzicht (PR-conflictvrij)

```
pack.json          beschrijving, versie, spellen, licentie, bronnen; lijst vult `uitgeven` in
stad.json          kerngegevens: id, naam, regio, rd, plek, venster, tegel, lijst `inhoud`
inhoud/            modulaire JSON-onderdelen (elk bestand een eigen schema-validatie):
  plekken.json       plekken, fotoplekken, titelbeelden, wijzers
  wijken.json        wijken (CBS-vakken), lampen
  spellen.json       start, startWeg, races, kartbanen, ringen, sterren, missies, depots, ziekenhuis, boeven
  ov.json            ov, bussen, tram, drukkeHaltes
  gaten.json         gaten (grond, pand, hek, eigen, perron, kaaldak, binnengevel, holte)
  sfeer.json         inwoner, firmas, schepenNamen, kroos, dichtheid, automix
data/              de kaart uit de pijplijn van de engine: nooit met de hand wijzigen
code/
  stad.js            ingang van de eigen code (laadt losse modules uit gebouwen/ en sfeer/)
  gebouwen/          losse 3D-gebouwen en monumenten (één bestand per gebouw)
  sfeer/             lokale praatjes, grappen en sfeermodules
spellen/           eigen spellen van deze stad
modellen/          losse .glb-modellen (GLB 2.0 zonder Draco/Meshopt, max 50 MB/bestand)
beelden/ teksten/  titelbeeld en vertalingen (nl/en)
scripts/ docs/     herbouwscripts (`pijplijn.json`, `winkels.txt`) en herkomst; het spel haalt ze niet op
switch/            `lijst.json` voor het startscherm van de Nintendo Switch
AGENTS.md          deze handleiding (spelers downloaden haar niet)
CONTRIBUTING.md    handleiding voor mensen en pull requests (spelers downloaden haar niet)
```

## Welk bestand voor welke taak?

| Taak | Bestand(en) |
|---|---|
| Plek, monument of titelbeeld | `inhoud/plekken.json` (+ `docs/PLEKKEN.md`) |
| Wijk- of buurtnaam | `inhoud/wijken.json` |
| Race, kartbaan, missie, vliegring | `inhoud/spellen.json` |
| Bus-, tram- of treininfo | `inhoud/ov.json` |
| Nagebouwd 3D-gebouw | `code/gebouwen/<naam>.js` + `code/stad.js` + `inhoud/gaten.json` (`eigen`) |
| Eigen `.glb`-model | `modellen/<naam>.glb` + `code/gebouwen/<naam>.js` (`bestand` + `laadGlb`) + `inhoud/gaten.json` |
| Lokale praatjes / sfeer | `code/sfeer/<naam>.js` + `inhoud/sfeer.json` |
| Kaart opnieuw bouwen | in `ENGINE`: `python3 tools/maak_stad.py direct veenendaal …` |

## Coördinaten-spiekbrief

- In het spel, `stad.json`, `inhoud/*.json` en `code/*.js`: **x = oost, z = zuid** (meters vanaf `rd`).
- In `scripts/pijplijn.json` en `scripts/grens.json`: **y = noord** (`y = -z`).
- De hoogte van de grond is er pas als dat stuk kaart geladen is: gebruik `opPlek(x, z, f)` en `ground(x, z).h`.

## De kaart maken of verversen

Dat gebeurt in de engine: `python3 tools/maak_stad.py direct veenendaal …` (draaiboek: `docs/STAD-UITWERKEN.md`). Zet de uitkomst hierheen met:

```sh
node ENGINE/tools/compileer.mjs uitgeven veenendaal <deze map>
```

Eigen code, `inhoud/*.json` en eigen velden in `pack.json` blijven behouden.

## Na elke wijziging

```sh
node ENGINE/tools/compileer.mjs proef .       # speel het pakket lokaal
node ENGINE/tools/compileer.mjs uitgeven .    # lijst en SHA-256 controlegetallen bijwerken
node ENGINE/tools/compileer.mjs nakijken .    # schema's, inhoud/, imports en hashes (moet "Goed" geven)
```

Controleer in `proef` zelf of het klopt — ook met eigen code uit bij Instellingen. Hoog bij een uitgave `versie` op in `pack.json` en `stad.json`.

## Code-regels

- Invoer alleen uit `'openworld'` (de vaste ingang), `'three'` en relatieve paden (`./gebouwen/….js`). Vermijd diepe engine-paden (`openworld/engine/…`).
- Eigen bestanden haal je met `bestand('…')`, `bytes('…')` of `lees('…')`. Geen `fetch`, geen `import.meta.url`, geen adressen van buiten.
- Bouw geometrie één keer en schakel met `visible`; maak geen nieuwe meshes/materialen per frame.
- Teksten staan in `teksten/<taal>.json` en komen via `tekst('sleutel')`.
- Vang eigen fouten op zodat het spel nooit vastloopt. De stad moet ook zonder eigen code volledig speelbaar blijven.

## 3D-modellen (`.glb`)

- Zet bestanden onder `modellen/` (bijv. `modellen/stadhuis.glb`; toegestaan tot 50 MB per bestand en 600 MB per pakket, praktisch het liefst 0,5–5 MB).
- Laad ze via `bestand('modellen/<naam>.glb')` en `laadGlb(url)` uit `'openworld'` binnen `haak('bouwLaat', scene => …)`. Ze gaan daarna automatisch mee bij de Switch-opname (`opnemen.mjs`).
- Exporteer als **GLB 2.0 zonder Draco- of Meshopt-compressie** (de lichte ingebouwde lader heeft bewust geen externe decoder). Ingebedde PNG/JPEG/WebP-textures, PBR-materialen en vertexkleuren werken standaard.
- Vervang je een bestaand pand? Zet het oude pandvlak dan in `inhoud/gaten.json`, anders steekt het standaard 3D BAG-pand erdoorheen.
- Een `.glb` is alleen visueel: voeg in `opPlek(x, z, t => …)` eigen `addSeg([x0, z0, x1, z1, onder, boven], t.k)`-botswanden toe.

## Bronnen & grenzen

- **Alleen open data** (BGT, BAG, AHN, PDOK luchtfoto, 3D Basisvoorziening, OpenStreetMap ODbL, CBS, OVapi GTFS, NDW, Wikidata/Rijksmonumenten).
- **NOOIT** Google Street View, Google Maps, Google Earth of foto's/logo's van anderen gebruiken — ook niet om naar te kijken.
- **Strikte brontrouw**: verzin geen jaartallen, maten, winkels, wijken of geschiedenis. Bij twijfel weglaten of in `docs/open-vragen.json` zetten.
- Niet pushen en geen repository, onderwerp of release aanmaken zonder opdracht van de maker.
- Geen persoonlijke paden of namen in bestanden; geen macOS `._*`-bestanden committen.
- Het spel is ook voor kinderen: filter winkels en teksten zorgvuldig. Wapens of griezelige dingen? `"volwassen": true` in `pack.json`.

## Naslag in de engine

`docs/STADSPAKKET.md`, `docs/SPELLEN.md`, `docs/ENGINE.md`, `docs/STAD-UITWERKEN.md`.
