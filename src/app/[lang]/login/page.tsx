import { Logo } from "@/components/mart";
import { FormLogin } from "./components";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Sign in to Mart",
  description:
    "Enhance your business efficiency with Mart. Sign in now to access powerful tools for seamless management of sales, inventory, and customer relationships. Elevate your operations with Mart intuitive platform.",
};

export default function page({ params }: { params: { lang: string } }) {
  return (
    <div className="relative">
      <div className="absolute flex items-center justify-center p-5 w-full">
        <div className="flex max-w-[1100px] items-center justify-between w-full">
          <Logo />
          <span className="text-muted-foreground flex gap-2 text-lg">
            <Link
              className="flex hover:underline underline-offset-4 text-blue-500 gap-1 items-center"
              href={`/${params.lang}/signup`}
            >
              Create Account
              <ArrowRight className="w-4 text-blue-500 h-4 stroke-1" />
            </Link>
          </span>
        </div>
      </div>
      <div className="flex p-5 flex-col gap-5 w-full items-center h-screen justify-center">
        <div className="flex flex-col items-center">
          <h1 className="text-4xl tracking-tighter md:text-5xl font-extrabold">
            Welcome Back
          </h1>
          <p className="text-sm text-muted-foreground">
            Log in with your email and password
          </p>
        </div>
        <div className="rounded-md w-full sm:w-[400px]">
          <FormLogin />
        </div>
      </div>
    </div>
  );
}
