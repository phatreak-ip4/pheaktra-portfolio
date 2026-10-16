import type { SVGProps } from "react";

const Css3 = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill="#1572B6"
      d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0z"
    />
    <path fill="#33A9DC" d="M12 2.182v19.623l6.873-1.958 1.547-17.665H12z" />
    <path
      fill="#ECECEC"
      d="M12 9.582H7.76l-.288-3.273H12V3.109H4.251l.863 9.749H12V9.582zm0 7.218l-.014.004-3.528-.953-.226-2.541H5.011l.443 4.979 6.545 1.817.001-.001v-3.305z"
    />
    <path
      fill="#FFFFFF"
      d="M12 9.582h7.248l-.288-3.273H12V3.109h11.233l-.863 9.749H12V9.582zm0 7.218v3.306l6.542-1.817.058-.656.468-5.263H15.82l-.226 2.541-3.594.972z"
    />
  </svg>
);

export { Css3 };
