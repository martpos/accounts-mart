import { H1, LayoutNavigation } from "@/components";
import React from "react";
import { CardApp } from "./components/card-app";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mart Apps",
};

export default function page() {
  return (
    <LayoutNavigation>
      <div className="flex flex-col">
        <header className="w-full py-10 flex justify-between gap-4 max-md:flex-col">
          <div className="flex flex-col justify-start gap-2">
            <H1>Apps</H1>
            <p className="text-muted-foreground">
              Explore and learn about mart apps
            </p>
          </div>
        </header>
        <div className="flex gap-5 w-full max-md:flex-col">
          <CardApp
            title="Mart Pos"
            status={false}
            description="Efficient point of sale to manage inventories, sales and branches."
          />
          <CardApp
            title="Tradefy"
            status={false}
            description="Fshowcase products and connect businesses with customers for direct purchases via WhatsApp."
          />
        </div>
      </div>
    </LayoutNavigation>
  );
}
