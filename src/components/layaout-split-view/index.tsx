"use client";

import clsx from "clsx";
import { ChevronLeft } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { H1 } from "../text";
import { Button, Skeleton } from "../ui";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";

interface Values {
  currentView: string | undefined;
  taps: Taps[];
  changeView(value: string | undefined): void;
  addTap: (value: string | undefined, label: string | undefined) => void;
  addContent(value: string | undefined): void;
  contents: string[];
  selectTap(): void;
  isInitialized: boolean;
}

interface SplitViewProps {
  children: ReactNode;
  defaultValue?: string | undefined;
}

interface Taps {
  value: string;
  label: string;
}

export const SplitViewContext = createContext<Values | null>(null);

export const SplitView = ({ children, defaultValue }: SplitViewProps) => {
  const sp = useSearchParams();
  const paramTap = sp.get("tap");
  const paramSelect = sp.get("s");
  const [currentView, setCurrentView] = useState<string | undefined>(
    paramTap ?? (paramSelect === "true" ? undefined : defaultValue)
  );
  const [taps, setTaps] = useState<Taps[]>([]);
  const [contents, setContents] = useState<string[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const { push } = useRouter();

  useEffect(() => {
    if (defaultValue !== undefined) {
      setIsInitialized(true);
    }
  }, [defaultValue]);

  useEffect(() => {
    push(`?tap=${encodeURIComponent(currentView ?? "")}`);
    if (paramSelect === "true") {
      setCurrentView(undefined);
    }
  }, [currentView, push, paramSelect]);

  const selectTap = () => {
    setCurrentView(undefined);
  };

  const changeView = (value: string | undefined) => {
    push(`?tap=${encodeURIComponent(value ?? "")}`);
    setCurrentView(value);
  };

  const addTap = (value: string | undefined, label: string | undefined) => {
    if (value && !taps.some((tap) => tap.value === value)) {
      setTaps([...taps, { value, label: label ?? "" }]);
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
        isInitialized,
        changeView,
        addTap,
        taps,
        addContent,
        contents,
        selectTap,
      }}
    >
      <div className="flex justify-between gap-5 h-full w-full">
        {children}
        {isInitialized && !contents.includes(currentView ?? "") && (
          <ScrollArea
            className={clsx("w-full max-lg:hidden py-3 h-full", {
              "max-lg:hidden": currentView,
            })}
          >
            <div className="w-full text-muted-foreground text-sm h-[400px] flex-col gap-1 flex items-center justify-center">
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
      <div className="flex min-w-[270px] break-words text-wrap whitespace-pre-wrap flex-col justify-start gap-2">
        <H1>{children}</H1>
      </div>
    </header>
  );
}

export function SplitViewTrigger({
  children,
  value = "tap",
  disabled,
}: {
  children?: string;
  value?: string;
  disabled?: boolean;
}) {
  const { currentView, changeView, addTap } = useSplitView();

  useEffect(() => {
    if (value) {
      addTap(value, children);
    }
  }, [addTap, value, children]);

  return (
    <Button
      disabled={disabled}
      onClick={() => changeView(value ?? "")}
      className={clsx(
        "mr-1 flex w-full lg:w-[265px] px-[10px] rounded-sm justify-start text-muted-foreground",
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
  const { currentView, addContent, selectTap, taps } = useSplitView();

  const tap = taps.find((t) => t.value === currentView)?.label;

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
              className="flex cursor-pointer text-muted-foreground hover:text-current active:text-current text-sm items-center justify-start"
            >
              <ChevronLeft className="w-4 h-4 text-current" />
              Back
            </button>
            {tap && <H1>{tap}</H1>}
            {!tap && (
              <Skeleton className="w-fit text-4xl font-extrabold tracking-tight md:text-5xl h-fit">
                {currentView}
              </Skeleton>
            )}
          </div>
          {children}
        </div>
      </ScrollArea>
    )
  );
}
