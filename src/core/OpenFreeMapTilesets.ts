import { featureDetails, vectorTilePresets, type VectorTileOverlayPreset } from 'places-shared/overlay';

const ATTRIBUTION = '<a href="https://openfreemap.org">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/">OpenMapTiles</a> © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>';

export function createOpenFreeMapOverlayPresets(): VectorTileOverlayPreset[] {
  return vectorTilePresets({
    provider: 'openfreemap',
    attribution: ATTRIBUTION,
    tileJson: () => 'https://tiles.openfreemap.org/planet',
  }, [{
    id: 'openfreemap-planet',
    description: 'Roads, buildings and water',
    layers: [
      { sourceLayer: 'transportation', layerType: 'line', style: { color: '#d9480f', width: 1.5 } },
      { sourceLayer: 'building', layerType: 'fill', zoom: { minZoom: 13 }, style: { fillColor: '#c0392b', fillOpacity: 0.3 } },
      { sourceLayer: 'water', layerType: 'fill', style: { fillColor: '#4dabf7', fillOpacity: 0.35 } },
    ],
  }, {
    id: 'openfreemap-peaks', description: 'Mountain peaks and elevations in meters',
    layers: [{
      ...featureDetails('Mountain peak', 'ele'), hoverStyle: { circleRadius: 12, color: '#ffbf00', opacity: 0.45 }, sourceLayer: 'mountain_peak', layerType: 'symbol', symbolPlacement: 'point', textField: 'name',
      filter: ['==', 'class', 'peak'], style: { textSize: 12, textColor: '#5c4333', textHaloColor: '#ffffff' },
      textExpression: ['concat', ['coalesce', ['get', 'name'], '▲'], ['case', ['has', 'ele'], ['concat', ' ', ['get', 'ele'], ' m'], '']],
    }],
  }, {
    id: 'openfreemap-parks', description: 'Parks and protected areas',
    layers: [{ ...featureDetails('Park', 'class'), hoverStyle: { fillOpacity: 0.4 }, sourceLayer: 'park', layerType: 'fill', style: { fillColor: '#388e3c', fillOpacity: 0.24 } }],
  }]);
}
