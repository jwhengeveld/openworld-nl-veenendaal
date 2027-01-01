# Herkomst en bronnen — Veenendaal

Deze stad is opgebouwd met de [Openworld Engine](https://github.com/jwhengeveld/openworld-engine) vanuit open Nederlandse geodata. Er zijn geen beelden van Google of Google Street View in deze repository opgenomen.

## Gebruikte open bronnen

- **BGT, BAG, AHN en luchtfoto**: Kadaster, PDOK, Het Waterschapshuis en Beeldmateriaal Nederland (CC BY 4.0 / Publiek Domein)
- **3D Basisvoorziening**: Kadaster / PDOK (CC BY 4.0)
- **OpenStreetMap & Overture Maps**: © OpenStreetMap-bijdragers (ODbL) — winkels, scholen, kerken, stations, molens en sportparken
- **OVapi GTFS / Stichting OpenGeo**: Nederlandse dienstregeling van NS Sprinter (`S73`, `S74`), U-OV (`1`, `83`, `87`, `350`, `380`, `680`, `N8`) en RRReis (`4`, `505`)
- **NDW**: 4.136 verkeersborden (CC0 1.0)
- **CBS 2024**: 27 buurtgrenzen en bevolkingsdichtheid (45.186 inwoners in het 3×3 km-venster, CC BY 4.0)
- **Wikidata**: kerken, molens, stations, scholen en culturele gebouwen (CC0)

## Eigen 3D-code (`code/`)

- `code/gebouwen/oudekerk.js`: achtkantige dakruiter met uurwerk, galmgaten en spits op de bestaande 3D-kerk aan de Markt 9b (AHN-piek 20,1 m).
- `code/gebouwen/molens.js`: stelling, kap en **draaiende wieken** (via `haak('omgeving')`) op Korenmolen De Vriendschap (AHN-piek 28,2 m) en De Nieuwe Molen (AHN-piek 26,5 m).
- `code/gebouwen/stadhuis.js`: vlaggenmasten en vrijstaande borden bij het Gemeentehuis (Raadhuisplein 1), De Cultuurfabriek & Bibliotheek (Kees Stipplein 74) en Theater De Lampegiet (Kerkewijk 10).
- `code/gebouwen/voorzieningen.js`: herkenbare vrijstaande naamborden bij Brandweerkazerne Veenendaal, Politiebureau Veenendaal, Stations Veenendaal Centrum & West, Zwembad De Vallei, Sporthal West, Sportparken Panhuis & De Groene Velden, Rembrandt College, Ichthus College, Christelijk Lyceum Veenendaal en 9 basisscholen.
- `code/sfeer/praatjes.js`: vriendelijke lokale straatpraatjes via `REGELS`.

## Wat nog kan worden verfijnd

Zie [`open-vragen.json`](open-vragen.json). Inwoners en makers die Veenendaal goed kennen kunnen via pull requests verbeteringen aan `inhoud/*.json` of `code/gebouwen/` aanleveren.
