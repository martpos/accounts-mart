"use client";

import { H1 } from "@/components";
import { useAccount, useDict } from "@/contexts";
import { mart_apps, MartApp } from "@/data";
import { generateExchangeTokenService } from "@/services";
import { decryptJSON, encryptJSON, queryString } from "@/utils";
import { Check, Loader } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { LayoutCenter } from "./components";

interface Authorization {
  code: number;
  message: string;
  data: string;
}

type auth = Authorization | undefined;

function generateATestUrl(app: MartApp | undefined) {
  if (app) {
    const fiveMin = Date.now() + 5 * 60 * 1000;
    const dateExpire = new Date(fiveMin);
    const expires = encryptJSON(`${dateExpire}`, app.expire_secret_key);
    const state_public = encryptJSON(app.state.public, app.state.key);
    const url = `http://localhost:3000/en/auth/internal-authorize?authorize=internal&mart_client_id=${app.mart_client_id}&state=${state_public}&expires=${expires}`;
    console.log(url);
  }
}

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

  const redirectToAccount = useCallback(() => {
    replace(`/${lang}/account`);
  }, [replace, lang]);

  const redirectToApp = useCallback((url: string) => {
    window.location.href = url;
  }, []);

  useEffect(() => {
    generateATestUrl(app);
  }, [app]);

  useEffect(() => {
    if (state_encrypted && app && expires_encrypted) {
      try {
        const currentDate = new Date();
        const state_decrypted = decryptJSON(
          decodeURIComponent(state_encrypted),
          app.state.key
        );
        const expires_decrypted = decryptJSON(
          decodeURIComponent(expires_encrypted),
          app.expire_secret_key
        );
        const expiredDate = new Date(expires_decrypted);

        if (
          !expires_decrypted ||
          currentDate > expiredDate ||
          state_decrypted !== app.state.public
        ) {
          redirectToAccount();
          return;
        }

        setIsExpired(currentDate > expiredDate);
        setIsState(state_decrypted === app.state.public);
      } catch (error) {
        console.error("Error decrypting state or expires:", error);
        redirectToAccount();
      }
    }
  }, [
    app,
    state_encrypted,
    mart_client_id,
    redirectToAccount,
    lang,
    expires_encrypted,
  ]);

  useEffect(() => {
    async function createExchangeToken() {
      if (app && mart_client_id && account && isState && isExpired !== true) {
        const data = await generateExchangeTokenService(
          mart_client_id,
          account.auth.id
        );
        setAuthorization(data);
      }
    }

    createExchangeToken();
  }, [mart_client_id, account, app, isState, isExpired]);

  useEffect(() => {
    if (app && isState && isExpired !== true) {
      if (authorization !== undefined) {
        if (authorization?.code === 201) {
          const KEY_SECRET = app.mart_secret_key;
          const fiveMin = Date.now() + 5 * 60 * 1000;
          const dateExpire = new Date(fiveMin);
          const expires = encryptJSON(`${dateExpire}`, app.expire_secret_key);
          const state_private = encryptJSON(app.state.private, app.state.key);
          const code = encryptJSON(authorization.data, KEY_SECRET);
          const mid = encryptJSON(account.auth.id, KEY_SECRET);
          const scope = encryptJSON("id email name image", KEY_SECRET);
          const query = queryString([
            { name: "code", value: code },
            { name: "mid", value: mid },
            { name: "scope", value: scope },
            { name: "state", value: state_private },
            { name: "expires", value: expires },
          ]);

          const url = `${app.domain}/${lang}/authenticate${query}`;
          redirectToApp(url);
        } else {
          redirectToAccount();
        }
      }
    }
  }, [
    account,
    app,
    authorization,
    isExpired,
    isState,
    lang,
    redirectToAccount,
    redirectToApp,
  ]);

  if (!mart_client_id || !app || !state_encrypted || !expires_encrypted) {
    return redirectToAccount();
  }

  return (
    <LayoutCenter>
      <div className="text-center">
        <H1>Verifying</H1>
        <p className="text-muted-foreground">This may take a few seconds</p>
      </div>
      {authorization?.code === 201 ? (
        <Check className="text-green-500 stroke-1" />
      ) : (
        <Loader className="animate-spin stroke-1" />
      )}
    </LayoutCenter>
  );
}
