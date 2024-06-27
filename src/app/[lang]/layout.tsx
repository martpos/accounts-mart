import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Provider } from "@/provider";
import "../globals.css";

export const metadata: Metadata = {
  title: "Mart: Start your path",
  description: "Manage your account",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <link
        rel="shortcut icon"
        href="https://res.cloudinary.com/jeffersoncloud/image/upload/v1715885335/mart/tqh0oj2b2zo1nbjlcoxh.svg"
        type="image/x-icon"
      />
      <body className={GeistSans.className}>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
