import { ReactNode } from "react";

export function LayoutCenter({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full items-center justify-center h-screen">
      <div className="flex flex-col items-center gap-4">{children}</div>
    </div>
  );
}
