import {
  H1,
  LayoutNavigation,
  SplitView,
  SplitViewContent,
  SplitViewSideBar,
  SplitViewTrigger,
} from "@/components";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mart Authentication & Settings",
  description:
    "Manage authentication and account settings for your personal account on Mart. Securely handle credentials, account settings, and preferences conveniently.",
};

export default function page() {
  return (
    <LayoutNavigation>
      <div className="flex flex-col w-full h-full">
        <SplitView defaultValue="personal-info">
          <SplitViewSideBar>
            <div className="flex flex-col gap-1">
              <header className="w-full py-10 flex justify-between gap-4 max-md:flex-col">
                <div className="flex flex-col justify-start gap-2">
                  <H1 className="break-words w-[250px]">Auth & Settings</H1>
                </div>
              </header>
              <SplitViewTrigger value="personal-info">
                Authenticated
              </SplitViewTrigger>
              <SplitViewTrigger value="data-&-privacity">
                Change Password
              </SplitViewTrigger>
              <SplitViewTrigger value="data-&-privacity">
                Verify Account
              </SplitViewTrigger>
              <SplitViewTrigger value="data-&-privacity">
                Apacence
              </SplitViewTrigger>
              <SplitViewTrigger value="data-&-privacity">
                Language
              </SplitViewTrigger>
              <SplitViewTrigger value="data-&-privacity">
                OAuth Connections
              </SplitViewTrigger>
              <SplitViewTrigger value="data-&-privacity">
                Manage Accounts
              </SplitViewTrigger>
            </div>
          </SplitViewSideBar>
          <SplitViewContent value="personal-info">asda</SplitViewContent>
          <SplitViewContent value="data-&-privacity">hola</SplitViewContent>
        </SplitView>
      </div>
    </LayoutNavigation>
  );
}
