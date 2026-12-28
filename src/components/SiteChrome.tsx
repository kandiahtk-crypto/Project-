"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import GrandWebsite from "./GrandWebsite";
import LuxuryHome from "./LuxuryHome";

export default function SiteChrome({ children }: { children: ReactNode }) {
  const path = usePathname();

  if (path === "/") return <LuxuryHome />;

  return <GrandWebsite path={path}>{children}</GrandWebsite>;
}
