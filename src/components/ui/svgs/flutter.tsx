import type { SVGProps } from "react";

const Flutter = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} preserveAspectRatio="xMidYMid" viewBox="0 0 256 256">
    <path fill="#47C5FB" d="M144.2 0L38.4 105.8l38.2 38.2L220.6 0z" />
    <path fill="#47C5FB" d="M144.2 121.2l-67.6 67.6 38.2 38.2 67.6-67.6z" />
    <path fill="#00569E" d="M114.8 227l38.2 29 67.6-67.6-38.2-38.2z" />
    <path fill="#00B5F8" d="M153 256l67.6-67.6-38.2-38.2-29.4 29.4z" />
  </svg>
);

export { Flutter };
