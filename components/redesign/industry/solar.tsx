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

export function Code(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(17 7.8296)" d="M0 0L1.696 1.527M1.696 7.473L0 9M1.696 1.527C3.239 2.915 4.01 3.609 4.01 4.5M1.696 7.473C3.239 6.085 4.01 5.391 4.01 4.5" {...S} />
      <path transform="matrix(0.9659 0.2588 -0.2588 0.9659 13.9868 5)" d="M0 0L0 7.676L0 15.353" {...S} />
      <path transform="translate(2.9897 7.8296)" d="M4.01 0L2.314 1.527M2.314 7.473L4.01 9M2.314 1.527C0.771 2.915 0 3.609 0 4.5M2.314 7.473C0.771 6.085 0 5.391 0 4.5" {...S} />
    </svg>
  );
}

export function Programming(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(2 2)" d="M10 20C5.286 20 2.929 20 1.464 18.536M0 10C0 14.714 0 17.071 1.464 18.536M20 10C20 14.714 20 17.071 18.536 18.536M10 20C14.714 20 17.071 20 18.536 18.536M10 0C14.714 0 17.071 0 18.536 1.464M20 10C20 5.286 20 2.929 18.536 1.464M10 0C5.286 0 2.929 0 1.464 1.464M0 10C0 5.286 0 2.929 1.464 1.464" {...S} />
      <path transform="matrix(0 1 -1 0 17 15)" d="M0 0L0 2.5L0 5" {...S} />
      <path transform="translate(7 10)" d="M0 0L0.234 0.195M0.234 4.805L0 5M0.234 0.195C1.516 1.263 2.157 1.797 2.157 2.5M0.234 4.805C1.516 3.737 2.157 3.203 2.157 2.5" {...S} />
    </svg>
  );
}

export function Cpu(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(7 7)" d="M3 0L7 0M10 3L10 7M7 10L3 10M0 7L0 3M3 10C1.586 10 0.879 10 0.439 9.561M0 7C0 8.414 0 9.121 0.439 9.561M10 7C10 8.414 10 9.121 9.561 9.561M7 10C8.414 10 9.121 10 9.561 9.561M7 0C8.414 0 9.121 0 9.561 0.439M10 3C10 1.586 10 0.879 9.561 0.439M3 0C1.586 0 0.879 0 0.439 0.439M0 3C0 1.586 0 0.879 0.439 0.439" {...S} />
      <path transform="translate(4 4)" d="M8 16C4.229 16 2.343 16 1.172 14.828M0 8C0 11.771 0 13.657 1.172 14.828M16 8C16 11.771 16 13.657 14.828 14.828M8 16C11.771 16 13.657 16 14.828 14.828M8 0C11.771 0 13.657 0 14.828 1.172M16 8C16 4.229 16 2.343 14.828 1.172M8 0C4.229 0 2.343 0 1.172 1.172M0 8C0 4.229 0 2.343 1.172 1.172" {...S} />
      <path transform="matrix(-1 0 0 -1 4 12)" d="M0 0L2 0" {...S} />
      <path transform="matrix(-1 0 0 -1 22 12)" d="M0 0L2 0" {...S} />
      <path transform="matrix(-1 0 0 -1 4 9)" d="M0 0L2 0" {...S} />
      <path transform="matrix(-1 0 0 -1 22 9)" d="M0 0L2 0" {...S} />
      <path transform="matrix(-1 0 0 -1 4 15)" d="M0 0L2 0" {...S} />
      <path transform="matrix(-1 0 0 -1 22 15)" d="M0 0L2 0" {...S} />
      <path transform="matrix(0 1 -1 0 12 20)" d="M0 0L2 0" {...S} />
      <path transform="matrix(0 1 -1 0 12 2)" d="M0 0L2 0" {...S} />
      <path transform="matrix(0 1 -1 0 9 20)" d="M0 0L2 0" {...S} />
      <path transform="matrix(0 1 -1 0 9 2)" d="M0 0L2 0" {...S} />
      <path transform="matrix(0 1 -1 0 15 20)" d="M0 0L2 0" {...S} />
      <path transform="matrix(0 1 -1 0 15 2)" d="M0 0L2 0" {...S} />
    </svg>
  );
}

export function Server(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(2 13)" d="M4 0L16 0M16 8L4 8C2.114 8 1.172 8 0.586 7.414M0 4C0 5.886 0 6.828 0.586 7.414M20 4C20 5.886 20 6.828 19.414 7.414M16 8C17.886 8 18.828 8 19.414 7.414M16 0C17.886 0 18.828 0 19.414 0.586M20 4C20 2.114 20 1.172 19.414 0.586M4 0C2.114 0 1.172 0 0.586 0.586M0 4C0 2.114 0 1.172 0.586 0.586" {...S} />
      <path transform="translate(2 2)" d="M4 0L16 0M16 8L4 8C2.114 8 1.172 8 0.586 7.414M0 4C0 5.886 0 6.828 0.586 7.414M20 4C20 5.886 20 6.828 19.414 7.414M16 8C17.886 8 18.828 8 19.414 7.414M16 0C17.886 0 18.828 0 19.414 0.586M20 4C20 2.114 20 1.172 19.414 0.586M4 0C2.114 0 1.172 0 0.586 0.586M0 4C0 2.114 0 1.172 0.586 0.586" {...S} />
      <path transform="translate(11 6)" d="M0 0L7 0" {...S} />
      <path transform="translate(6 6)" d="M0 0L2 0" {...S} />
      <path transform="translate(11 17)" d="M0 0L7 0" {...S} />
      <path transform="translate(6 17)" d="M0 0L2 0" {...S} />
    </svg>
  );
}

export function Database(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(4 6)" d="M0 12L0 0" {...S} />
      <path transform="translate(20 6)" d="M0 0L0 12" {...S} />
      <path transform="translate(4 2)" d="M16 4C16 6.209 12.418 8 8 8C3.582 8 0 6.209 0 4C0 1.791 3.582 0 8 0C12.418 0 16 1.791 16 4Z" {...S} />
      <path transform="translate(4 12)" d="M16 0C16 2.209 12.418 4 8 4C3.582 4 0 2.209 0 0" {...S} />
      <path transform="translate(4 18)" d="M16 0C16 2.209 12.418 4 8 4C3.582 4 0 2.209 0 0" {...S} />
    </svg>
  );
}

export function Cloud(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(2 4)" d="M20 10.353C20 13.472 17.442 16 14.286 16M4.762 5.647C4.762 2.528 7.32 0 10.476 0M4.286 16C1.919 16 0 14.104 0 11.765C0 9.426 1.919 7.529 4.286 7.529M12.381 5.027C12.977 4.819 13.618 4.706 14.286 4.706M4.286 7.529C4.57 7.529 4.847 7.557 5.116 7.609C4.887 6.998 4.762 6.337 4.762 5.647M5.116 7.609C5.681 7.718 6.205 7.937 6.667 8.243M10.476 0C13.416 0 15.837 2.194 16.155 5.015M14.286 4.706C14.94 4.706 15.569 4.815 16.155 5.015C18.393 5.78 20 7.881 20 10.353M4.286 16L14.286 16" {...S} />
    </svg>
  );
}

export function Bug(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(5 8)" d="M14 3.938L14 7M0 7L0 3.938M3.938 0L10.063 0M7 14C3.134 14 0 10.866 0 7M14 7C14 10.866 10.866 14 7 14M14 3.938C14 1.763 12.237 0 10.063 0M0 3.938C0 1.763 1.763 0 3.938 0" {...S} />
      <path transform="translate(7.5 3)" d="M9 5.5L9 4.5M0 4.5L0 5.5M4.5 0C2.015 0 0 2.015 0 4.5M9 4.5C9 2.015 6.985 0 4.5 0" {...S} />
      <path transform="translate(19 14)" d="M0 0L3 0" {...S} />
      <path transform="matrix(-1 0 0 1 5 14)" d="M0 0L3 0" {...S} />
      <path transform="translate(14.5 2)" d="M0 1.5L2.5 0" {...S} />
      <path transform="matrix(-1 0 0 1 9.5 2)" d="M0 1.5L2.5 0" {...S} />
      <path transform="translate(18.5 19.2002)" d="M0 0L2 0.8" {...S} />
      <path transform="matrix(1 0 0 -1 18.5 8.7998)" d="M0 0L2 0.8" {...S} />
      <path transform="matrix(-1 0 0 1 5.5 19.2002)" d="M0 0L2 0.8" {...S} />
      <path transform="matrix(-1 0 0 -1 5.5 8.7998)" d="M0 0L2 0.8" {...S} />
      <path transform="translate(12 15)" d="M0 6.5L0 0" {...S} />
    </svg>
  );
}

export function Wallet(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(6 8)" d="M0 0L4 0" {...S} />
      <path transform="translate(15 9)" d="M3.231 0L5.833 0M5.833 6L3.231 6M7 1.083L7 4.917M3.231 6C1.446 6 0 4.657 0 3M5.833 6C5.917 6 5.958 6 5.994 5.998M7 4.917C7 4.994 7 5.033 6.998 5.065M5.994 5.998C6.533 5.965 6.962 5.566 6.998 5.065M5.833 0C5.917 0 5.958 0 5.994 0.002M7 1.083C7 1.006 7 0.967 6.998 0.935M5.994 0.002C6.533 0.035 6.962 0.434 6.998 0.935M3.231 0C1.446 0 0 1.343 0 3" {...S} />
      <ellipse transform="translate(17 11)" cx="1" cy="1" rx="1" ry="1" fill="currentColor"  />
      <path transform="translate(2 4)" d="M8 0L11 0M11 16L8 16M11 16C14.771 16 16.657 16 17.828 14.828M11 0C14.771 0 16.657 0 17.828 1.172M0 8C0 4.229 0 2.343 1.172 1.172M8 0C4.229 0 2.343 0 1.172 1.172M0 8C0 11.771 0 13.657 1.172 14.828M8 16C4.229 16 2.343 16 1.172 14.828M18.965 5C18.887 3.128 18.637 1.98 17.828 1.172M18.965 11C18.887 12.872 18.637 14.02 17.828 14.828" {...S} />
    </svg>
  );
}

export function Calculator(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(3 2)" d="M9 20C4.757 20 2.636 20 1.318 18.536M0 10C0 14.714 0 17.071 1.318 18.536M18 10C18 14.714 18 17.071 16.682 18.536M9 20C13.243 20 15.364 20 16.682 18.536M9 0C13.243 0 15.364 0 16.682 1.464M18 10C18 5.286 18 2.929 16.682 1.464M9 0C4.757 0 2.636 0 1.318 1.464M0 10C0 5.286 0 2.929 1.318 1.464" {...S} />
      <path transform="translate(7 6)" d="M2 0L8 0M8 4L2 4C1.535 4 1.303 4 1.112 3.949M0 2C0 2.465 0 2.697 0.051 2.888M1.112 3.949C0.594 3.81 0.19 3.406 0.051 2.888M10 2C10 2.465 10 2.697 9.949 2.888M8 4C8.465 4 8.697 4 8.888 3.949M9.949 2.888C9.81 3.406 9.406 3.81 8.888 3.949M8 0C8.465 0 8.697 0 8.888 0.051M10 2C10 1.535 10 1.303 9.949 1.112M8.888 0.051C9.406 0.19 9.81 0.594 9.949 1.112M2 0C1.535 0 1.303 0 1.112 0.051M0 2C0 1.535 0 1.303 0.051 1.112M1.112 0.051C0.594 0.19 0.19 0.594 0.051 1.112" {...S} />
      <ellipse transform="translate(7 12)" cx="1" cy="1" rx="1" ry="1" fill="currentColor"  />
      <ellipse transform="translate(7 16)" cx="1" cy="1" rx="1" ry="1" fill="currentColor"  />
      <ellipse transform="translate(11 12)" cx="1" cy="1" rx="1" ry="1" fill="currentColor"  />
      <ellipse transform="translate(11 16)" cx="1" cy="1" rx="1" ry="1" fill="currentColor"  />
      <ellipse transform="translate(15 12)" cx="1" cy="1" rx="1" ry="1" fill="currentColor"  />
      <ellipse transform="translate(15 16)" cx="1" cy="1" rx="1" ry="1" fill="currentColor"  />
    </svg>
  );
}

export function Card(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(2 4)" d="M8 0L12 0M12 16L8 16C4.229 16 2.343 16 1.172 14.828M0 8C0 11.771 0 13.657 1.172 14.828M20 8C20 11.771 20 13.657 18.828 14.828M12 16C15.771 16 17.657 16 18.828 14.828M12 0C15.771 0 17.657 0 18.828 1.172M20 8C20 4.229 20 2.343 18.828 1.172M8 0C4.229 0 2.343 0 1.172 1.172M0 8C0 4.229 0 2.343 1.172 1.172" {...S} />
      <path transform="translate(6 16)" d="M4 0L0 0" {...S} />
      <path transform="translate(12.5 16)" d="M1.5 0L0 0" {...S} />
      <path transform="translate(2 10)" d="M0 0L20 0" {...S} />
    </svg>
  );
}

export function Dollar(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <ellipse transform="translate(2 2)" cx="10" cy="10" rx="10" ry="10" {...S} />
      <path transform="translate(12 6)" d="M0 0L0 12" {...S} />
      <path transform="translate(9 7)" d="M3 5C1.343 5 0 3.881 0 2.5C0 1.119 1.343 0 3 0C4.657 0 6 1.119 6 2.5M3 5C4.657 5 6 6.119 6 7.5C6 8.881 4.657 10 3 10C1.343 10 0 8.881 0 7.5" {...S} />
    </svg>
  );
}

export function PieChart(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(2 4)" d="M9.211 18C4.124 18 0 13.876 0 8.789M18 11.552C16.826 15.289 13.335 18 9.211 18M0 8.789C0 4.665 2.711 1.174 6.448 0" {...S} />
      <path transform="translate(11 2)" d="M3.053 0.087C6.856 1.148 9.852 4.144 10.913 7.947M0 2.761L0 9.455M1.545 11L8.239 11M0 9.455C0 10.308 0.692 11 1.545 11M3.053 0.087C1.409 -0.372 0 1.054 0 2.761M10.913 7.947C11.372 9.591 9.946 11 8.239 11" {...S} />
    </svg>
  );
}

export function GraphUp(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(2 2)" d="M10 20C5.286 20 2.929 20 1.464 18.536M0 10C0 14.714 0 17.071 1.464 18.536M20 10C20 14.714 20 17.071 18.536 18.536M10 20C14.714 20 17.071 20 18.536 18.536M10 0C14.714 0 17.071 0 18.536 1.464M20 10C20 5.286 20 2.929 18.536 1.464M10 0C5.286 0 2.929 0 1.464 1.464M0 10C0 5.286 0 2.929 1.464 1.464" {...S} />
      <path transform="translate(7 10)" d="M0 4L2.293 1.707M3.707 1.707L5.293 3.293M6.707 3.293L10 0L10 2.5M10 0L7.5 0M5.293 3.293C5.683 3.683 6.317 3.683 6.707 3.293M2.293 1.707C2.683 1.317 3.317 1.317 3.707 1.707" {...S} />
    </svg>
  );
}

export function Buildings(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(2 22)" d="M20 0L0 0" {...S} />
      <path transform="translate(11.0043 2)" d="M3.996 0L5.996 0M9.996 4L9.996 20M5.996 0C7.881 0 8.824 0 9.41 0.586M9.996 4C9.996 2.114 9.996 1.172 9.41 0.586M3.996 0C2.11 0 1.167 0 0.581 0.586M0 3C0.018 1.76 0.11 1.057 0.581 0.586" {...S} />
      <path transform="translate(3 5)" d="M4 0L8 0M12 4L12 17M0 17L0 4M8 0C9.886 0 10.828 0 11.414 0.586M12 4C12 2.114 12 1.172 11.414 0.586M4 0C2.114 0 1.172 0 0.586 0.586M0 4C0 2.114 0 1.172 0.586 0.586" {...S} />
      <path transform="translate(9 19)" d="M0 3L0 0" {...S} />
      <path transform="translate(6 8)" d="M0 0L6 0" {...S} />
      <path transform="translate(6 11)" d="M0 0L6 0" {...S} />
      <path transform="translate(6 14)" d="M0 0L6 0" {...S} />
    </svg>
  );
}

export function Home(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(2 2)" d="M12 20L8 20M3.884 3.108L5.884 1.867M14.116 1.867L16.116 3.108M0 11.725L0 10.204M20 10.204L20 11.725M5.884 1.867C7.889 0.622 8.892 0 10 0M14.116 1.867C12.111 0.622 11.108 0 10 0M8 20C4.229 20 2.343 20 1.172 18.788M0 11.725C0 15.626 0 17.576 1.172 18.788M12 20C15.771 20 17.657 20 18.828 18.788M20 11.725C20 15.626 20 17.576 18.828 18.788M16.116 3.108C18.013 4.286 18.962 4.874 19.481 5.823M20 10.204C20 7.915 20 6.771 19.481 5.823M3.884 3.108C1.987 4.286 1.038 4.874 0.519 5.823M0 10.204C0 7.915 0 6.771 0.519 5.823" {...S} />
      <path transform="translate(9 18)" d="M6 0L0 0" {...S} />
    </svg>
  );
}

export function Ruler(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(2 2)" d="M2.045 10.723L10.723 2.045M16.508 2.045L17.955 3.492M17.955 9.277L9.277 17.955M3.492 17.955L2.045 16.508M9.277 17.955C7.913 19.318 7.231 20 6.384 20M3.492 17.955C4.855 19.318 5.537 20 6.384 20M17.955 3.492C19.318 4.855 20 5.537 20 6.384M17.955 9.277C19.318 7.913 20 7.231 20 6.384M10.723 2.045C12.087 0.682 12.769 0 13.616 0M16.508 2.045C15.145 0.682 14.463 0 13.616 0M2.045 10.723C0.682 12.087 0 12.769 0 13.616M2.045 16.508C0.682 15.145 0 14.463 0 13.616" {...S} />
      <path transform="matrix(0.7071 -0.7071 0.7071 0.7071 8.4645 8.4645)" d="M0 0L0 2" {...S} />
      <path transform="matrix(0.7071 -0.7071 0.7071 0.7071 12.7071 4.2218)" d="M0 0L0 2" {...S} />
      <path transform="matrix(0.7071 -0.7071 0.7071 0.7071 4.2218 12.7071)" d="M0 0L0 2" {...S} />
      <path transform="matrix(0.7071 -0.7071 0.7071 0.7071 6.3431 10.5858)" d="M0 0L0 3" {...S} />
      <path transform="matrix(0.7071 -0.7071 0.7071 0.7071 10.5858 6.3431)" d="M0 0L0 3" {...S} />
    </svg>
  );
}

export function Calendar(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(2 4)" d="M8 0L12 0M20 8L20 10M12 18L8 18M0 10L0 8M8 18C4.229 18 2.343 18 1.172 16.828M0 10C0 13.771 0 15.657 1.172 16.828M20 10C20 13.771 20 15.657 18.828 16.828M12 18C15.771 18 17.657 18 18.828 16.828M12 0C15.771 0 17.657 0 18.828 1.172M20 8C20 4.229 20 2.343 18.828 1.172M8 0C4.229 0 2.343 0 1.172 1.172M0 8C0 4.229 0 2.343 1.172 1.172" {...S} />
      <path transform="translate(7 2.5)" d="M0 1.5L0 0" {...S} />
      <path transform="translate(17 2.5)" d="M0 1.5L0 0" {...S} />
      <path transform="translate(2.5 9)" d="M0 0L19 0" {...S} />
      <path transform="translate(16 12)" d="M2 5C2 5.552 1.552 6 1 6C0.448 6 0 5.552 0 5C0 4.448 0.448 4 1 4C1.552 4 2 4.448 2 5ZM2 1C2 1.552 1.552 2 1 2C0.448 2 0 1.552 0 1C0 0.448 0.448 0 1 0C1.552 0 2 0.448 2 1Z" fill="currentColor"  />
      <path transform="translate(11 12)" d="M2 5C2 5.552 1.552 6 1 6C0.448 6 0 5.552 0 5C0 4.448 0.448 4 1 4C1.552 4 2 4.448 2 5ZM2 1C2 1.552 1.552 2 1 2C0.448 2 0 1.552 0 1C0 0.448 0.448 0 1 0C1.552 0 2 0.448 2 1Z" fill="currentColor"  />
      <path transform="translate(6 12)" d="M2 5C2 5.552 1.552 6 1 6C0.448 6 0 5.552 0 5C0 4.448 0.448 4 1 4C1.552 4 2 4.448 2 5ZM2 1C2 1.552 1.552 2 1 2C0.448 2 0 1.552 0 1C0 0.448 0.448 0 1 0C1.552 0 2 0.448 2 1Z" fill="currentColor"  />
    </svg>
  );
}

export function Clipboard(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(3 4.0017)" d="M18 5.998L18 11.998M12 17.998L6 17.998M0 11.998L0 5.998M6 17.998C3.172 17.998 1.757 17.998 0.879 17.12M0 11.998C0 14.827 0 16.241 0.879 17.12M18 11.998C18 14.827 18 16.241 17.121 17.12M12 17.998C14.828 17.998 16.243 17.998 17.121 17.12M18 5.998C18 3.17 18 1.756 17.121 0.877M0 5.998C0 3.17 0 1.756 0.879 0.877M13 0C15.175 0.012 16.353 0.109 17.121 0.877M5 0C2.825 0.012 1.647 0.109 0.879 0.877" {...S} />
      <path transform="translate(8 14)" d="M0 0L8 0" {...S} />
      <path transform="translate(7 10.5)" d="M0 0L10 0" {...S} />
      <path transform="translate(9 17.5)" d="M0 0L6 0" {...S} />
      <path transform="translate(8 2)" d="M1.5 0L6.5 0M8 1.5L8 2.5M6.5 4L1.5 4M0 2.5L0 1.5M1.5 4C0.672 4 0 3.328 0 2.5M8 2.5C8 3.328 7.328 4 6.5 4M6.5 0C7.328 0 8 0.672 8 1.5M1.5 0C0.672 0 0 0.672 0 1.5" {...S} />
    </svg>
  );
}

export function DocumentPlain(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(4 5)" d="M16 4L16 14M13 17L3 17M0 14L0 1L0 0M0 1L13 1M3 17C1.343 17 0 15.657 0 14M16 14C16 15.657 14.657 17 13 17M16 4C16 2.343 14.657 1 13 1" {...S} />
      <path transform="translate(4 2.3056)" d="M1.071 3.694L14 3.694L14 2M11.717 0.02L0.92 1.563C0.392 1.638 0 2.09 0 2.623M14 2C14 0.783 12.922 -0.152 11.717 0.02M1.071 3.694C0.48 3.694 0 3.215 0 2.623" {...S} />
      <path transform="translate(8 12)" d="M0 0L8 0" {...S} />
      <path transform="translate(8 15.5)" d="M0 0L5.5 0" {...S} />
    </svg>
  );
}

export function DocumentText(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(3 2)" d="M8 0L10 0M18 8L18 12M10 20L8 20M0 12L0 8M8 20C4.229 20 2.343 20 1.172 18.828M0 12C0 15.771 0 17.657 1.172 18.828M18 12C18 15.771 18 17.657 16.828 18.828M10 20C13.771 20 15.657 20 16.828 18.828M10 0C13.771 0 15.657 0 16.828 1.172M18 8C18 4.229 18 2.343 16.828 1.172M8 0C4.229 0 2.343 0 1.172 1.172M0 8C0 4.229 0 2.343 1.172 1.172" {...S} />
      <path transform="translate(8 12)" d="M0 0L8 0" {...S} />
      <path transform="translate(8 8)" d="M0 0L8 0" {...S} />
      <path transform="translate(8 16)" d="M0 0L5 0" {...S} />
    </svg>
  );
}

export function Folder(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(13 10)" d="M5 0L0 0" {...S} />
      <path transform="translate(2 2)" d="M20 9.798L20 12M12 20L8 20M0 12L0 4.95M8.45 1.45L9 2M13.828 4L14.202 4M9 2C9.816 2.816 10.224 3.224 10.712 3.495M13.828 4C12.675 4 12.098 4 11.56 3.847M10.712 3.495C10.98 3.645 11.265 3.763 11.56 3.847M4.95 0C5.336 0 5.53 0 5.716 0.017M8.45 1.45C8.176 1.176 8.04 1.04 7.896 0.921M5.716 0.017C6.517 0.092 7.277 0.407 7.896 0.921M8 20C4.229 20 2.343 20 1.172 18.828M0 12C0 15.771 0 17.657 1.172 18.828M20 12C20 15.771 20 17.657 18.828 18.828M12 20C15.771 20 17.657 20 18.828 18.828M20 9.798C20 7.166 20 5.849 19.231 4.994M14.202 4C16.834 4 18.151 4 19.006 4.769M19.231 4.994C19.16 4.915 19.085 4.84 19.006 4.769M0 4.95C0 4.067 0 3.626 0.069 3.258M4.95 0C4.067 0 3.626 0 3.258 0.069M0.069 3.258C0.375 1.64 1.64 0.375 3.258 0.069" {...S} />
    </svg>
  );
}

export function Microphone(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(7 3)" d="M10 5L10 8M0 8L0 5M5 13C2.239 13 0 10.761 0 8M10 8C10 10.761 7.761 13 5 13M5 0C7.761 0 10 2.239 10 5M5 0C2.239 0 0 2.239 0 5" {...S} />
      <path transform="matrix(-1 0 0 -1 17 8)" d="M4 0L0 0" {...S} />
      <path transform="matrix(-1 0 0 -1 17 11)" d="M4 0L0 0" {...S} />
      <path transform="translate(4 10)" d="M16 0L16 1M0 1L0 0M8 9C3.582 9 0 5.418 0 1M16 1C16 5.418 12.418 9 8 9" {...S} />
      <path transform="translate(12 19)" d="M0 0L0 3" {...S} />
    </svg>
  );
}

export function Notebook(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(2 4)" d="M17.647 11.536L2.353 11.536L2.353 4M6.353 0L13.647 0M17.647 4L17.647 11.536M2.353 11.536L0.609 13.336M2.161 17L17.839 17M19.391 13.336L17.647 11.536M20 14.839C20 14.775 20 14.743 19.999 14.712M19.391 13.336C19.436 13.382 19.458 13.405 19.479 13.428M19.999 14.712C19.984 14.236 19.8 13.78 19.479 13.428M17.839 17C17.989 17 18.063 17 18.126 16.996M20 14.839C20 14.989 20 15.063 19.996 15.126M18.126 16.996C19.131 16.933 19.933 16.131 19.996 15.126M0 14.839C0 14.989 0 15.063 0.004 15.126M2.161 17C2.011 17 1.937 17 1.874 16.996M0.004 15.126C0.067 16.131 0.869 16.933 1.874 16.996M0.609 13.336C0.564 13.382 0.542 13.405 0.521 13.428M0 14.839C0 14.775 0 14.743 0.001 14.712M0.521 13.428C0.2 13.78 0.016 14.236 0.001 14.712M13.647 0C15.533 0 16.475 0 17.061 0.586M17.647 4C17.647 2.114 17.647 1.172 17.061 0.586M2.353 4C2.353 2.114 2.353 1.172 2.939 0.586M6.353 0C4.467 0 3.525 0 2.939 0.586" {...S} />
      <path transform="translate(9.5 18.5)" d="M0 0L5 0" {...S} />
      <path transform="translate(11.25 6)" d="M1.5 0.75C1.5 1.164 1.164 1.5 0.75 1.5C0.336 1.5 0 1.164 0 0.75C0 0.336 0.336 0 0.75 0C1.164 0 1.5 0.336 1.5 0.75Z" fill="currentColor"  />
    </svg>
  );
}

export function Pen(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(2 2)" d="M12.36 2.079L13.287 1.152M18.848 6.713L17.921 7.64M12.36 2.079C12.36 2.079 12.476 4.048 14.214 5.786C15.952 7.524 17.921 7.64 17.921 7.64M3.839 10.6L12.36 2.079M17.921 7.64L9.4 16.161C8.823 16.738 8.534 17.027 8.216 17.275M5.479 18.584C6.254 18.326 6.641 18.197 7.005 18.024M8.216 17.275C7.841 17.568 7.435 17.819 7.005 18.024M0.311 19.689C0.027 19.405 -0.073 18.985 0.054 18.604M1.416 14.521C1.674 13.746 1.803 13.359 1.976 12.995M3.839 10.6C3.262 11.177 2.973 11.466 2.725 11.784M1.976 12.995C2.181 12.565 2.432 12.159 2.725 11.784M0.311 19.689C0.595 19.973 1.015 20.073 1.396 19.946M18.848 1.152C20.384 2.687 20.384 5.177 18.848 6.713M18.848 1.152C17.313 -0.384 14.823 -0.384 13.287 1.152M2.198 19.678L1.396 19.946M0.054 18.604L0.322 17.802M2.198 19.678L0.322 17.802M5.479 18.584L2.198 19.678M0.322 17.802L1.416 14.521" {...S} />
    </svg>
  );
}

export function MapIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(3 3.3164)" d="M18 3.846L18 11.974M0 13.521L0 5.393M8.176 2.233L9.558 1.311M14.784 0.612L15.949 1M9.824 15.134L8.442 16.056M3.216 16.756L2.051 16.367M8.442 16.056C7.243 16.855 6.643 17.255 5.955 17.347M3.216 16.756C4.583 17.211 5.267 17.439 5.955 17.347M14.481 14.511C13.414 14.155 12.88 13.977 12.341 13.995M9.824 15.134C10.76 14.51 11.228 14.198 11.753 14.074M12.341 13.995C12.143 14.002 11.946 14.029 11.753 14.074M9.558 1.311C10.757 0.512 11.357 0.112 12.045 0.02M14.784 0.612C13.417 0.156 12.733 -0.072 12.045 0.02M3.519 2.857C4.586 3.212 5.12 3.39 5.659 3.372M8.176 2.233C7.24 2.857 6.772 3.169 6.247 3.293M5.659 3.372C5.857 3.365 6.054 3.339 6.247 3.293M0 13.521C0 14.565 0 15.087 0.283 15.48M2.051 16.367C1.061 16.037 0.566 15.872 0.283 15.48M18 11.974C18 13.448 18 14.185 17.607 14.614M14.481 14.511C15.879 14.977 16.578 15.21 17.11 14.973M17.607 14.614C17.468 14.767 17.299 14.889 17.11 14.973M18 3.846C18 2.802 18 2.281 17.717 1.888M15.949 1C16.939 1.33 17.434 1.495 17.717 1.888M0 5.393C0 3.919 0 3.183 0.393 2.753M3.519 2.857C2.121 2.391 1.422 2.158 0.89 2.394M0.393 2.753C0.532 2.6 0.701 2.478 0.89 2.394" {...S} />
      <path transform="translate(9 6.6386)" d="M0 0L0 13.861" {...S} />
      <path transform="translate(15 3)" d="M0 0L0 14" {...S} />
    </svg>
  );
}

export function Phone(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path transform="translate(4 2)" d="M12.101 11.359L12.556 10.906M14.973 10.589L16.883 11.628M17.422 14.883L16.001 16.295M14.676 16.965C13.047 17.117 9.062 16.949 4.815 12.727C0.811 8.745 0.093 5.332 0.003 3.746M6.191 5.483L6.478 5.197M6.634 2.543L5.373 0.859M2.261 0.575L0.692 2.136M6.191 5.483C6.191 5.483 5.108 6.559 8.063 9.497C11.018 12.435 12.101 11.359 12.101 11.359M5.373 0.859C4.61 -0.16 3.136 -0.295 2.261 0.575M0.003 3.746C-0.032 3.126 0.258 2.567 0.692 2.136M16.001 16.295C15.64 16.655 15.192 16.917 14.676 16.965M6.478 5.197C7.184 4.495 7.251 3.367 6.634 2.543M16.883 11.628C18.11 12.295 18.381 13.93 17.422 14.883M12.556 10.906C13.186 10.28 14.167 10.151 14.973 10.589" {...S} />
    </svg>
  );
}
