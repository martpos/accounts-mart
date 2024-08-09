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
import { logIn } from "@/services";
import { zodResolver } from "@hookform/resolvers/zod";
import { setCookie } from "cookies-next";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { formLoginSchema } from "../schemas";
import { Check, Loader } from "lucide-react";

interface InputPassword {
  type: "text" | "password";
  icon: "Eye" | "EyeOff";
  status: boolean;
}

export function FormLogin() {
  const [inputPassword, setInputPassword] = useState<InputPassword>({
    icon: "EyeOff",
    status: true,
    type: "password",
  });
  const form = useForm<z.infer<typeof formLoginSchema>>({
    resolver: zodResolver(formLoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const { push } = useRouter();
  const { lang } = useDict();
  const searchParams = useSearchParams();
  type isLoad = "load" | "err" | "success" | undefined;
  const [isLoading, setIsLoading] = useState<isLoad>(undefined);
  const authorize = searchParams.get("authorize");
  const mart_client_id = searchParams.get("mart_client_id");
  const state = searchParams.get("state");
  const expires = searchParams.get("expires");

  async function onSubmit(values: z.infer<typeof formLoginSchema>) {
    setIsLoading("load");
    const data = await logIn(values.email, values.password);
    if (data.code === 200) {
      setCookie("_Secure-mart-auth.session.token", data.token);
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
      push(`/${lang}/account`);
    }
    setIsLoading(undefined);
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
    push(`/${lang}/account`);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
        <div className="space-y-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    autoCapitalize="none"
                    autoCorrect="off"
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
                    autoComplete="password"
                    type={inputPassword.type}
                    icon={{
                      value: inputPassword.icon,
                      className: "cursor-pointer",
                      onClick() {
                        if (inputPassword.status) {
                          setInputPassword({
                            icon: "Eye",
                            status: false,
                            type: "password",
                          });
                        }

                        if (!inputPassword.status) {
                          setInputPassword({
                            icon: "EyeOff",
                            status: true,
                            type: "text",
                          });
                        }
                      },
                    }}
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
          Sign in
        </Button>
      </form>
    </Form>
  );
}
