/** Generated from data/manifest.json; importing performs no file I/O. */
export const bundledRevision = "f1781b7f9b7a17c96246433d83804404f0a22120";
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
    sha256: "a29fb3e8b204dfdf45b9bc082e12845b5eaac18cd467849d2888baa9fde383c8",
  },
  {
    family: 6,
    url: new URL("../../data/ip2region_v6.xdb", import.meta.url),
    sha256: "1f0be1ffbbc3e4eeef10f354e01355f22f57ec649a496a17fd602539f3d384c1",
  },
] as const;
