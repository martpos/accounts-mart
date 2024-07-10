"use client";

import { JwtPayload } from "@/models";
import { deleteCookie, getCookie } from "cookies-next";
import { usePathname, useRouter } from "next/navigation";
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
}

export const SessionContext = createContext<Values | null>(null);

export const SessionProvider = ({
  children,
  decoded,
}: {
  children: ReactNode;
  decoded: JwtPayload | null;
}) => {
  const [session, setSession] = useState<JwtPayload | null | undefined>(
    undefined
  );
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>();
  const path = usePathname();
  const { lang } = useDict();
  const { push } = useRouter();
  const cookieSession = getCookie("_Secure-mart-auth.session.token");

  useEffect(() => {
    async function getDataToken() {
      if (path !== `/${lang}/login` && path !== `/${lang}/signup`) {
        if (decoded === null) {
          deleteCookie("_Secure-mart-auth.session.token");
        }
      }
      setSession(decoded);
      setIsAuthenticated(!decoded);
    }
    getDataToken();
  }, [decoded, lang, path, push, cookieSession]);

  return (
    <SessionContext.Provider value={{ session: session!, isAuthenticated }}>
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
