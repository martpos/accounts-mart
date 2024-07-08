"use client";

import { H1 } from "@/components";
import { useAccount, useDict, useSession } from "@/contexts";
import { mart_apps } from "@/data";
import { generateExchangeTokenService } from "@/services";
import { Ban, Check, Loader } from "lucide-react";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

interface Authorization {
  code: number;
  message: string;
  data: string;
}

type auth = Authorization | undefined;

export default function InternalAuthorizePage() {
  const { replace } = useRouter();
  const [authorization, setAuthorization] = useState<auth>(undefined);
  const searchParams = useSearchParams();
  const app_key = searchParams.get("app_key");
  const { lang } = useDict();
  const { session } = useSession();
  const app = mart_apps.find((app) => app.mart_client_id === app_key);

  useEffect(() => {
    async function createExangeToken() {
      if (app_key || session) {
        const data = await generateExchangeTokenService(app_key!, session.id);
        setAuthorization(data);
        return;
      }
      replace(`/${lang}/account`);
    }

    createExangeToken();
  }, [app_key, lang, replace, session]);

  useEffect(() => {
    if (authorization !== undefined) {
      if (authorization?.code === 201) {
        window.location.href = `${app?.domain}/${lang}/authenticate?token=${authorization.data}`;
      }
      if (authorization.code !== 201) {
        replace(`/${lang}/account`);
      }
    }
  }, [app?.domain, authorization, lang, replace]);

  if (!app_key) {
    return redirect("/");
  }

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

  if (authorization?.code === 201) {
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
