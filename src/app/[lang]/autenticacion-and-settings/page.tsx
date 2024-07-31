import {
  H1,
  LayoutNavigation,
  SplitView,
  SplitViewContent,
  SplitViewSideBar,
  SplitViewTrigger,
} from "@/components";
import { Metadata } from "next";
import { VerifyAccount } from "./components";

export const metadata: Metadata = {
  title: "Mart Authentication & Settings",
  description:
    "Manage authentication and account settings for your personal account on Mart. Securely handle credentials, account settings, and preferences conveniently.",
};

export default function page() {
  return (
    <LayoutNavigation>
      <div className="flex flex-col w-full h-full">
        <SplitView defaultValue="auth">
          <SplitViewSideBar>
            <div className="flex flex-col gap-1">
              <header className="w-full py-10 flex justify-between gap-4 max-md:flex-col">
                <div className="flex flex-col justify-start gap-2">
                  <H1 className="break-words w-[250px]">Auth & Settings</H1>
                </div>
              </header>
              <SplitViewTrigger value="auth">Authenticated</SplitViewTrigger>
              <SplitViewTrigger value="privacity">
                Change Password
              </SplitViewTrigger>
              <SplitViewTrigger value="verify-account">
                Verify Account
              </SplitViewTrigger>
              <SplitViewTrigger value="privacity">Apacence</SplitViewTrigger>
              <SplitViewTrigger value="privacity">Language</SplitViewTrigger>
              <SplitViewTrigger value="privacity">
                OAuth Connections
              </SplitViewTrigger>
              <SplitViewTrigger value="privacity">
                Manage Accounts
              </SplitViewTrigger>
            </div>
          </SplitViewSideBar>
          <SplitViewContent value="auth">asda</SplitViewContent>
          <SplitViewContent value="privacity">hola</SplitViewContent>
          <SplitViewContent value="verify-account">
            <VerifyAccount />
          </SplitViewContent>
        </SplitView>
      </div>
    </LayoutNavigation>
  );
}
