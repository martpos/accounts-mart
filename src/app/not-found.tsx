import { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found - Mart POS",
  description:
    "Optimize your business with our POS system: fast, simple and easy to use. Increase your efficiency and improve the customer experience with our intuitive solution.",
  icons: [
    {
      rel: "icon",
      type: "image/x-icon",
      url: "/favicon.svg",
    },
  ],
  keywords: [
    "Point of Sale Software",
    "Barcode Scanner",
    "Cash Register",
    "Inventory Management Software",
    "POS",
    "Point of Sale Software",
  ],
  category: "Software POS",
  creator: "Mart",
  authors: [{ name: "Jefferson Lopez" }],
  publisher: "Jefferson Lopez",
  formatDetection: {
    email: true,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/en",
    languages: {
      es: "/es",
    },
  },
};

export default function NotFound() {
  return (
    <html>
      <body>
        <h1>Page Not Found</h1>
      </body>
    </html>
  );
}
