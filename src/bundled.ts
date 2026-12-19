/** Generated from data/manifest.json; importing performs no file I/O. */
export const bundledRevision = "cbedc5162f6f6731ce94ce9b11af3205f5ccbe0d";
export const bundledMetadata = {
  id: "bundled-ip2region",
  dataVersion: `upstream:${bundledRevision}`,
  attribution: "lionsoul2014/ip2region contributors; upstream XDB snapshots (Apache-2.0 OR MIT)",
  url: `https://github.com/lionsoul2014/ip2region/tree/${bundledRevision}/data`,
} as const;

export const bundledFiles = [
  {
    family: 4,
    url: new URL("../../data/ip2region_v4.xdb", import.meta.url),
    sha256: "b2a4513fb7f0a2fb4c7e17f47cb6628f5c7bf9a701678ebd49d09636ec861996",
  },
  {
    family: 6,
    url: new URL("../../data/ip2region_v6.xdb", import.meta.url),
    sha256: "ff19d609aed160428dc1070af2a9bcd1ddefbb2e74704086f6da701e4ef586f4",
  },
] as const;
