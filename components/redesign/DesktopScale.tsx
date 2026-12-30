"use client";

import { useLayoutEffect } from "react";

// Sets --dz (desktop zoom) before first paint so 1024–1439px screens get the 1440 design scaled
// down instead of clipped. Used with the .desk-zoom class (app/globals.css).
// Writes into its own <style> in <head>, not the <html> style attribute, so React hydration doesn't
// see a mismatch.
const SCRIPT = `(function(){var s=document.getElementById("dz-style");if(!s){s=document.createElement("style");s.id="dz-style";document.head.appendChild(s)}function f(){var w=document.documentElement.clientWidth;s.textContent=":root{--dz:"+(w>=1024&&w<1440?(w/1440).toFixed(4):"1")+"}"}f();addEventListener("resize",f)})();`;

export default function DesktopScale() {
  // React doesn't run inline scripts on client-side navigation, so coming from an old page needs this.
  useLayoutEffect(() => {
    if (document.getElementById("dz-style")) return;
    const s = document.createElement("script");
    s.textContent = SCRIPT;
    document.head.append(s);
    s.remove();
  }, []);
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
