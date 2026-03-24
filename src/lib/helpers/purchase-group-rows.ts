import { PurchaseRow } from "../types/@types";

export function groupRows(rows: PurchaseRow[]) {
  const map = new Map<string, PurchaseRow>();

  for (const r of rows) {
    const key = `${r.modelId}-${r.year}-${r.colorIndex}-${r.mileage}`;

    if (map.has(key)) {
      map.get(key)!.quantity += r.quantity;
    } else {
      map.set(key, { ...r });
    }
  }

  return Array.from(map.values());
}