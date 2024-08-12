import {
  H1,
  LayoutNavigation,
  SplitView,
  SplitViewContent,
  SplitViewSBHeader,
  SplitViewSideBar,
  SplitViewTrigger,
} from "@/components";
import { Metadata } from "next";
import { VerifyAccount } from "./components";
import { Auth } from "./components/auth";

export const metadata: Metadata = {
  title: "Mart Authentication & Settings",
  description:
    "Manage authentication and account settings for your personal account on Mart. Securely handle credentials, account settings, and preferences conveniently.",
};

export default function page() {
  return (
    <LayoutNavigation>
      <div className="flex flex-col w-full h-full">
        <SplitView defaultValue="authenticated">
          <SplitViewSideBar>
            <SplitViewSBHeader>Auth & Settings</SplitViewSBHeader>
            <SplitViewTrigger value="authenticated">
              Authenticated
            </SplitViewTrigger>
            <SplitViewTrigger value="verify-account">
              Verify Account
            </SplitViewTrigger>
            <SplitViewTrigger disabled value="change-password">
              Change Password
            </SplitViewTrigger>
            <SplitViewTrigger disabled value="oauth-connections">
              OAuth Connections
            </SplitViewTrigger>
            <SplitViewTrigger disabled value="manage-accounts">
              Manage Accounts
            </SplitViewTrigger>
          </SplitViewSideBar>
          <SplitViewContent value="authenticated">
            <Auth />
          </SplitViewContent>
          <SplitViewContent value="verify-account">
            <VerifyAccount />
          </SplitViewContent>
        </SplitView>
      </div>
    </LayoutNavigation>
  );
}
