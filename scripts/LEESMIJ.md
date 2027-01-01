# Opnieuw bouwen

Deze map bevat de reproduceerbare bouwbestanden voor Veenendaal in de [Openworld Engine](https://github.com/jwhengeveld/openworld-engine):

- `pijplijn.json` → kopieer naar `game/steden/veenendaal/pijplijn.json`
- `winkels.txt` → kopieer naar `tools/winkels/veenendaal.txt`

Draai daarna in de engine-map:

```sh
NG_DATA=/pad/met/ruimte/data-veenendaal python3 tools/maak_stad.py build veenendaal --draai
node tools/compileer.mjs uitgeven veenendaal /pad/naar/openworld-nl-veenendaal
node tools/compileer.mjs splits /pad/naar/openworld-nl-veenendaal
node tools/compileer.mjs nakijken /pad/naar/openworld-nl-veenendaal
```
