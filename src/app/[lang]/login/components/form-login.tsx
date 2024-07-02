"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { formLoginSchema } from "../schemas";
import { z } from "zod";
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
import { useState } from "react";
import { logIn } from "@/services";
import { useRouter, useSearchParams } from "next/navigation";
import { isValidUrl, saveCredentials } from "@/utils";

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
  const { replace } = useRouter();
  const searchParams = useSearchParams();
  const redirect_url = searchParams.get("redirect_url");

  async function onSubmit(values: z.infer<typeof formLoginSchema>) {
    const data = await logIn(values.email, values.password);
    if (data.code === 200) {
      await saveCredentials(values.email, values.password);
      replace("/account");
      if (redirect_url && isValidUrl(redirect_url)) {
        setTimeout(() => {
          window.location.href = redirect_url;
        }, 2000);
      }
    }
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
        <Button className="w-full" type="submit">
          Sign in
        </Button>
      </form>
    </Form>
  );
}
