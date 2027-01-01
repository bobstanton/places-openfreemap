import { featureDetails, vectorTilePresets, type VectorTileOverlayPreset } from 'places-shared/overlay';

const ATTRIBUTION = '<a href="https://openfreemap.org">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/">OpenMapTiles</a> © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>';

export function createOpenFreeMapOverlayPresets(): VectorTileOverlayPreset[] {
  return vectorTilePresets({
    provider: 'openfreemap',
    attribution: ATTRIBUTION,
    tileJson: () => 'https://tiles.openfreemap.org/planet',
  }, [{
    id: 'planet-openfreemap',
    description: 'Roads, buildings and water',
    layers: [
      { sourceLayer: 'transportation', layerType: 'line', style: { color: '#d9480f', width: 1.5 } },
      { sourceLayer: 'building', layerType: 'fill', zoom: { minZoom: 13 }, style: { fillColor: '#c0392b', fillOpacity: 0.3 } },
      { sourceLayer: 'water', layerType: 'fill', style: { fillColor: '#4dabf7', fillOpacity: 0.35 } },
    ],
  }, {
    id: 'peaks-openfreemap', description: 'Mountain peaks and elevations in meters',
    layers: [{
      ...featureDetails('Mountain peak', 'ele'), hoverStyle: { circleRadius: 12, color: '#ffbf00', opacity: 0.45 }, sourceLayer: 'mountain_peak', layerType: 'symbol', symbolPlacement: 'point', textField: 'name',
      filter: ['==', 'class', 'peak'], style: { textSize: 12, textColor: '#5c4333', textHaloColor: '#ffffff' },
      textExpression: ['concat', ['coalesce', ['get', 'name'], '▲'], ['case', ['has', 'ele'], ['concat', ' ', ['get', 'ele'], ' m'], '']],
    }],
  }, {
    id: 'parks-openfreemap', description: 'Parks and protected areas',
    layers: [{ ...featureDetails('Park'), hoverStyle: { fillOpacity: 0.4 }, sourceLayer: 'park', layerType: 'fill', style: { fillColor: '#388e3c', fillOpacity: 0.24 } }],
  },
    { id: 'buildings-openfreemap', description: 'Building footprints', layers: [{ ...featureDetails('Building'), sourceLayer: 'building', layerType: 'fill', style: { fillColor: '#985849', fillOpacity: 0.38 } }] },
    { id: 'roads-openfreemap', description: 'Road network', layers: [{ sourceLayer: 'transportation', layerType: 'line', style: { color: '#b55428', width: 2 } }] },
    { id: 'water-openfreemap', description: 'Waterways and water bodies', layers: [{ sourceLayer: 'water', layerType: 'fill', style: { fillColor: '#308bd1', fillOpacity: 0.38 } }, { sourceLayer: 'waterway', layerType: 'line', style: { color: '#308bd1', width: 2 } }] },
    { id: 'boundaries-openfreemap', description: 'Administrative boundaries', layers: [{ sourceLayer: 'boundary', layerType: 'line', style: { color: '#8548a4', width: 2 } }] },
    { id: 'landcover-openfreemap', description: 'Land cover', layers: [{ sourceLayer: 'landcover', layerType: 'fill', style: { fillColor: '#399555', fillOpacity: 0.38 } }] },
    { id: 'landuse-openfreemap', description: 'Land use', layers: [{ sourceLayer: 'landuse', layerType: 'fill', style: { fillColor: '#b99141', fillOpacity: 0.38 } }] },
    { id: 'pois-openfreemap', description: 'Points of interest', layers: [{ sourceLayer: 'poi', layerType: 'circle', ...featureDetails('Point of interest'), hoverStyle: { circleRadius: 7 }, style: { color: '#7a3ca3', circleRadius: 4, strokeColor: '#fff', strokeWidth: 1 } }] },
    { id: 'labels-openfreemap', description: 'Place, street and water names', layers: [{ sourceLayer: 'place', layerType: 'symbol', symbolPlacement: 'point', textField: 'name', style: { textColor: '#433738', textHaloColor: '#fff', textHaloWidth: 1.5, textSize: 12 } }, { sourceLayer: 'transportation_name', layerType: 'symbol', symbolPlacement: 'point', textField: 'name', style: { textColor: '#433738', textHaloColor: '#fff', textHaloWidth: 1.5, textSize: 12 } }, { sourceLayer: 'water_name', layerType: 'symbol', symbolPlacement: 'point', textField: 'name', style: { textColor: '#433738', textHaloColor: '#fff', textHaloWidth: 1.5, textSize: 12 } }] },
    { id: 'airports-openfreemap', description: 'Airports and runways', layers: [{ ...featureDetails('Aeroway', 'class', 'ref'), sourceLayer: 'aeroway', layerType: 'line', style: { color: '#b55428', width: 2 } }, { ...featureDetails('Airport', 'class', 'ele', 'iata', 'icao'), sourceLayer: 'aerodrome_label', layerType: 'symbol', symbolPlacement: 'point', textField: 'name', style: { textColor: '#433738', textHaloColor: '#fff', textHaloWidth: 1.5, textSize: 12 } }] },
    { id: 'house-numbers-openfreemap', description: 'House numbers', layers: [{ sourceLayer: 'housenumber', layerType: 'symbol', symbolPlacement: 'point', textField: 'housenumber', style: { textColor: '#433738', textHaloColor: '#fff', textHaloWidth: 1.5, textSize: 12 } }] },
  ]);
}
