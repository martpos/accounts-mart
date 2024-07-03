"use client";

import { H1 } from "@/components";
import { useDict } from "@/contexts";
import { Ban, Check, Loader } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useCounter } from "usehooks-ts";

interface Authorization {
  code: number;
  message: string;
  app: string | null;
  token: string | null;
}

type auth = Authorization | undefined;

export default function InternalAuthorizePage() {
  const { replace } = useRouter();
  const { count, decrement } = useCounter(5);
  const [authorization, setAuthorization] = useState<auth>(undefined);
  const searchParams = useSearchParams();
  const app_key = searchParams.get("app_key");
  const { lang } = useDict();

  useEffect(() => {
    async function createToken() {
      const res = await fetch("http://localhost:3000/api/create-access-token", {
        headers: {
          "Content-Type": "application/json",
          secret_key_app: app_key!,
        },
        credentials: "same-origin",
      });
      const data = await res.json();
      setAuthorization(data);
    }

    createToken();
  }, [app_key, count]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (authorization !== undefined) {
      interval = setInterval(() => {
        if (count !== 0) {
          decrement();
        }
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [authorization, count, decrement]);

  useEffect(() => {
    if (authorization !== undefined && count === 0) {
      if (authorization?.code === 200) {
        window.location.href = `${authorization.app}/${lang}?token=${authorization.token}`;
      }
      if (authorization.code !== 200) {
        replace(`/${lang}/account`);
      }
    }
  }, [authorization, count, lang, replace]);

  if (authorization === undefined) {
    return (
      <div className="flex w-full items-center justify-center h-screen">
        <div className="flex flex-col items-center gap-4">
          <div className="text-center">
            <H1>Authorizing</H1>
            <p className="text-muted-foreground">
              This may take a few seconds, please wait.
            </p>
          </div>
          <Loader className="animate-spin stroke-1" />
        </div>
      </div>
    );
  }

  if (authorization?.code === 200) {
    return (
      <div className="flex w-full items-center justify-center h-screen">
        <div className="flex flex-col items-center gap-4">
          <div className="text-center">
            <H1>Authorizing</H1>
            <p className="text-muted-foreground">
              you will be redirected in {count} seconds...
            </p>
          </div>
          <Check className="text-green-500 stroke-1" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full items-center justify-center h-screen">
      <div className="flex flex-col items-center gap-4">
        <div className="text-center">
          <H1>{authorization.message}</H1>
          <p className="text-muted-foreground">
            you will be redirected in {count} seconds...
          </p>
        </div>
        <Ban className="text-red-500 stroke-1" />
      </div>
    </div>
  );
}
