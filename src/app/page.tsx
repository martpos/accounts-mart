"use client";

import { defaultLocale } from "@/middleware";
import { redirect } from "next/navigation";

export default function App() {
  redirect(`/${defaultLocale}`);
}
