import { DictProvider, SessionProvider } from "@/contexts";
import { Provider } from "@/provider";
import { getDictionary } from "@/utils/dict";
import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import { Toaster } from "sonner";
import "../globals.css";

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

  return (
    <html lang="en">
      <link
        rel="shortcut icon"
        href="https://res.cloudinary.com/jeffersoncloud/image/upload/v1715885335/mart/tqh0oj2b2zo1nbjlcoxh.svg"
        type="image/x-icon"
      />
      <body className={GeistSans.className}>
        <DictProvider dict={dict} lang={params.lang}>
          <SessionProvider>
            <Provider>{children}</Provider>
            <Toaster position="top-center" />
          </SessionProvider>
        </DictProvider>
      </body>
    </html>
  );
}
