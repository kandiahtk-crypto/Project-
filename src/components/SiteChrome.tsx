"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import GrandWebsite from "./GrandWebsite";
import LuxuryHome, { LuxuryChrome } from "./LuxuryHome";

export default function SiteChrome({ children }: { children: ReactNode }) {
  const path = usePathname();

  if (path === "/") return <LuxuryHome />;

  return (
    <LuxuryChrome key={path}>
      <GrandWebsite path={path}>{children}</GrandWebsite>
    </LuxuryChrome>
  );
}
