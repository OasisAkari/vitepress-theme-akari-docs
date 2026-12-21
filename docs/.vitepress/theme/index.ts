import { inBrowser, type Theme } from "vitepress";
import DefaultTheme from "vitepress/theme-without-fonts";

import { provideAkariSiteData } from "./composables/useLocales";
import { getAkariGpuTier } from "./gpu-tier";
import SearchDock from "./search/components/SearchDock.vue";
import DocHint from "./components/content/DocHint.vue";
import ImagePreview from "./components/content/ImagePreview.vue";
import Layout from "./layouts/AkariLayout.vue";
import { routeComponentLinks, smoothScrollAnchors } from "./links";
import "./styles/index.css";

if (!import.meta.env.SSR) {
  void import("./m3e").then(() => {
    document.documentElement.dataset.akariReady = "";
    window.dispatchEvent(new Event("akari-ready"));
  });
}

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app, router, siteData }) {
    provideAkariSiteData(app, siteData);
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
  },
} satisfies Theme;

export { DocHint };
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
export { default as AkariImagePreview } from "./components/content/ImagePreview.vue";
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
