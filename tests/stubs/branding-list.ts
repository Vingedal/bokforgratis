/**
 * Test stub for the generated branding list
 * (src/lib/extensions/_generated/branding-list.ts).
 *
 * The real module imports every enabled extension that declares
 * "branding": true, so a fork's registerBrandingService() call runs at load.
 * The suite is written against the default brand: tests compare against
 * "Accounted", scan the English UI for Swedish letters, and mock
 * lib/branding/service with getBranding alone. With a fork's branding
 * extension enabled, all of those fail for reasons that have nothing to do
 * with the code under test.
 *
 * Aliasing the list to this empty module in vitest.config.ts runs the suite
 * against the defaults whatever extensions.config.json enables, the same
 * independence the extension tests keep (lib/extensions/__tests__). Branding
 * itself is tested through registerBrandingService in
 * lib/branding/__tests__/service.test.ts. Upstream enables no branding
 * extension, so there the real list is already empty.
 */
export {}
