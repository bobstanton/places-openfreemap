import { App } from "obsidian";
import { type UnitsSystem } from "places-shared/units";
import { IPlaceExtensionSettings } from "places-shared/settings";
import { MapLibreProviderBase, setGlRuntime, installMaplibreWorker } from "places-shared/obsidian/maplibre";
import * as maplibregl from "maplibre-gl";
import maplibreWorkerCode from "maplibre-worker-bundle";

import { OPENFREEMAP_STYLES } from './OpenFreeMapStyles';
import { resolveOpenFreeMapGlyphsUrl } from './OpenFreeMapGlyphs';
import { styleIds } from 'places-shared/map';
export { OPENFREEMAP_STYLES };

export const OPENFREEMAP_STYLE_IDS = styleIds(OPENFREEMAP_STYLES);

export function openFreeMapStyleUrl(settings: IPlaceExtensionSettings, style: string): string {
  const root = (settings.baseUrl?.trim() || "https://tiles.openfreemap.org").replace(/\/+$/, "");
  return `${root}/styles/${style}`;
}

export class OpenFreeMapBlockProcessor extends MapLibreProviderBase {
  constructor(app: App, extensionSettings: IPlaceExtensionSettings, units: UnitsSystem, developerMode = false) {
    super(app, extensionSettings, units, developerMode);
    installMaplibreWorker(maplibregl, maplibreWorkerCode);
    setGlRuntime(maplibregl);
  }

  protected getStyleUrl(style: string): string | undefined {
    const styleId = style;

    if (!OPENFREEMAP_STYLE_IDS.includes(styleId)) return undefined;

    return openFreeMapStyleUrl(this.extensionSettings, styleId);
  }

  protected override resolveGlyphsUrl(url: string): string {
    return resolveOpenFreeMapGlyphsUrl(url);
  }

  protected override getSupportedStyles(): string[] {
    return OPENFREEMAP_STYLE_IDS;
  }

  protected getProviderClassName(): string {
    return 'openfreemap';
  }
}
