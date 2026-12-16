// Solar "Linear" icons used on the industry pages, exported from the Figma file (24×24 grid,
// 1.5 stroke). They draw in currentColor and scale with their size, like the Figma instances.
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function Hospital(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(2 22)" d="M20 0L0 0" {...S} />
      <path transform="translate(7 2)" d="M4 0L6 0M10 4L10 20M0 20L0 4M6 0C7.886 0 8.828 0 9.414 0.586M10 4C10 2.114 10 1.172 9.414 0.586M4 0C2.114 0 1.172 0 0.586 0.586M0 4C0 2.114 0 1.172 0.586 0.586" {...S} />
      <path transform="translate(17.5 5)" d="M3.5 3.5L3.5 17M0 0C1.404 0 2.107 0 2.611 0.337M3.5 3.5C3.5 2.096 3.5 1.393 3.163 0.889M2.611 0.337C2.83 0.483 3.017 0.67 3.163 0.889" {...S} />
      <path transform="translate(3 5)" d="M0 3.5L0 17M3.5 0C2.096 0 1.393 0 0.889 0.337M0 3.5C0 2.096 0 1.393 0.337 0.889M0.889 0.337C0.67 0.483 0.483 0.67 0.337 0.889" {...S} />
      <path transform="translate(12 19)" d="M0 3L0 0" {...S} />
      <path transform="translate(10 12)" d="M0 0L4 0" {...S} />
      <path transform="translate(5.5 11)" d="M0 0L1.5 0" {...S} />
      <path transform="translate(5.5 14)" d="M0 0L1.5 0" {...S} />
      <path transform="translate(17 11)" d="M0 0L1.5 0" {...S} />
      <path transform="translate(17 14)" d="M0 0L1.5 0" {...S} />
      <path transform="translate(5.5 8)" d="M0 0L1.5 0" {...S} />
      <path transform="translate(17 8)" d="M0 0L1.5 0" {...S} />
      <path transform="translate(10 15)" d="M0 0L4 0" {...S} />
      <path transform="translate(12 5)" d="M0 4L0 0" {...S} />
      <path transform="matrix(0 -1 1 0 10 7)" d="M0 4L0 0" {...S} />
    </svg>
  );
}

export function Stethoscope(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(9 14.2353)" d="M0 0L0 2.765M5 7.765L5.882 7.765M0 2.765C0 5.526 2.239 7.765 5 7.765M5.882 7.765C7.769 7.765 9.359 6.496 9.847 4.765" {...S} />
      <path transform="translate(2 3)" d="M3.429 0L3.337 0M0 3.337L0 4.235M13.714 4.521L13.714 3.337M10.377 0L10.286 0M13.714 3.337C13.714 3.024 13.714 2.868 13.703 2.736M10.377 0C10.69 0 10.847 0 10.979 0.012M13.703 2.736C13.575 1.288 12.427 0.14 10.979 0.012M13.714 4.521C13.714 8.229 10.708 11.235 7 11.235M0 4.235C0 8.101 3.134 11.235 7 11.235M3.337 0C3.024 0 2.868 0 2.736 0.012M0 3.337C0 3.024 0 2.868 0.012 2.736M2.736 0.012C1.288 0.14 0.14 1.288 0.012 2.736" {...S} />
      <ellipse transform="translate(16 13)" cx="3" cy="3" rx="3" ry="3" {...S} />
      <path transform="translate(12 2)" d="M0 0L0 2" {...S} />
      <path transform="translate(6 2)" d="M0 0L0 2" {...S} />
    </svg>
  );
}

export function DocumentMedicine(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(3 2)" d="M8 0L10 0M18 8L18 12M10 20L8 20M0 12L0 8M8 20C4.229 20 2.343 20 1.172 18.828M0 12C0 15.771 0 17.657 1.172 18.828M18 12C18 15.771 18 17.657 16.828 18.828M10 20C13.771 20 15.657 20 16.828 18.828M10 0C13.771 0 15.657 0 16.828 1.172M18 8C18 4.229 18 2.343 16.828 1.172M8 0C4.229 0 2.343 0 1.172 1.172M0 8C0 4.229 0 2.343 1.172 1.172" {...S} />
      <path transform="translate(10 6)" d="M2 0L2 2L2 4M0 2L2 2L4 2" {...S} />
      <path transform="translate(8 14)" d="M0 0L8 0" {...S} />
      <path transform="translate(9 18)" d="M0 0L6 0" {...S} />
    </svg>
  );
}

export function CalendarMark(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(2 4)" d="M8 0L12 0M20 8L20 10M12 18L8 18M0 10L0 8M8 18C4.229 18 2.343 18 1.172 16.828M0 10C0 13.771 0 15.657 1.172 16.828M20 10C20 13.771 20 15.657 18.828 16.828M12 18C15.771 18 17.657 18 18.828 16.828M12 0C15.771 0 17.657 0 18.828 1.172M20 8C20 4.229 20 2.343 18.828 1.172M8 0C4.229 0 2.343 0 1.172 1.172M0 8C0 4.229 0 2.343 1.172 1.172" {...S} />
      <path transform="translate(7 2.5)" d="M0 1.5L0 0" {...S} />
      <path transform="translate(17 2.5)" d="M0 1.5L0 0" {...S} />
      <ellipse transform="translate(15 15)" cx="1.5" cy="1.5" rx="1.5" ry="1.5" {...S} />
      <path transform="translate(2.5 9)" d="M0 0L19 0" {...S} />
    </svg>
  );
}

export function BillList(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(3 2)" d="M4.245 0L13.755 0M18 4.37L18 18.374M0 18.374L0 4.37M3.375 19.56L2.892 19.118M15.108 19.118L14.625 19.56M16.392 19.118C16.026 18.783 15.474 18.783 15.108 19.118M12.375 19.56C11.733 18.973 10.767 18.973 10.125 19.56M7.875 19.56C7.233 18.973 6.267 18.973 5.625 19.56M2.892 19.118C2.526 18.783 1.974 18.783 1.608 19.118M3.375 19.56C4.017 20.147 4.983 20.147 5.625 19.56M12.375 19.56C13.017 20.147 13.983 20.147 14.625 19.56M7.875 19.56C8.517 20.147 9.483 20.147 10.125 19.56M0 18.374C0 19.232 0.985 19.688 1.608 19.118M18 18.374C18 19.232 17.015 19.688 16.392 19.118M13.755 0C14.914 0 15.493 0 15.961 0.163M18 4.37C18 3.177 18 2.581 17.842 2.099M15.961 0.163C16.847 0.471 17.543 1.187 17.842 2.099M4.245 0C3.086 0 2.507 0 2.039 0.163M0 4.37C0 3.177 0 2.581 0.158 2.099M2.039 0.163C1.153 0.471 0.457 1.187 0.158 2.099" {...S} />
      <path transform="translate(10.5 11)" d="M0 0L6.5 0" {...S} />
      <path transform="translate(7 11)" d="M0 0L0.5 0" {...S} />
      <path transform="translate(7 7.5)" d="M0 0L0.5 0" {...S} />
      <path transform="translate(7 14.5)" d="M0 0L0.5 0" {...S} />
      <path transform="translate(10.5 7.5)" d="M0 0L6.5 0" {...S} />
      <path transform="translate(10.5 14.5)" d="M0 0L6.5 0" {...S} />
    </svg>
  );
}

export function ShieldPlus(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(3 2)" d="M18 8.417C18 8.9 18 9.423 18 9.991C18 15.629 13.761 18.365 11.101 19.527M6.899 19.527C4.239 18.365 0 15.629 0 9.991C0 9.423 0 8.9 0 8.417M5.265 1.001L5.838 0.805M12.162 0.805L12.735 1.001M11.101 19.527C10.38 19.842 10.019 20 9 20M6.899 19.527C7.62 19.842 7.981 20 9 20M18 8.417C18 5.219 18 3.62 17.622 3.082M12.735 1.001C15.742 2.03 17.245 2.545 17.622 3.082M5.838 0.805C7.405 0.268 8.189 0 9 0M12.162 0.805C10.595 0.268 9.811 0 9 0M0 8.417C0 5.219 0 3.62 0.378 3.082M5.265 1.001C2.258 2.03 0.755 2.545 0.378 3.082" {...S} />
      <path transform="translate(9 9)" d="M6 3L3 3L0 3M3 0L3 3L3 6" {...S} />
    </svg>
  );
}

export function HeartPulse(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(6 9.445)" d="M6.861 4.03L5.174 0.963M12 2.555L11.199 2.555M8.626 4.012L8.595 4.063M3.479 0.871L3.196 1.275M0.738 2.555L0 2.555M3.196 1.275C2.757 1.902 2.537 2.216 2.212 2.386M0.738 2.555C1.503 2.555 1.886 2.555 2.212 2.386M11.199 2.555C10.369 2.555 9.954 2.555 9.61 2.75M8.626 4.012C9.053 3.3 9.266 2.944 9.61 2.75M5.174 0.963C4.827 0.331 4.653 0.016 4.376 0.001M3.479 0.871C3.892 0.281 4.099 -0.014 4.376 0.001M6.861 4.03C7.234 4.708 7.42 5.046 7.709 5.052M8.595 4.063C8.198 4.726 7.999 5.057 7.709 5.052" {...S} />
      <path transform="translate(2 3)" d="M6.962 16.371C4.019 13.971 0 10.008 0 6.26C0 0.349 5.5 -2.337 10 2.499M13.038 16.371C15.981 13.971 20 10.008 20 6.26C20 0.349 14.5 -2.337 10 2.499M6.962 16.371C8.294 17.457 8.96 18 10 18M13.038 16.371C11.706 17.457 11.04 18 10 18" {...S} />
    </svg>
  );
}

export function Chart(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(2 22)" d="M20 0L0 0" {...S} />
      <path transform="translate(15 13)" d="M1.5 0L4.5 0M6 1.5L6 9M0 9L0 1.5M4.5 0C5.328 0 6 0.672 6 1.5M1.5 0C0.672 0 0 0.672 0 1.5" {...S} />
      <path transform="translate(9 2)" d="M6 3L6 20M0 20L0 3M3 0C4.414 0 5.121 0 5.561 0.439M6 3C6 1.586 6 0.879 5.561 0.439M3 0C1.586 0 0.879 0 0.439 0.439M0 3C0 1.586 0 0.879 0.439 0.439" {...S} />
      <path transform="translate(3 8)" d="M1.5 0L4.5 0M6 1.5L6 14M0 14L0 1.5M4.5 0C5.328 0 6 0.672 6 1.5M1.5 0C0.672 0 0 0.672 0 1.5" {...S} />
    </svg>
  );
}

export function UsersGroup(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <ellipse transform="translate(5 2)" cx="4" cy="4" rx="4" ry="4" {...S} />
      <path transform="translate(15 3)" d="M3 3C3 4.657 1.657 6 0 6M0 0C1.657 0 3 1.343 3 3" {...S} />
      <ellipse transform="translate(2 13)" cx="7" cy="4" rx="7" ry="4" {...S} />
      <path transform="translate(18 14)" d="M0 0C1.754 0.385 3 1.359 3 2.5C3 3.529 1.986 4.423 0.5 4.87" {...S} />
    </svg>
  );
}
