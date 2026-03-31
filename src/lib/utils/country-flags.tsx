"use client";

import ReactCountryFlag from "react-country-flag";

type FlagProps = {
  code: string;
  size?: number;
}

export default function CountryFlag({ code, size = 1.2 }: FlagProps) {
  return (
    <ReactCountryFlag
      countryCode={code}
      svg
      style={{
        width: `${size}em`,
        height: `${size}em`,
      }}
    />
  );
}