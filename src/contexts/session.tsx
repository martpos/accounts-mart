"use client";

import { JwtPayload } from "@/models";
import { ReactNode, createContext, useContext } from "react";

interface Values {
  session: JwtPayload;
}

export const SessionContext = createContext<Values | null>(null);

export const SessionProvider = ({
  children,
  data,
}: {
  children: ReactNode;
  data: JwtPayload;
}) => {
  return (
    <SessionContext.Provider value={{ session: data }}>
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
