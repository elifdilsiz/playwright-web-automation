export function parsePrice(value: string): number {
  const match = value.trim().match(/^Rs\.\s*(\d+(?:\.\d{1,2})?)$/);
  if (!match) throw new Error(`Unexpected price format: ${value}`);
  return Number(match[1]);
}
