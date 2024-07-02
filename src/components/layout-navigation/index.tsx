import { LayoutGrid } from "lucide-react";
import { WithoutAuthentication } from "../hoc";
import { HorizontalNavBar } from "../horizontal-nav-bar";
import { Logo } from "../mart";
import { Button } from "../ui";
import { ImagenUser } from "./imagen-user";

interface Props {
  children?: React.ReactNode;
}

export function LayoutNavigation({ children }: Props) {
  const buttons_bar = [
    { name: "Home", href: "" },
    { name: "Account", href: "account" },
    { name: "Autenticación & Settings", href: "autenticacion-and-settings" },
    { name: "Mart Apps", href: "" },
  ];

  return (
    <WithoutAuthentication>
      <div className="flex flex-col items-center h-screen overflow-hidden w-full">
        <header className="flex max-w-[1800px] w-full justify-between z-50 sticky top-0 items-center min-h-14 border-b border-border/40 px-4 lg:px-20">
          <Logo className="mr-4" />
          <HorizontalNavBar buttons={buttons_bar} />
          <div className="flex items-center gap-3">
            <Button size="icon" variant="ghost">
              <LayoutGrid className="w-5 h-5 stroke-1" />
            </Button>
            <ImagenUser />
          </div>
        </header>
        <main className="flex max-w-[1800px] h-full overflow-scroll w-full bg-background gap-4 px-4 lg:px-20">
          {children}
        </main>
      </div>
    </WithoutAuthentication>
  );
}
