/**
 * Token counting, in one place — now literally one place.
 *
 * The definition moved to `shared/src/text/tokens.ts` so the repo reader can use the same
 * counter as the boot builder and the compressor. This module re-exports it through the
 * shared package, which is how every other extension file already imports shared code —
 * a relative `../../../shared/src/...` path does not survive compilation (dist/ is two
 * levels shallower than src/).
 */
export { countTokens } from '@ai-bridge/shared';
