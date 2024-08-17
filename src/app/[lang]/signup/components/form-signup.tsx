"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useDict } from "@/contexts";
import { signUp } from "@/services";
import { zodResolver } from "@hookform/resolvers/zod";
import { setCookie } from "cookies-next";
import { Check, Loader } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { formSignUpSchema } from "../schemas";

interface InputPassword {
  type: "text" | "password";
  icon: "Eye" | "EyeOff";
  status: boolean;
}

export function FormSignUp() {
  const [inputPassword, setInputPassword] = useState<InputPassword>({
    icon: "EyeOff",
    status: true,
    type: "password",
  });
  const form = useForm<z.infer<typeof formSignUpSchema>>({
    resolver: zodResolver(formSignUpSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const { replace, push } = useRouter();
  const { lang } = useDict();
  type isLoad = "load" | "err" | "success" | undefined;
  const [isLoading, setIsLoading] = useState<isLoad>(undefined);
  const searchParams = useSearchParams();
  const authorize = searchParams.get("authorize");
  const mart_client_id = searchParams.get("mart_client_id");
  const state = searchParams.get("state");
  const expires = searchParams.get("expires");

  async function onSubmit(values: z.infer<typeof formSignUpSchema>) {
    setIsLoading("load");
    const data = await signUp(values.email, values.password);
    const COOKIE_DOMAIN = process.env.COOKIE_DOMAIN;
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + 15);

    toast.error(data.message);

    if (data.code === 201) {
      setCookie("register_name", values.name);
      setCookie("_Secure-mart-auth.session.token", data.token, {
        domain: COOKIE_DOMAIN ?? ".mart.lat",
        expires: expirationDate,
      });
      setIsLoading("success");
      if (authorize === "internal") {
        const encodedAuthorize = encodeURIComponent(authorize);
        const encodedMartClientId = encodeURIComponent(mart_client_id!);
        const encodedState = encodeURIComponent(state!);
        const encodedExpires = encodeURIComponent(expires!);
        push(
          `/${lang}/auth/internal-authorize?authorize=${encodedAuthorize}&mart_client_id=${encodedMartClientId}&state=${encodedState}&expires=${encodedExpires}`
        );
        return;
      }
      replace(`/${lang}/account`);
    }
    setIsLoading("err");
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
        <div className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    required
                    id="name"
                    icon={{ value: "User" }}
                    placeholder="Your name"
                    {...field}
                  />
                </FormControl>
                <FormDescription>What your name?</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    required
                    id="email"
                    autoComplete="email"
                    icon={{ value: "Mail" }}
                    placeholder="example@gmail.com"
                    {...field}
                  />
                </FormControl>
                <FormDescription>Enter your email.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    type={inputPassword.type}
                    id="password"
                    required
                    icon={{
                      value: inputPassword.icon,
                      className: "cursor-pointer",
                      onClick() {
                        if (inputPassword.status) {
                          setInputPassword({
                            icon: "Eye",
                            status: false,
                            type: "text",
                          });
                        }

                        if (!inputPassword.status) {
                          setInputPassword({
                            icon: "EyeOff",
                            status: true,
                            type: "password",
                          });
                        }
                      },
                    }}
                    autoComplete="password"
                    placeholder="Minimum 8 characters"
                    {...field}
                  />
                </FormControl>
                <FormDescription>Enter your password.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <Button className="w-full flex gap-1" type="submit">
          {isLoading === "load" && (
            <Loader className="w-4 h-4 stroke-1 animate-spin" />
          )}
          {isLoading === "success" && <Check className="w-4 h-4 stroke-1" />}
          Create
        </Button>
      </form>
    </Form>
  );
}
