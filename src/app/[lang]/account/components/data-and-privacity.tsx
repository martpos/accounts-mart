import { Button, H3 } from "@/components";
import { Checkbox } from "@radix-ui/react-checkbox";

export function DataPrivacity() {
  return (
    <article className="pb-5 flex flex-col gap-5 w-full md:max-w-[700px]">
      <section className="flex flex-col gap-5 w-full">
        <H3 className="w-full border-b">Privacy</H3>
        <div className="items-top flex space-x-2">
          <Checkbox disabled checked id="inventory" />
          <div className="grid gap-1.5 leading-none">
            <label
              htmlFor="inventory"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Account Private
            </label>
            <p className="text-sm text-muted-foreground">
              As long as your account is private, no one will be able to see
              your account data.
            </p>
          </div>
        </div>
      </section>
      <section className="flex flex-col gap-5 w-full">
        <H3 className="w-full border-b">Export Data</H3>
        <div>
          <p className="text-sm text-muted-foreground">
            Export all the information of this inventory in json or excel tables
          </p>
          <Button disabled className="w-fit border" variant="secondary">
            Export
          </Button>
        </div>
      </section>
      <section className="flex flex-col gap-5 w-full">
        <H3 className="w-full border-b text-red-500">Delete Account</H3>
        <div>
          <p className="text-sm text-muted-foreground">
            Continue with caution, any action taken here is totally permanent,
            if you delete your account you will not be able to recover it again
          </p>
          <Button disabled className="w-fit" variant="destructive">
            Start deleting my account
          </Button>
        </div>
      </section>
    </article>
  );
}
