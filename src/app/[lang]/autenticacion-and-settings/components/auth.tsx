"use client";

import { Button, H3, useSplitView } from "@/components";
import { useSession } from "@/contexts";

export function Auth() {
  const { session } = useSession();
  const { changeView } = useSplitView();

  return (
    <section className="flex flex-col gap-5 w-full">
      <H3 className="w-full border-b">Authenticated</H3>
      <div className="items-top flex flex-col gap-4">
        <div className="grid gap-1.5 leading-none">
          <label
            htmlFor="inventory"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Email
          </label>
          <p className="text-sm text-muted-foreground">
            {session?.email ?? "Loading..."}
          </p>
        </div>
        <div className="grid gap-1.5 leading-none">
          <label
            htmlFor="inventory"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Status
          </label>
          <p className="text-sm text-muted-foreground capitalize">
            {session?.status ?? "Loading..."}
          </p>
        </div>
        <div className="grid gap-1.5 leading-none">
          {session?.status === "pending" && (
            <Button
              onClick={() => {
                changeView("verify-account");
              }}
              className="w-fit"
            >
              Verify Account
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
