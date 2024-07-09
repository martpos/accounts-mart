"use client";

import { H1 } from "@/components";
import { useAccount, useDict, useSession } from "@/contexts";
import { mart_apps } from "@/data";
import { generateExchangeTokenService } from "@/services";
import { Ban, Check, Loader } from "lucide-react";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { AES, enc } from "crypto-ts";

interface Authorization {
  code: number;
  message: string;
  data: string;
}

type auth = Authorization | undefined;

type Data = string | object | object[];

function encryptJSON(data: Data, key: string) {
  const dataToText =
    typeof data === "object" && data !== null ? JSON.stringify(data) : data;
  const encryptedData = AES.encrypt(dataToText, key).toString();
  return encryptedData;
}

function decryptJSON(encryptedData: string, key: string) {
  const Word = AES.decrypt(encryptedData, key);
  const decryptedData = Word.toString(enc.Utf8);
  return JSON.parse(JSON.stringify(decryptedData));
}

export default function InternalAuthorizePage() {
  const [authorization, setAuthorization] = useState<auth>(undefined);
  const { replace } = useRouter();
  const { lang } = useDict();
  const { account } = useAccount();
  const searchParams = useSearchParams();
  const mart_client_id = searchParams.get("mart_client_id");
  const state_encrypted = searchParams.get("state");
  const app = mart_apps.find((app) => app.mart_client_id === mart_client_id);
  const state = true;
  const [isState, setIsState] = useState<boolean | undefined>();

  useEffect(() => {
    if (state_encrypted && app) {
      const state_decrypted = decryptJSON(state_encrypted, app.state.private);
      setIsState(state_decrypted === app.state.public);
    }
  }, [app, state_encrypted, mart_client_id]);

  useEffect(() => {
    async function createExangeToken() {
      if (app && mart_client_id && account && state) {
        const data = await generateExchangeTokenService(
          mart_client_id,
          account.auth.id
        );
        setAuthorization(data);
      }
    }

    createExangeToken();
  }, [mart_client_id, account, app, state]);

  useEffect(() => {
    if (app) {
      if (authorization !== undefined) {
        if (authorization?.code === 201) {
          const KEY_SECRET = app.state.private;
          const code = encryptJSON(authorization.data, KEY_SECRET);
          const mid = encryptJSON(account.auth.id, KEY_SECRET);
          const state_private = encryptJSON(app.state.private, KEY_SECRET);
          const scope = encryptJSON("id email name image", KEY_SECRET);
          const url = `${app.domain}/${lang}/authenticate?code=${code}&mid=${mid}&scope=${scope}&state=${state_private}`;
          // window.location.href = url;
        }
        if (authorization.code !== 201) {
          replace(`/${lang}/account`);
        }
      }
    }
  }, [account, app, authorization, lang, replace]);

  if (!mart_client_id || !app || !state_encrypted || isState === false) {
    return redirect(`/${lang}/account`);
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
