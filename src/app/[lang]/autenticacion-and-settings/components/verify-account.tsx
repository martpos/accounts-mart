"use client";

import { Button, H2 } from "@/components";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useSession } from "@/contexts";
import { maskEmail } from "@/utils/mask-email";

export function VerifyAccount() {
  const { session } = useSession();

  return (
    <div className="w-full flex items-center justify-center">
      <div className="h-[500px] flex-col flex items-center justify-center">
        {session?.status === "pending" && (
          <div className="flex items-center gap-3 justify-center flex-col">
            <H2>Please Verify Account</H2>
            <p className="text-sm text-center text-muted-foreground">
              Please enter the verification code sent to your email{" "}
              {maskEmail(session?.email ?? "")}.{" "}
              <span className="text-blue-500 cursor-pointer">Resend code</span>
            </p>
          </div>
        )}
        {session?.status === "verified" && (
          <div className="flex items-center gap-3 justify-center flex-col">
            <CircleCheck className="w-14 h-14 stroke-1 text-green-500" />
            <H2>Verified account</H2>
            <p className="text-sm text-center text-muted-foreground">
              Your email has already been verified. No further action is
              required at this time.
            </p>
          </div>
        )}
        {session?.status === "pending" && <InputOTPForm />}
      </div>
    </div>
  );
}

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { getCredentials, verifyAccountService } from "@/services";
import { useState } from "react";
import { CircleCheck, Loader } from "lucide-react";
import { setCookie } from "cookies-next";

const FormSchema = z.object({
  pin: z.string().min(10, {
    message: "Your code must be 10 characters.",
  }),
});

function InputOTPForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { refreshSession } = useSession();
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      pin: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    await verifyAccountService(Number(data.pin));
    const updated_creds = await getCredentials();
    const COOKIE_DOMAIN = process.env.COOKIE_DOMAIN;
    if (updated_creds?.code === 200) {
      setCookie("_Secure-mart-auth.session.token", updated_creds?.data?.token, {
        domain: COOKIE_DOMAIN ?? ".mart.lat",
      });
      refreshSession();
    }
    setIsLoading(false);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-4 flex flex-col items-center"
      >
        <FormField
          control={form.control}
          name="pin"
          render={({ field }) => (
            <FormItem className="flex flex-col items-center">
              <FormControl>
                <InputOTP maxLength={10} {...field}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                    <InputOTPSlot index={6} />
                    <InputOTPSlot index={7} />
                    <InputOTPSlot index={8} />
                    <InputOTPSlot index={9} />
                  </InputOTPGroup>
                </InputOTP>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button className="flex gap-1" disabled={isLoading} type="submit">
          {isLoading && <Loader className="w-4 h-4 animate-spin stroke-1" />}
          {isLoading ? "Checking" : "Submit"}
        </Button>
      </form>
    </Form>
  );
}
