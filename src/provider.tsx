import { ReactNode } from "react";
import { ThemeProvider } from "./components";
import { AccountProvider } from "./contexts";

export function Provider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <AccountProvider>{children}</AccountProvider>
    </ThemeProvider>
  );
}
