"use client";

import { JwtPayload } from "@/models";
import { deleteCookie } from "cookies-next";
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
  const path = usePathname();
  const { lang } = useDict();
  const { push } = useRouter();

  useEffect(() => {
    async function getDataToken() {
      if (path !== `/${lang}/login` && path !== `/${lang}/signup`) {
        if (decoded === null) {
          deleteCookie("_Secure-mart-auth.session.token");
          push(`/${lang}/login`);
        }
      }
      setSession(decoded);
    }
    getDataToken();
  }, [decoded, lang, path, push]);

  return (
    <SessionContext.Provider value={{ session: session! }}>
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
