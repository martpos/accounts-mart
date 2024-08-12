"use client";

import clsx from "clsx";
import { ReactNode, useEffect, useState } from "react";
import { Button } from "../ui";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import { ArrowLeft } from "lucide-react";
import { createContext, useContext } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { H1 } from "../text";

interface Values {
  currentView: string | undefined;
  taps: string[];
  changeView(value: string | undefined): void;
  addTap(value: string | undefined): void;
  addContent(value: string | undefined): void;
  contents: string[];
  selectTap(): void;
  isSelectTap: boolean;
}

export const SplitViewContext = createContext<Values | null>(null);

export const SplitView = ({
  children,
  defaultValue,
}: {
  children: ReactNode;
  defaultValue?: string | undefined;
}) => {
  const sp = useSearchParams();
  const paramTap = sp.get("tap");
  const paramSelect = sp.get("s");
  const [currentView, setCurrentView] = useState<string | undefined>(
    paramTap ?? (paramSelect === "true" ? undefined : defaultValue)
  );
  const [taps, setTaps] = useState<string[]>([]);
  const [contents, setContents] = useState<string[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const { push } = useRouter();
  const [isSelectTap, setIsSelectTap] = useState(paramSelect === "true");

  useEffect(() => {
    if (defaultValue !== undefined) {
      setIsInitialized(true);
    }
  }, [defaultValue]);

  useEffect(() => {
    if (!isSelectTap) {
      push(`?s=false&tap=${encodeURIComponent(currentView ?? "")}`);
    }
    if (paramSelect === "true") {
      setCurrentView(undefined);
    }
    setIsSelectTap(paramSelect === "true");
  }, [currentView, push, isSelectTap, paramSelect]);

  const selectTap = () => {
    setIsSelectTap(true);
    push(`?s=true`);
    setCurrentView(undefined);
  };

  const changeView = (value: string | undefined) => {
    push(`?s=false&tap=${encodeURIComponent(value ?? "")}`);
    setCurrentView(value);
  };

  const addTap = (value: string | undefined) => {
    if (value && !taps.includes(value)) {
      setTaps([...taps, value]);
    }
  };

  const addContent = (value: string | undefined) => {
    if (value && !contents.includes(value)) {
      setContents([...contents, value]);
    }
  };

  return (
    <SplitViewContext.Provider
      value={{
        currentView,
        changeView,
        addTap,
        taps,
        addContent,
        contents,
        isSelectTap,
        selectTap,
      }}
    >
      <div className="flex justify-between gap-5 h-full w-full">
        {children}
        {isSelectTap &&
          isInitialized &&
          !contents.includes(currentView ?? "") && (
            <ScrollArea
              className={clsx("w-full py-3 h-full", {
                "max-lg:hidden": isSelectTap,
              })}
            >
              <div className="p-1 w-full h-full">
                <div className="block lg:hidden pb-5">
                  <button
                    onClick={() => {
                      selectTap();
                    }}
                    className="flex gap-1 text-sm items-center justify-start"
                  >
                    <ArrowLeft className="w-4 h-4 text-current" />
                    Back
                  </button>
                </div>
                Please select one of the views
              </div>
            </ScrollArea>
          )}
      </div>
    </SplitViewContext.Provider>
  );
};

export const useSplitView = () => {
  const context = useContext(SplitViewContext);
  if (!context) throw new Error("useSplitView must be used within a SplitView");
  return context;
};

export function SplitViewSideBar({ children }: { children?: ReactNode }) {
  const { currentView } = useSplitView();
  return (
    <ScrollArea
      className={clsx("py-3 h-full", {
        "max-lg:hidden min-w-[270px] text-wrap whitespace-pre-wrap break-words max-w-[270px] w-[270px]":
          currentView,
        "w-full lg:min-w-[270px] lg:w-[270px]": !currentView,
      })}
    >
      <div className="p-1 w-full space-y-1 h-full">{children}</div>
      <ScrollBar className="opacity-0 hover:opacity-0"></ScrollBar>
    </ScrollArea>
  );
}

export function SplitViewSBHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="w-full pb-5 flex justify-between gap-4 max-md:flex-col">
      <div className="flex w-[270px] break-words text-wrap whitespace-pre-wrap flex-col justify-start gap-2">
        <H1>{children}</H1>
      </div>
    </header>
  );
}

export function SplitViewTrigger({
  children,
  value,
  disabled,
}: {
  children?: string;
  value?: string;
  disabled?: boolean;
}) {
  const { currentView, changeView, addTap } = useSplitView();

  useEffect(() => {
    addTap(value);
  }, [addTap, value]);

  return (
    <Button
      disabled={disabled}
      onClick={() => changeView(value ?? "")}
      className={clsx(
        "mr-1 flex w-[265px] px-[10px] rounded-sm justify-start text-muted-foreground",
        {
          "text-current": value === currentView,
        }
      )}
      variant={value === currentView ? "secondary" : "ghost"}
    >
      {children}
    </Button>
  );
}

export function SplitViewContent({
  children,
  value,
}: {
  children?: ReactNode;
  value?: string;
}) {
  const { currentView, addContent, selectTap } = useSplitView();

  useEffect(() => {
    addContent(value);
  }, [addContent, value]);

  return (
    value === currentView && (
      <ScrollArea className="w-full py-3 h-full">
        <div className="p-1 w-full h-full">
          <div className="block lg:hidden pb-5">
            <button
              onClick={() => {
                selectTap();
              }}
              className="flex gap-1 text-sm items-center justify-start"
            >
              <ArrowLeft className="w-4 h-4 text-current" />
              Back
            </button>
          </div>
          {children}
        </div>
      </ScrollArea>
    )
  );
}

export function Example() {
  return (
    <SplitView defaultValue={undefined}>
      <SplitViewSideBar>
        <div className="flex flex-col gap-1">
          <SplitViewTrigger value="button">Button</SplitViewTrigger>
          <SplitViewTrigger value="hola">hola</SplitViewTrigger>
          <SplitViewTrigger value="node">node</SplitViewTrigger>
          <SplitViewTrigger value="jsj">js</SplitViewTrigger>
        </div>
      </SplitViewSideBar>
      <SplitViewContent value="button">button</SplitViewContent>
      <SplitViewContent value="hola">hola</SplitViewContent>
      <SplitViewContent value="node">node</SplitViewContent>
      <SplitViewContent value="js">js</SplitViewContent>
    </SplitView>
  );
}
