import { computed, createSSRApp, defineComponent, h } from "vue";
import { renderToString } from "vue/server-renderer";
import { describe, expect, it, vi } from "vitest";
import type { Router } from "vitepress";

vi.mock("virtual:akari-image-colors", () => ({
  default: {},
}));

vi.mock("vitepress/theme-without-fonts", () => ({
  default: { name: "DefaultTheme" },
}));

const mockFrontmatter = vi.hoisted(() => ({ value: {} as Record<string, unknown> }));
const capturedTocProps = vi.hoisted(() => [] as Array<{ enabled?: boolean; maxDepth?: number }>);
const capturedFabsProps = vi.hoisted(() => [] as Array<{ showToc?: boolean; maxDepth?: number }>);

vi.mock("vitepress", () => ({
  inBrowser: false,
  onContentUpdated: () => {},
  withBase: (path: string) => `/docs${path}`,
  useData: () => ({
    theme: { value: {} },
    site: { value: { title: "Docs", lang: "en-US", base: "/docs/" } },
    lang: { value: "en-US" },
    dir: { value: "ltr" },
    page: { value: { relativePath: "index.md", filePath: "index.md", title: "Home" } },
    frontmatter: mockFrontmatter,
  }),
  useRouter: () => ({}),
}));

vi.mock("akari-ui-components/reading", async (importOriginal) => {
  const actual = await importOriginal<typeof import("akari-ui-components/reading")>();
  return {
    ...actual,
    TocRail: defineComponent({
      name: "StubTocRail",
      props: {
        enabled: { type: Boolean, default: true },
        maxDepth: { type: Number, default: 3 },
        overline: { type: String, default: undefined },
      },
      setup(props) {
        capturedTocProps.push({ enabled: props.enabled, maxDepth: props.maxDepth });
        return () => h("div", { "data-stub": "toc" });
      },
    }),
    ReadingFabs: defineComponent({
      name: "StubReadingFabs",
      props: {
        showToc: { type: Boolean, default: true },
        maxDepth: { type: Number, default: 3 },
        overline: { type: String, default: undefined },
        motion: { type: String, default: undefined },
      },
      setup(props) {
        capturedFabsProps.push({ showToc: props.showToc, maxDepth: props.maxDepth });
        return () => h("div", { "data-stub": "fabs" });
      },
    }),
  };
});

vi.mock("../docs/.vitepress/theme/layouts/AkariLayout.vue", () => ({
  default: defineComponent({
    name: "MockAkariLayout",
    render: () => h("div"),
  }),
}));

vi.mock("../docs/.vitepress/theme/styles/index.css", () => ({}));
vi.mock("akari-ui-components/primitives/style.css", () => ({}));
vi.mock("akari-ui-components/motion/style.css", () => ({}));
vi.mock("akari-ui-components/search/style.css", () => ({}));
vi.mock("akari-ui-components/reading/style.css", () => ({}));
vi.mock("akari-ui-components/settings/style.css", () => ({}));

import {
  useHeroBackdrops,
  useHostLayouts,
  useHostOverlays,
  useHostSettingsPanels,
  useUiContext,
  type AkariHostPlugin,
} from "akari-ui-components/core";
import {
  installAkariUi,
  mapThemeMessagesToUiMessages,
  provideAkariUiBridge,
  resolveVitePressUrl,
} from "../docs/.vitepress/theme/bridge/akari-ui";
import { resolveAkariConfig } from "../docs/.vitepress/theme/config";
import { provideAkariConfig } from "../docs/.vitepress/theme/composables/useAkariConfig";
import { provideAkariSettings } from "../docs/.vitepress/theme/composables/useSettings";
import DocFabs from "../docs/.vitepress/theme/components/content/DocFabs.vue";
import DocToc from "../docs/.vitepress/theme/components/content/DocToc.vue";
import { createAkariTheme } from "../docs/.vitepress/theme/index";

function makeFakeApp() {
  const provided = new Map<unknown, unknown>();
  const components = new Map<string, unknown>();
  const app = {
    provide(key: unknown, value: unknown) {
      provided.set(key, value);
      return app;
    },
    component(name: string, comp: unknown) {
      components.set(name, comp);
      return app;
    },
    use(plugin: { install?: (a: unknown) => void }) {
      plugin.install?.(app);
      return app;
    },
    _context: { provides: {} },
  };
  return { app, provided, components };
}

describe("akari-ui bridge", () => {
  it("resolves site-relative URLs through applyBase and leaves external/relative links untouched", () => {
    const applyBase = (path: string) => `/sub${path}`;
    expect(resolveVitePressUrl("/guide/intro", applyBase)).toBe("/sub/guide/intro");
    expect(resolveVitePressUrl("//cdn.example.com/a.js", applyBase)).toBe("//cdn.example.com/a.js");
    expect(resolveVitePressUrl("https://example.com", applyBase)).toBe("https://example.com");
    expect(resolveVitePressUrl("guide.md#sec", applyBase)).toBe("guide.md#sec");
    expect(resolveVitePressUrl("#heading", applyBase)).toBe("#heading");
  });

  it("maps theme DocHint and ImagePreview messages into ui messages override shape", () => {
    expect(mapThemeMessagesToUiMessages({})).toEqual({});

    const mapped = mapThemeMessagesToUiMessages({
      docHintDetail: "Details",
      docHintTip: "Hint",
      docHintRule: "Rule",
      docHintLimit: "Limit",
      docHintOpenLabel: "Open {label}",
      docHintClose: "Dismiss",
      imagePreview: "Preview {alt}",
      imagePreviewNoAlt: "Preview",
      imagePreviewOpen: "Expand",
      imagePreviewZoomIn: "Zoom +",
      imagePreviewZoomOut: "Zoom -",
      imagePreviewZoomStatus: "{percentage}",
      imagePreviewRotateLeft: "Left",
      imagePreviewRotateRight: "Right",
      imagePreviewResetView: "Reset",
      imagePreviewClose: "Close",
    });

    expect(mapped).toEqual({
      docHint: {
        detail: "Details",
        tip: "Hint",
        rule: "Rule",
        limit: "Limit",
        openLabel: "Open {label}",
        close: "Dismiss",
      },
      imagePreview: {
        preview: "Preview {alt}",
        previewNoAlt: "Preview",
        open: "Expand",
        zoomIn: "Zoom +",
        zoomOut: "Zoom -",
        zoomStatus: "{percentage}",
        rotateLeft: "Left",
        rotateRight: "Right",
        resetView: "Reset",
        close: "Close",
      },
    });
  });

  it("maps all 20 search* theme messages into result.search", () => {
    const mapped = mapThemeMessagesToUiMessages({
      searchPlaceholder: "Search docs",
      searchLabel: "Search label",
      searchShortcutLabel: "{label} ({shortcut})",
      searchClose: "Close",
      searchIntroTitle: "Intro title",
      searchIntroText: "Intro text",
      searchIntroShortcut: "Press {keys}",
      searchLoading: "Loading...",
      searchErrorTitle: "Error title",
      searchRetry: "Retry",
      searchEmptyTitle: "No results",
      searchEmptyText: "Try again",
      searchResultCountOne: "{count} result",
      searchResultCount: "{count} results",
      searchResultsLabel: "Results",
      searchResultPage: "Page",
      searchHintSelect: "Select",
      searchHintOpen: "Open",
      searchHintClose: "Close hint",
      searchFailed: "Search failed",
    });

    expect(mapped).toEqual({
      search: {
        placeholder: "Search docs",
        label: "Search label",
        shortcutLabel: "{label} ({shortcut})",
        close: "Close",
        introTitle: "Intro title",
        introText: "Intro text",
        introShortcut: "Press {keys}",
        loading: "Loading...",
        errorTitle: "Error title",
        retry: "Retry",
        emptyTitle: "No results",
        emptyText: "Try again",
        resultCountOne: "{count} result",
        resultCount: "{count} results",
        resultsLabel: "Results",
        resultPage: "Page",
        hintSelect: "Select",
        hintOpen: "Open",
        hintClose: "Close hint",
        failed: "Search failed",
      },
    });
  });

  it("maps loadingBar, reading, and all 22 settings theme messages", () => {
    const mapped = mapThemeMessagesToUiMessages({
      loadingLabel: "Loading page",
      tocOverline: "On this page",
      tocButton: "Contents",
      backToTop: "Back to top",
      pagerLabel: "Pagination",
      previousPage: "Previous",
      nextPage: "Next",
      settingsTitle: "Settings",
      settingsClose: "Close settings",
      settingsColor: "Color",
      settingsVariant: "Variant",
      settingsContrast: "Contrast",
      settingsMotion: "Motion",
      settingsDirection: "Text direction",
      settingsTextSize: "Text size",
      schemeLight: "Light",
      schemeAuto: "System",
      schemeDark: "Dark",
      schemeTime: "Time of day",
      schemeChanged: "Theme changed",
      schemeChangedFollowing: "Following {mode}",
      contrastStandard: "Default",
      contrastMedium: "Medium",
      contrastHigh: "High",
      motionStandard: "Standard",
      motionExpressive: "Expressive",
      directionAuto: "Follow language",
      directionLtr: "Left to right",
      directionRtl: "Right to left",
    });

    expect(mapped).toEqual({
      loadingBar: {
        label: "Loading page",
      },
      reading: {
        tocOverline: "On this page",
        tocButton: "Contents",
        backToTop: "Back to top",
        pagerLabel: "Pagination",
        previousPage: "Previous",
        nextPage: "Next",
      },
      settings: {
        title: "Settings",
        close: "Close settings",
        color: "Color",
        variant: "Variant",
        contrast: "Contrast",
        motion: "Motion",
        direction: "Text direction",
        textSize: "Text size",
        schemeLight: "Light",
        schemeAuto: "System",
        schemeDark: "Dark",
        schemeTime: "Time of day",
        schemeChanged: "Theme changed",
        schemeChangedFollowing: "Following {mode}",
        contrastStandard: "Default",
        contrastMedium: "Medium",
        contrastHigh: "High",
        motionStandard: "Standard",
        motionExpressive: "Expressive",
        directionAuto: "Follow language",
        directionLtr: "Left to right",
        directionRtl: "Right to left",
      },
    });
  });

  it("installAkariUi registers host plugin contributions and chains router.onBeforeRouteChange", async () => {
    const OverlayComp = defineComponent({ name: "TestOverlay", render: () => h("div") });
    const PanelComp = defineComponent({ name: "TestPanel", render: () => h("div") });
    const LayoutComp = defineComponent({ name: "TestLayout", render: () => h("div") });
    const BackdropComp = defineComponent({ name: "TestBackdrop", render: () => h("div") });
    const setupSpy = vi.fn();

    const plugin: AkariHostPlugin = {
      name: "test-host-plugin",
      overlays: [OverlayComp],
      settingsPanels: [PanelComp],
      layouts: { custom: LayoutComp },
      heroBackdrops: { customBackdrop: BackdropComp },
      setup: setupSpy,
    };

    const previousResults: string[] = [];
    let allowPrevious = true;
    const router = {
      onBeforeRouteChange: vi.fn(async (to: string) => {
        previousResults.push(to);
        return allowPrevious;
      }),
    } as unknown as Router;

    let guardResult: boolean | void = true;
    const guardCalls: string[] = [];
    let capturedOverlays: readonly unknown[] = [];
    let capturedPanels: readonly unknown[] = [];
    let capturedLayouts: Readonly<Record<string, unknown>> = {};
    let capturedBackdrop: unknown;

    const Consumer = defineComponent({
      setup() {
        const ui = useUiContext();
        ui.value.onBeforeNavigate((to) => {
          guardCalls.push(to);
          return guardResult;
        });
        capturedOverlays = useHostOverlays().value;
        capturedPanels = useHostSettingsPanels().value;
        capturedLayouts = useHostLayouts().value;
        capturedBackdrop = useHeroBackdrops().get("customBackdrop");
        return () => h("div");
      },
    });

    const Probe = defineComponent({
      setup() {
        const config = computed(() =>
          resolveAkariConfig({}, { title: "Docs", lang: "en-US" }),
        );
        provideAkariUiBridge(config);
        return () => h(Consumer);
      },
    });

    const app = createSSRApp(Probe);
    const uiPlugin = installAkariUi(app, router, { plugins: [plugin] });
    await renderToString(app);

    expect(setupSpy).toHaveBeenCalledTimes(1);
    expect(uiPlugin.overlays).toContain(OverlayComp);
    expect(uiPlugin.settingsPanels).toContain(PanelComp);
    expect(uiPlugin.layouts.custom).toBe(LayoutComp);
    expect(uiPlugin.heroBackdrops.get("customBackdrop")).toBe(BackdropComp);
    expect(capturedOverlays).toContain(OverlayComp);
    expect(capturedPanels).toContain(PanelComp);
    expect(capturedLayouts.custom).toBe(LayoutComp);
    expect(capturedBackdrop).toBe(BackdropComp);

    // Chained navigation hook runs previous hook and registered guard.
    await expect(router.onBeforeRouteChange!("/first")).resolves.toBe(true);
    expect(previousResults).toEqual(["/first"]);
    expect(guardCalls).toEqual(["/first"]);

    // Registered guard returning false blocks navigation.
    guardResult = false;
    await expect(router.onBeforeRouteChange!("/blocked-by-guard")).resolves.toBe(false);
    expect(previousResults).toEqual(["/first", "/blocked-by-guard"]);
    expect(guardCalls).toEqual(["/first", "/blocked-by-guard"]);

    // Previous hook returning false short-circuits registered guards.
    allowPrevious = false;
    guardResult = true;
    await expect(router.onBeforeRouteChange!("/blocked-by-prev")).resolves.toBe(false);
    expect(guardCalls).toEqual(["/first", "/blocked-by-guard"]);
  });

  it("createAkariTheme wires style, variants, plugins, and custom components in enhanceApp", async () => {
    const CustomWidget = defineComponent({ name: "CustomWidget", render: () => h("span") });
    const OverlayComp = defineComponent({ name: "ThemeOverlay", render: () => h("div") });
    const setupSpy = vi.fn();

    const theme = createAkariTheme({
      style: "editorial-blog",
      variants: { DocHint: { type: "icon" } },
      plugins: [{ name: "theme-plugin", overlays: [OverlayComp], setup: setupSpy }],
      components: { CustomWidget },
    });

    const { app, components, provided } = makeFakeApp();
    const router = {
      onBeforeRouteChange: undefined,
    } as unknown as Router;

    await theme.enhanceApp!({
      app: app as never,
      router,
      siteData: { value: { locales: {} } } as never,
    });

    expect(setupSpy).toHaveBeenCalledTimes(1);
    expect(components.get("CustomWidget")).toBe(CustomWidget);
    expect(components.get("DocHint")).toBeDefined();
    expect(components.get("AkariImagePreview")).toBeDefined();
    expect(components.get("SearchDock")).toBeDefined();
    expect(components.get("AkariSearchDock")).toBeDefined();
    expect(typeof router.onBeforeRouteChange).toBe("function");
    expect(provided.size).toBeGreaterThan(0);
  });

  it("DocToc respects frontmatter toc/outline flags and resolveTocDepth", async () => {
    const renderDocToc = async (frontmatter: Record<string, unknown>) => {
      mockFrontmatter.value = frontmatter;
      capturedTocProps.length = 0;
      const Probe = defineComponent({
        setup() {
          provideAkariConfig();
          return () => h(DocToc);
        },
      });
      await renderToString(createSSRApp(Probe));
      return capturedTocProps.at(-1);
    };

    try {
      expect(await renderDocToc({})).toEqual({ enabled: true, maxDepth: 3 });
      expect(await renderDocToc({ toc: false })).toEqual({ enabled: false, maxDepth: 3 });
      expect(await renderDocToc({ outline: false })).toEqual({ enabled: false, maxDepth: 3 });
      expect(await renderDocToc({ outline: "deep" })).toEqual({ enabled: true, maxDepth: 6 });
      expect(await renderDocToc({ outline: [2, 5] })).toEqual({ enabled: true, maxDepth: 5 });
    } finally {
      mockFrontmatter.value = {};
    }
  });

  it("DocFabs respects frontmatter toc/outline flags and resolveTocDepth", async () => {
    const renderDocFabs = async (frontmatter: Record<string, unknown>) => {
      mockFrontmatter.value = frontmatter;
      capturedFabsProps.length = 0;
      const Probe = defineComponent({
        setup() {
          const config = provideAkariConfig();
          provideAkariSettings(config);
          return () => h(DocFabs);
        },
      });
      await renderToString(createSSRApp(Probe));
      return capturedFabsProps.at(-1);
    };

    try {
      expect(await renderDocFabs({})).toEqual({ showToc: true, maxDepth: 3 });
      expect(await renderDocFabs({ toc: false })).toEqual({ showToc: false, maxDepth: 3 });
      expect(await renderDocFabs({ outline: false })).toEqual({ showToc: false, maxDepth: 3 });
      expect(await renderDocFabs({ outline: "deep" })).toEqual({ showToc: true, maxDepth: 6 });
      expect(await renderDocFabs({ outline: [2, 4] })).toEqual({ showToc: true, maxDepth: 4 });
    } finally {
      mockFrontmatter.value = {};
    }
  });
});
