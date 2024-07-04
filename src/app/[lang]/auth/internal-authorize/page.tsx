"use client";

import { H1 } from "@/components";
import { useDict } from "@/contexts";
import { Ban, Check, Loader } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

interface Authorization {
  code: number;
  message: string;
  app: string | null;
  token: string | null;
}

type auth = Authorization | undefined;

export default function InternalAuthorizePage() {
  const { replace } = useRouter();
  const [authorization, setAuthorization] = useState<auth>(undefined);
  const searchParams = useSearchParams();
  const app_key = searchParams.get("app_key");
  const { lang } = useDict();

  useEffect(() => {
    async function createToken() {
      const res = await fetch("/api/internal-authorize-token", {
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
  }, [app_key]);

  useEffect(() => {
    if (authorization !== undefined) {
      if (authorization?.code === 200) {
        window.location.href = `${authorization.app}/${lang}/authenticate?token=${authorization.token}`;
      }
      if (authorization.code !== 200) {
        replace(`/${lang}/account`);
      }
    }
  }, [authorization, lang, replace]);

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
              you will be redirected in 0 seconds...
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
            you will be redirected in 0 seconds...
          </p>
        </div>
        <Ban className="text-red-500 stroke-1" />
      </div>
    </div>
  );
}
