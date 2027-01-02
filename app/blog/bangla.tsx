import { Hind_Siliguri } from "next/font/google";
import type { ReactNode } from "react";

// The site fonts are Latin-only, so Bangla text brings its own.
const bangla = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/** A Bangla paragraph, set close under the English one it translates. */
export function Bn({ children }: { children: ReactNode }) {
  return (
    <p lang="bn" className={`${bangla.className} mt-3`}>
      {children}
    </p>
  );
}

/** Inline Bangla, for headings. */
export function BnInline({ children }: { children: ReactNode }) {
  return (
    <span lang="bn" className={bangla.className}>
      {children}
    </span>
  );
}
