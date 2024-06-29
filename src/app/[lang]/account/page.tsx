import { LayoutNavigation } from "@/components";
import { decryptToken } from "@/utils/decrypt-token";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mart Account",
};

export default async function page() {
  const credentials = await decryptToken();

  if (!credentials) {
    return <div>error</div>;
  }

  return <LayoutNavigation></LayoutNavigation>;
}
