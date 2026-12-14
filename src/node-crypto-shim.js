// @endo/ocapn imports randomBytes from node:crypto. In a page, the build
// points that import here.
export const randomBytes = (size) => crypto.getRandomValues(new Uint8Array(size));
