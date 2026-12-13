/** The supplied wordmark, untouched (the transparent artwork, so it sits cleanly on the glass bar). */
export function Wordmark({ width = 87, height = 28 }: { width?: number; height?: number }) {
  return <img src="/brand/wordmark-footer.webp" alt="بانيفو" width={width} height={height} />;
}
