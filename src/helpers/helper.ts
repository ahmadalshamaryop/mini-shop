export function discountPrice(
  originalPrice: number,
  percentage: number,
): number {
  return (originalPrice * percentage) / 100;
}
