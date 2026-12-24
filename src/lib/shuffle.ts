/** Shuffles 0…count-1 so that no number stays at its own position. */
export function shuffledOrder(count: number): number[] {
  const order = Array.from({ length: count }, (_, index) => index);
  // Sattolo's algorithm: one full cycle, so nothing can stay in place.
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * i);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
