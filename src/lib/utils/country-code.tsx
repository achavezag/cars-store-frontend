const countryMap: Record<string, string> = {
  china: "CN",
  italy: "IT",
  japan: "JP",
  germany: "DE",
  usa: "US",
  france: "FR",
}

export function GetCountryCode(countryName: string): string {
  return countryMap[countryName.toLowerCase()] ?? "";
}