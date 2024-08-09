import { AlertTriangle } from "lucide-react";
import { WithoutAuthentication } from "../hoc";
import { HorizontalNavBar } from "../horizontal-nav-bar";
import { Logo } from "../mart";
import { ImagenUser } from "./imagen-user";

interface Props {
  children?: React.ReactNode;
}

export function LayoutNavigation({ children }: Props) {
  const buttons_bar = [
    { name: "Account", href: "account" },
    { name: "Apps", href: "m-apps" },
    { name: "Settings", href: "autenticacion-and-settings" },
  ];

  return (
    <WithoutAuthentication>
      <div className="flex flex-col items-center h-screen overflow-hidden w-full">
        <span className="w-full items-center text-xs px-5 text-center max-md:flex-col gap-1 flex py-3 justify-center bg-secondary">
          <AlertTriangle className="w-4 h-4 stroke-1" /> We are in development.
          Accounts registered in this beta version will be deleted.
        </span>
        <header className="flex max-w-[1800px] w-full justify-between z-50 sticky top-0 items-center min-h-14 border-b border-border/40 px-4 lg:px-20">
          <Logo className="mr-4" />
          <HorizontalNavBar buttons={buttons_bar} />
          <ImagenUser />
        </header>
        <main className="flex max-w-[1800px] h-full overflow-scroll w-full bg-background gap-4 px-4 lg:px-20">
          {children}
        </main>
      </div>
    </WithoutAuthentication>
  );
}
