export function toNumber(
  value: unknown,
): number | null {
  if (value === undefined || value === null) {
    return null;
  }

  const num = Number(value);

  return Number.isNaN(num)
    ? null
    : num;
}