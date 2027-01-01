import { App, Plugin } from "obsidian";
import { IPlaceExtensionSettings, IPlacesExtensionHostSettings } from "places-shared/settings";
import { IPlacePluginExtension, IPlacePluginExtensionExports, registerPlaceExtensionLifecycle, PLACES_EXTENSION_API_VERSION, type ExtensionSettingsGroup } from "places-shared/obsidian/services";
import { configureRequestLogging } from "places-shared/utils";
import { baseUrlSettingItem, styleDropdownItem } from "places-shared/obsidian/ui";
import { buildImageAlignment } from "places-shared/obsidian/maplibre";
import { openFreeMapStyleUrl, OpenFreeMapBlockProcessor, OPENFREEMAP_STYLES, OPENFREEMAP_STYLE_IDS } from "./OpenFreeMapBlockProcessor";
import "maplibre-gl/dist/maplibre-gl.css";
import { createOpenFreeMapOverlayPresets } from "places-openfreemap/core";

const DEFAULT_SETTINGS: IPlaceExtensionSettings = {
  baseUrl: "https://tiles.openfreemap.org",
  defaultStyle: "liberty"
};

export default class OpenFreeMapPlugin extends Plugin implements IPlacePluginExtension {
  readonly settingsDefaults = DEFAULT_SETTINGS;
  override onload() {
    registerPlaceExtensionLifecycle(this);
  }

  getPlaceExports(app: App, extensionSettings: IPlaceExtensionSettings, mainSettings: IPlacesExtensionHostSettings): IPlacePluginExtensionExports {
    configureRequestLogging(mainSettings.developerMode);

    const mapBlockProcessor = new OpenFreeMapBlockProcessor(app, extensionSettings, mainSettings.units, mainSettings.developerMode);
    const getStyleUrl = (style?: string): string => openFreeMapStyleUrl(extensionSettings, style || extensionSettings.defaultStyle || "liberty");

    return {
      apiVersion: PLACES_EXTENSION_API_VERSION,
      providers: [
        {
          name: "openfreemap",
          mapDefaults: { style: extensionSettings.defaultStyle },
          styles: OPENFREEMAP_STYLE_IDS,
          features: {
            poiDiscovery: true,
            vector: true,
            tileCache: true
          },
          map: mapBlockProcessor,
          imageAlignment: buildImageAlignment(app, 'OpenFreeMap', getStyleUrl)
        }
      ],
      overlayPresets: createOpenFreeMapOverlayPresets(),
      settingsGroup: this.settingsGroup(extensionSettings)
    };
  }

  private settingsGroup(settings: IPlaceExtensionSettings): ExtensionSettingsGroup {
    return {
      heading: "OpenFreeMap",
      icon: "map",
      displayValue: () => OPENFREEMAP_STYLES.find(style => style.value === settings.defaultStyle)?.name ?? "Liberty",
      reloadOn: ["defaultStyle", "baseUrl"],
      items: [
        baseUrlSettingItem("https://tiles.openfreemap.org"),
        styleDropdownItem({
          desc: "Style used when a code block does not specify one",
          styles: OPENFREEMAP_STYLES,
          fallbackStyle: "liberty"
        }),
      ],
    };
  }
}
