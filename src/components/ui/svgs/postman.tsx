import type { SVGProps } from "react";

const Postman = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill="#FF6C37"
      d="M13.527 0C6.671 0 1.091 5.483 1.091 12.228c0 2.224.605 4.31 1.666 6.111L0 24l5.836-2.658c1.745.986 3.754 1.542 5.908 1.542 6.856 0 12.436-5.483 12.436-12.228S18.6 0 11.744 0h1.783z"
    />
    <path
      fill="#FFFFFF"
      d="M11.968 18.006l-4.482-4.407 1.488-1.463 2.994 2.944 6.78-6.666 1.488 1.463-8.268 8.129z"
    />
  </svg>
);

export { Postman };
