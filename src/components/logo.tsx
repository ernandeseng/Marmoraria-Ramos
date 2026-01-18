import * as React from "react";

const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 220 28" xmlns="http://www.w3.org/2000/svg" {...props}>
    <text
      x="0"
      y="22"
      fontFamily="var(--font-raleway), sans-serif"
      fontSize="24"
      fontWeight="600"
      fill="currentColor"
      letterSpacing="-0.5"
    >
      Marmoraria
      <tspan
        fontWeight="300"
        fontSize="24"
        fontStyle="normal"
        letterSpacing="0"
      >
        {' '}
        Ramos
      </tspan>
    </text>
  </svg>
);

export default Logo;
