import type { SVGProps } from "react";

const Html5 = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill="#E34F26"
      d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0z"
    />
    <path fill="#EF652A" d="M12 2.182v19.623l6.873-1.958 1.547-17.665H12z" />
    <path
      fill="#ECECEC"
      d="M12 9.612H7.76l-.288-3.273H12V3.136H4.251l.863 9.749H12V9.612zm0 7.218l-.014.004-3.528-.953-.226-2.541H5.011l.443 4.979 6.545 1.817.001-.001v-3.305z"
    />
    <path
      fill="#FFFFFF"
      d="M12 9.612h4.24l-.4 4.508-3.84 1.037v3.306l6.542-1.817.058-.656.748-8.381.164-1.838H12v3.241z"
    />
  </svg>
);

export { Html5 };
