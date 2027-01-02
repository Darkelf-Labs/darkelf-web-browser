import assert from "node:assert/strict";
import test from "node:test";
import { buildCocoaRelease } from "./sync-releases.mjs";

const repo = "Darkelf-Labs/Darkelf-Cocoa-Browser";
const root = `https://github.com/${repo}`;
function fixture(arch) {
  const name = `Darkelf-Cocoa-8.0.5-macOS-${arch}.dmg`;
  return {
    tag_name: "v8.0.5", body: "Release notes", published_at: "2027-01-01T00:00:00Z",
    html_url: `${root}/releases/tag/v8.0.5`,
    zipball_url: `https://api.github.com/repos/${repo}/zipball/v8.0.5`,
    assets: [{ name, state: "uploaded", size: 42,
      browser_download_url: `${root}/releases/download/v8.0.5/${name}` }],
  };
}
for (const arch of ["arm64", "universal"]) {
  test(`selects ${arch} with matching URL`, () => {
    const release = fixture(arch);
    const [asset] = buildCocoaRelease([release]).artifacts;
    assert.equal(asset.arch, arch);
    assert.equal(asset.url, release.assets[0].browser_download_url);
  });
}
test("rejects partial, empty, unknown and mismatched downloads", () => {
  for (const bad of [{ size: 0 }, { state: "starter" }, { name: "other.dmg" },
    { browser_download_url: `${root}/releases/download/v8.0.4/wrong.dmg` }]) {
    const release = fixture("arm64");
    Object.assign(release.assets[0], bad);
    assert.throws(() => buildCocoaRelease([release]));
  }
});
test("prefers a completed universal image when both are available", () => {
  const release = fixture("arm64");
  release.assets.push(fixture("universal").assets[0]);
  assert.equal(buildCocoaRelease([release]).artifacts[0].arch, "universal");
});
