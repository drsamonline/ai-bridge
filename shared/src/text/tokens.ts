/**
 * Token counting — the ONE definition, shared by the reader, the boot builder and the
 * compressor.
 *
 * Deliberately conservative: the larger of chars/4 and words×1.35. A real tokenizer
 * usually returns less, so a budget enforced with this number is safe.
 *
 * WHY IT MOVED HERE. It lived in `extension/src/text/tokens.ts`, while the repo reader —
 * the single biggest token consumer in the product — carried its own `estimateTokens`
 * of `chars/4`. So the bundle budget was enforced with a different, less conservative
 * number than the one the UI and the compression benchmark used, and the published
 * "repo bundle 588 → 370" figure described a counter the reader did not apply.
 *
 * The divergence is small on prose (0–1%) and large exactly where repo bundles are
 * densest: short-word text. `one two three … a b c d e` is 15 by chars/4 and 21 by this
 * counter — 40% higher — and a bundle of JSON keys or YAML is made of nothing else.
 */
export function countTokens(text: string): number {
  if (!text) return 0;
  const chars = Math.ceil(text.length / 4);
  const words = text.trim().split(/\s+/).length;
  return Math.max(chars, Math.ceil(words * 1.35));
}
