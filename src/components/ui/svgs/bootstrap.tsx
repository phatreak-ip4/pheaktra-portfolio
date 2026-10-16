import type { SVGProps } from "react";

const Bootstrap = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill="#7952B3"
      d="M0 4.8C0 2.149 2.149 0 4.8 0h14.4C21.851 0 24 2.149 24 4.8v14.4c0 2.651-2.149 4.8-4.8 4.8H4.8C2.149 24 0 21.851 0 19.2V4.8z"
    />
    <path
      fill="#FFFFFF"
      d="M6.3 5.4h5.25c2.4 0 3.825 1.125 3.825 2.85 0 1.35-.825 2.25-1.95 2.625v.075c1.425.3 2.475 1.275 2.475 2.925C15.9 15.975 14.25 17.1 11.7 17.1H6.3V5.4zm3.075 4.5h2.025c.975 0 1.575-.45 1.575-1.2 0-.825-.6-1.2-1.575-1.2H9.375v2.4zm0 4.8h2.25c1.125 0 1.8-.45 1.8-1.35 0-.9-.675-1.35-1.8-1.35H9.375v2.7z"
    />
  </svg>
);

export { Bootstrap };
