import * as React from "react";

const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 185 28" xmlns="http://www.w3.org/2000/svg" {...props}>
    <text
      x="0"
      y="22"
      fontSize="20"
      fontWeight="500"
      fill="currentColor"
      letterSpacing="-0.5"
    >
      Marmoraria Ramos
    </text>
  </svg>
);

export default Logo;
