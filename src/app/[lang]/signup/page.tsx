import React from "react";
import Link from "next/link";
import { FormSignUp } from "./components";
import { Logo } from "@/components/mart";
import { Metadata } from "next";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Create an Account with Mart • Mart",
  description:
    "Streamline your business operations with Mart. Create an account now to unlock powerful tools for effortlessly managing your sales, inventory, and customer relationships. Elevate your business with Mart’s intuitive platform.",
};

export default function page({ params }: { params: { lang: string } }) {
  return (
    <div className="relative">
      <div className="absolute flex items-center justify-center p-5 w-full">
        <div className="flex max-w-[1100px] items-center justify-between w-full">
          <Logo />
          <span className="text-muted-foreground flex gap-2 text-lg">
            You have an account?
            <Link
              className="flex hover:underline underline-offset-4 text-blue-500 gap-1 items-center"
              href={`/${params.lang}/login`}
            >
              Sign in
              <ArrowRight className="w-4 text-blue-500 h-4 stroke-1" />
            </Link>
          </span>
        </div>
      </div>
      <div className="flex p-5 flex-col gap-5 w-full items-center h-screen justify-center">
        <div className="flex flex-col items-center">
          <h1 className="text-4xl tracking-tighter md:text-5xl font-extrabold">
            Create an Account
          </h1>
          <p className="text-sm text-muted-foreground">
            {"Let's begin the adventure"}
          </p>
        </div>
        <div className="rounded-md w-full sm:w-[400px]">
          <FormSignUp />
        </div>
      </div>
    </div>
  );
}
