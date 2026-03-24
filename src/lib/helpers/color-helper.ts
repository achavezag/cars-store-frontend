import { colors } from "@/lib/utils/colors-dictionary";

export function normalizeColor(value: string) {
  return value?.toLowerCase().trim();
}

export function getColorByKey(key: string) {
  return colors.find(c => c.key === normalizeColor(key));
}

export function getColorName(key: string) {
  return getColorByKey(key)?.name ?? key;
}

export function getColorHex(key: string) {
  return getColorByKey(key)?.hex ?? "#ccc";
}

export function getColorIndex(key: string) {
  return colors.findIndex(c => c.key === normalizeColor(key));
}