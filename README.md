# Places - OpenFreeMap

Map provider for [Places](https://community.obsidian.md/plugins/places) using [OpenFreeMap](https://openfreemap.org/), with vector maps and POI discovery. 

This is not a stand-alone plugin, to use, install along side [Places](https://community.obsidian.md/plugins/places).

See the [sandbox](https://sandbox.places.md/) for interactive examples, configuration options, and usage details.

## Network requests

| Area                 | Request                                                      |
| -------------------- | ------------------------------------------------------------ |
| Map tiles and styles | Loads the selected map style, its glyphs, sprites, and tiles |

## Background tasks

None.

## Dependencies

| Library                                                      | Purpose                                        |
| ------------------------------------------------------------ | ---------------------------------------------- |
| [maplibre-gl](https://github.com/maplibre/maplibre-gl-js)    | GL map engine                                  |
| [places-shared](https://github.com/bobstanton/places-shared) | Shared map, overlay, routing, and utility code |
