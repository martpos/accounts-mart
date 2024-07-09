"use client";

import { H1 } from "@/components";
import { useAccount, useDict } from "@/contexts";
import { mart_apps } from "@/data";
import { generateExchangeTokenService } from "@/services";
import { decryptJSON, encryptJSON, queryString } from "@/utils";
import { Ban, Check, Loader } from "lucide-react";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutCenter } from "./components";

interface Authorization {
  code: number;
  message: string;
  data: string;
}

type auth = Authorization | undefined;

export default function InternalAuthorizePage() {
  const [authorization, setAuthorization] = useState<auth>(undefined);
  const [isState, setIsState] = useState<boolean | undefined>();
  const [isExpired, setIsExpired] = useState<boolean | undefined>();
  const { replace } = useRouter();
  const { lang } = useDict();
  const { account } = useAccount();
  const searchParams = useSearchParams();
  const mart_client_id = searchParams.get("mart_client_id");
  const state_encrypted = searchParams.get("state");
  const expires_encrypted = searchParams.get("expires");
  const app = mart_apps.find((app) => app.mart_client_id === mart_client_id);

  useEffect(() => {
    if (state_encrypted && app && expires_encrypted) {
      const currentDate = new Date();
      const state_decrypted = decryptJSON(state_encrypted, app.state.key);
      const expires_decrypted = decryptJSON(
        expires_encrypted,
        app.expire_secret_key
      );
      const expiredDate = new Date(expires_decrypted);
      if (expires_decrypted === "") {
        replace(`/${lang}/account`);
        return;
      }
      if (currentDate > expiredDate) {
        replace(`/${lang}/account`);
        return;
      }
      if (state_decrypted !== app.state.public) {
        replace(`/${lang}/account`);
        return;
      }
      setIsExpired(currentDate > expiredDate);
      setIsState(state_decrypted === app.state.public);
    }
  }, [app, state_encrypted, mart_client_id, replace, lang, expires_encrypted]);

  useEffect(() => {
    async function createExangeToken() {
      if (app && mart_client_id && account && isState && isExpired !== true) {
        const data = await generateExchangeTokenService(
          mart_client_id,
          account.auth.id
        );
        setAuthorization(data);
      }
    }

    createExangeToken();
  }, [mart_client_id, account, app, isState, isExpired]);

  useEffect(() => {
    if (app && isState && isExpired !== true) {
      if (authorization !== undefined) {
        if (authorization?.code === 201) {
          const KEY_SECRET = app.mart_secret_key;
          const fiveMin = Date.now() + 5 * 60 * 1000;
          const dateExpire = new Date(fiveMin);
          const expires = encryptJSON(`${dateExpire}`, app.expire_secret_key);
          const code = encryptJSON(authorization.data, KEY_SECRET);
          const mid = encryptJSON(account.auth.id, KEY_SECRET);
          const state_private = encryptJSON(app.state.private, app.state.key);
          const scope = encryptJSON("id email name image", KEY_SECRET);
          const query = queryString([
            { name: "code", value: code },
            { name: "mid", value: mid },
            { name: "scope", value: scope },
            { name: "state", value: state_private },
            { name: "expires", value: expires },
          ]);

          const url = `${app.domain}/${lang}/authenticate${query}`;
          // window.location.href = url;
        }
        if (authorization.code !== 201) {
          setTimeout(() => {
            replace(`/${lang}/account`);
          }, 1000);
        }
      }
    }
  }, [account, app, authorization, isExpired, isState, lang, replace]);

  if (!mart_client_id || !app || !state_encrypted || !expires_encrypted) {
    return redirect(`/${lang}/account`);
  }

  if (authorization === undefined) {
    return (
      <LayoutCenter>
        <div className="text-center">
          <H1>Authorizing</H1>
          <p className="text-muted-foreground">
            This may take a few seconds, please wait.
          </p>
        </div>
        <Loader className="animate-spin stroke-1" />
      </LayoutCenter>
    );
  }

  if (authorization?.code === 201) {
    return (
      <LayoutCenter>
        <div className="text-center">
          <H1>Authorizing</H1>
          <p className="text-muted-foreground">
            you will be redirected to {app.name}
          </p>
        </div>
        <Check className="text-green-500 stroke-1" />
      </LayoutCenter>
    );
  }

  return (
    <LayoutCenter>
      <div className="text-center">
        <H1>{authorization.message}</H1>
        <p className="text-muted-foreground">
          you will be redirected in 0 seconds...
        </p>
      </div>
      <Ban className="text-red-500 stroke-1" />
    </LayoutCenter>
  );
}
