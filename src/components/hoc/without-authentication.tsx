"use client";

import { useDict } from "@/contexts";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

export function WithoutAuthentication({ children }: { children: ReactNode }) {
  const { lang } = useDict();
  const path = usePathname();
  const isNotAuthRoute =
    path !== `/${lang}/login` && path !== `/${lang}/signup`;

  if (!isNotAuthRoute) {
    return null;
  }

  return children;
}
