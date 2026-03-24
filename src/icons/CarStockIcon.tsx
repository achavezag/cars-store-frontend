import React from "react";

type CarsStockLogoProps = React.SVGProps<SVGSVGElement> & {
  size?: number;
};

export function CarsStockLogo({ size = 260, ...props }: CarsStockLogoProps) {
  return (
    <svg
      viewBox="0 0 420 140"
      width={size}
      height={(size * 140) / 420}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <filter id="shadowSoft" x="-20%" y="-20%" width="160%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodOpacity="0.18" />
        </filter>
      </defs>

      {/* placa izquierda */}
      {/* <rect
        x="10"
        y="42"
        width="200"
        height="52"
        rx="14"
        fill="white"
        filter="url(#shadowSoft)"
      /> */}

      {/* placa derecha */}
      {/* <rect
        x="140"
        y="52"
        width="210"
        height="52"
        rx="14"
        fill="white"
        filter="url(#shadowSoft)"
      /> */}

      {/* texto Car */}
      <text
        x="110"
        y="62"
        textAnchor="middle"
        fontSize="46"
        fontWeight="600"
        letterSpacing="5"
        fill="#2563eb"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Car
      </text>

      {/* texto Stock */}
      <text
        x="245"
        y="74"
        textAnchor="middle"
        fontSize="54"
        fontWeight="800"
        letterSpacing="2"
        fill="#111827"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Stock
      </text>
    </svg>
  );
}