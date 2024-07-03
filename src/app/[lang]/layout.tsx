import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Provider } from "@/provider";
import "../globals.css";
import { DictProvider, SessionProvider } from "@/contexts";
import { getDictionary } from "@/utils/dict";
import { Toaster } from "sonner";
import { decryptToken } from "@/utils";

export const metadata: Metadata = {
  title: "Mart: Start your path",
  description: "Manage your account",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: {
    lang: string;
  };
}>) {
  const dict = await getDictionary(params.lang);
  const tokenData = await decryptToken();

  return (
    <html lang="en">
      <link
        rel="shortcut icon"
        href="https://res.cloudinary.com/jeffersoncloud/image/upload/v1715885335/mart/tqh0oj2b2zo1nbjlcoxh.svg"
        type="image/x-icon"
      />
      <body className={GeistSans.className}>
        <SessionProvider data={tokenData!}>
          <DictProvider dict={dict} lang={params.lang}>
            <Provider>{children}</Provider>
            <Toaster position="top-center" />
          </DictProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
