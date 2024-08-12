"use client";

import { JwtPayload } from "@/models";
import { decodeToken } from "@/utils";
import { deleteCookie, getCookie } from "cookies-next";
import { usePathname, useRouter } from "next/navigation";
import { useLocalStorage } from "usehooks-ts";
import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { useDict } from "./dict";

interface Values {
  session: JwtPayload;
  isAuthenticated: boolean | undefined;
  signOff(): void;
}

export const SessionContext = createContext<Values | null>(null);

export const SessionProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<JwtPayload | null | undefined>(
    undefined
  );
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>();
  const path = usePathname();
  const { lang } = useDict();
  const { push } = useRouter();

  useEffect(() => {
    const token: any = getCookie("_Secure-mart-auth.session.token");
    const dataToken = decodeToken(token);
    function getDataToken() {
      setSession(dataToken);
      setIsAuthenticated(Boolean(dataToken));
    }
    getDataToken();
  }, [path]);

  function signOff() {
    deleteCookie("_Secure-mart-auth.session.token", {
      domain: process.env.COOKIE_DOMAIN ?? ".mart.lat",
      path: "/",
      expires: new Date(0),
    });
    deleteCookie("mart-auth.session-token", {
      domain: process.env.COOKIE_DOMAIN ?? ".mart.lat",
      path: "/",
      expires: new Date(0),
    });
    push(`/${lang}/login`);
  }

  return (
    <SessionContext.Provider
      value={{ session: session!, isAuthenticated, signOff }}
    >
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => {
  const context = useContext(SessionContext);
  if (!context)
    throw new Error("useSession must be used within a SessionProvider");
  return context;
};
