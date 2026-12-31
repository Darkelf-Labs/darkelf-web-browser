// ---------------------------------------------------------------------------
// Download resolver config — SAFE DOMAIN ALLOWLIST
// ---------------------------------------------------------------------------
// Only artifact URLs originating from these hostnames will be followed.
// NEVER add untrusted domains here.
// ---------------------------------------------------------------------------

export const ALLOWED_DOWNLOAD_HOSTNAMES: ReadonlySet<string> = new Set([
  "github.com",
  "objects.githubusercontent.com",
]);

// Current Darkelf Labs product repositories
export const REPO_CONFIG = {
  cocoa: {
    org: "Darkelf-Labs",
    repo: "Darkelf-Cocoa-Browser",
    url: "https://github.com/Darkelf-Labs/Darkelf-Cocoa-Browser",
    releasesUrl: "https://github.com/Darkelf-Labs/Darkelf-Cocoa-Browser/releases",
  },
  shadow: {
    org: "Darkelf-Labs",
    repo: "Darkelf-Shadow-CE",
    url: "https://github.com/Darkelf-Labs/Darkelf-Shadow-CE",
    releasesUrl: "https://github.com/Darkelf-Labs/Darkelf-Shadow-CE/releases",
  },
} as const;

export const PRODUCT_META = {
  cocoa: {
    displayName: "Darkelf Cocoa",
    tagline: "Native macOS Privacy Browser",
    shortDescription:
      "Native macOS browser built with SwiftUI, AppKit and WebKit. Designed for ephemeral browsing, privacy by default, first-party isolation, tracker blocking, and hardened WebKit security.",
    color: "var(--accent)",
    colorRgb: "54,255,154",
  },

  shadow: {
    displayName: "Darkelf Shadow",
    tagline: "Cross-Platform Privacy Browser",
    shortDescription:
      "Privacy-first browser built with PySide6 and QtWebEngine. Features ephemeral browsing, tracker and advertisement blocking, hardened network protections, MiniAI Sentinel, and cross-platform support for Windows, Linux, and macOS.",
    color: "var(--accent-2)",
    colorRgb: "0,234,255",
  },
} as const;

