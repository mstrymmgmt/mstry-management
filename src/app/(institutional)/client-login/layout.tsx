import type { ReactNode } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = { robots: { index: false, follow: false }, referrer: "same-origin" };

export default function LoginLayout({ children }: { children: ReactNode }) {
  return children;
}
