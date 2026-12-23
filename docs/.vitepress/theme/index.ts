import type {
  AkariHostPlugin,
  AkariMessagesOverride,
  AkariVariantMap,
} from "akari-ui-components/core";
import "akari-ui-components/motion/style.css";
import { DocHint, ImagePreview } from "akari-ui-components/primitives";
import "akari-ui-components/primitives/style.css";
import "akari-ui-components/reading/style.css";
import { SearchDock } from "akari-ui-components/search";
import "akari-ui-components/search/style.css";
import "akari-ui-components/settings/style.css";
import { inBrowser, type Theme } from "vitepress";
import DefaultTheme from "vitepress/theme-without-fonts";
import type { Component } from "vue";

import {
  installAkariUi,
  mapThemeMessagesToUiMessages,
  provideAkariUiBridge,
  resolveVitePressUrl,
} from "./bridge/akari-ui";
import { provideAkariThemeDefaults } from "./composables/useAkariConfig";
import { provideAkariSiteData } from "./composables/useLocales";
import { getAkariGpuTier, hasAkariGpu } from "./gpu-tier";
import Layout from "./layouts/AkariLayout.vue";
import { routeComponentLinks, smoothScrollAnchors } from "./links";
import {
  AKARI_STYLE_PRESETS,
  DEFAULT_STYLE_PRESET,
  isAkariStylePreset,
  resolveAkariStyleVariants,
} from "./presets";
import "./styles/index.css";
import type { AkariStylePresetName } from "./types";

if (!import.meta.env.SSR) {
  void import("./m3e").then(() => {
    document.documentElement.dataset.akariReady = "";
    window.dispatchEvent(new Event("akari-ready"));
  });
}

export interface AkariThemeOptions {
  style?: AkariStylePresetName;
  variants?: AkariVariantMap;
  messages?: AkariMessagesOverride;
  plugins?: AkariHostPlugin[];
  components?: Record<string, Component>;
  enhanceApp?: Theme["enhanceApp"];
}

export function createAkariTheme(options: AkariThemeOptions = {}): Theme {
  return {
    extends: DefaultTheme,
    Layout,
    async enhanceApp(ctx) {
      const { app, router, siteData } = ctx;
      provideAkariSiteData(app, siteData);
      if (options.style !== undefined || options.variants !== undefined) {
        provideAkariThemeDefaults(app, {
          style: options.style,
          variants: options.variants,
        });
      }
      installAkariUi(app, router, {
        components: options.components,
        plugins: options.plugins,
        variants: options.variants,
        messages: options.messages,
      });
      app.component("DocHint", DocHint);
      app.component("SearchDock", SearchDock);
      app.component("AkariImagePreview", ImagePreview);
      app.component("AkariSearchDock", SearchDock);
      if (inBrowser) {
        // Publish the tier on <html> before the first scroll; CSS uses it to
        // choose the GPU topbar transition over the cheaper surface mask.
        void getAkariGpuTier();
        routeComponentLinks(router);
        smoothScrollAnchors(router);
      }
      await options.enhanceApp?.(ctx);
    },
  } satisfies Theme;
}

export default createAkariTheme();

export { DocHint, ImagePreview as AkariImagePreview, SearchDock };
export * from "./types";
export { defineAkariConfig, defineAkariThemeConfig } from "./config";
export { defineAkariLanguage } from "./define";
export { AKARI_LANGUAGES, resolveLanguage } from "./i18n";
export {
  AKARI_CONTENT_ID,
  AKARI_SETTINGS_ID,
  AKARI_SIDEBAR_ID,
} from "./constants";
export {
  provideAkariComponents,
  useAkariConfig,
} from "./composables/useAkariConfig";
export { useAkariColorScheme } from "./composables/useColorScheme";
export { useAkariI18n } from "./composables/useI18n";
export { useAkariLocales } from "./composables/useLocales";
export type { AkariLocaleOption } from "./composables/useLocales";
export * from "./image-preview";
export { useAkariSettings } from "./composables/useSettings";
export { useSidebar } from "./composables/useSidebar";
export { registerSearchBackend } from "./search/registry";
export { useAkariSearch } from "./search/useSearch";
export type { AkariSearchTriggerRole } from "./search/useSearch";
export { useAkariSearchDock } from "./search/useSearchDock";
export type { AkariSearchDockApi } from "./search/useSearchDock";
export type {
  AkariSearchBackend,
  AkariSearchHandler,
} from "./search/types";
export {
  AKARI_STYLE_PRESETS,
  DEFAULT_STYLE_PRESET,
  getAkariGpuTier,
  hasAkariGpu,
  installAkariUi,
  isAkariStylePreset,
  mapThemeMessagesToUiMessages,
  provideAkariUiBridge,
  resolveAkariStyleVariants,
  resolveVitePressUrl,
};
export {
  registerHeroBackdrop,
  useHeroBackdrops,
  useHostLayouts,
  useHostOverlays,
  useHostRegistry,
  useHostSettingsPanels,
  type AkariHostPlugin,
  type AkariVariantMap,
} from "akari-ui-components/core";
