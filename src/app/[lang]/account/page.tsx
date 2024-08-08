import {
  H1,
  LayoutNavigation,
  SplitView,
  SplitViewContent,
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
            <div className="flex flex-col gap-1">
              <header className="w-full py-10 flex justify-between gap-4 max-md:flex-col">
                <div className="flex flex-col justify-start gap-2">
                  <H1>Account</H1>
                </div>
              </header>
              <SplitViewTrigger value="personal-info">
                Personal Info
              </SplitViewTrigger>
              <SplitViewTrigger value="data-&-privacity">
                Data & Privacity
              </SplitViewTrigger>
            </div>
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
