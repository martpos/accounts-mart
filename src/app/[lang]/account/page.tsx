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
import { PersonalInfo } from "./components/personal-info";
import { DataPrivacity } from "./components";

export const metadata: Metadata = {
  title: "Mart Account",
};

export default function PageAccount() {
  return (
    <LayoutNavigation>
      <div className="flex flex-col w-full h-full">
        <SplitView defaultValue="personal-info">
          <SplitViewSideBar>
            <SplitViewSBHeader>Account</SplitViewSBHeader>
            <SplitViewTrigger value="personal-info">
              Personal Info
            </SplitViewTrigger>
            <SplitViewTrigger value="data-&-privacity">
              Data & Privacity
            </SplitViewTrigger>
          </SplitViewSideBar>
          <SplitViewContent value="personal-info">
            <PersonalInfo />
          </SplitViewContent>
          <SplitViewContent value="data-&-privacity">
            <DataPrivacity />
          </SplitViewContent>
        </SplitView>
      </div>
    </LayoutNavigation>
  );
}
