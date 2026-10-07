import type { SVGProps } from "react";

const GoogleAnalytics = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    preserveAspectRatio="xMidYMid"
    viewBox="0 0 256 256"
  >
    <path
      fill="#F9AB00"
      d="M85.3 213.3c17.7 0 32-14.3 32-32V74.7c0-17.7-14.3-32-32-32s-32 14.3-32 32v106.7c0 17.6 14.3 31.9 32 31.9z"
    />
    <path
      fill="#E37400"
      d="M32 213.3C49.7 213.3 64 199 64 181.3V160H0v21.3C0 199 14.3 213.3 32 213.3z"
    />
    <circle fill="#E37400" cx="32" cy="181.3" r="32" />
    <path
      fill="#F9AB00"
      d="M170.7 213.3c17.7 0 32-14.3 32-32V32c0-17.7-14.3-32-32-32s-32 14.3-32 32v149.3c0 17.7 14.3 32 32 32z"
    />
  </svg>
);

export { GoogleAnalytics };