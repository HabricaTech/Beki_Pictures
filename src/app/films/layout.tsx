import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Films",
  description:
    "Watch cinematic wedding films, graduation highlights, event coverage, and video production by Beki Pictures in Adama, Ethiopia.",
  alternates: { canonical: "/films" },
};

export default function FilmsLayout({ children }: { children: ReactNode }) {
  return children;
}
