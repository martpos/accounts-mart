import {
  Example,
  LayoutNavigation,
  SplitView,
  SplitViewContent,
  SplitViewSideBar,
  SplitViewTrigger,
} from "@/components";
import { decryptToken } from "@/utils/decrypt-token";
import { Metadata } from "next";
import { H1, HeadingWrapper } from "mart-next";

export const metadata: Metadata = {
  title: "Mart Account",
};

export default async function page() {
  const credentials = await decryptToken();

  if (!credentials) {
    return <div>error</div>;
  }

  return (
    <LayoutNavigation>
      <div className="flex flex-col w-full h-full">
        <div className={`flex flex-col items-center border-b border-border/40`}>
          <header className="w-full py-10 flex justify-between gap-4 max-md:flex-col">
            <div className="flex flex-col justify-start gap-2">
              <H1>Account</H1>
              <p className="text-muted-foreground max-w-[660px]"></p>
            </div>
            <nav className="flex items-start">
              <div className="flex gap-3 max-sm:w-full sm:items-center max-sm:flex-col"></div>
            </nav>
          </header>
        </div>
        <SplitView defaultValue="personal-info">
          <SplitViewSideBar>
            <div className="flex flex-col gap-1">
              <SplitViewTrigger value="personal-info">
                Personal Info
              </SplitViewTrigger>
              <SplitViewTrigger value="data-&-privacity">
                Data & Privacity
              </SplitViewTrigger>
            </div>
          </SplitViewSideBar>
          <SplitViewContent value="personal-info">button</SplitViewContent>
          <SplitViewContent value="data-&-privacity">hola</SplitViewContent>
        </SplitView>
      </div>
    </LayoutNavigation>
  );
}
