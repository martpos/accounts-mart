/**
 * v0 by Vercel.
 * @see https://v0.dev/t/LcB4tguKGjw
 * Documentation: https://v0.dev/docs#integrating-generated-code-into-your-nextjs-app
 */
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components";

interface Card {
  title: string;
  description: string;
  logo?: string;
  status?: boolean;
}

export function CardApp({ title, description, logo, status = true }: Card) {
  return (
    <Card className="w-full flex flex-col justify-between shadow-none md:max-w-xs p-3 gap-4">
      <div className="flex items-start gap-3">
        <div className="bg-primary rounded-md min-w-[70px] w-[70px] h-[70px] p-3 flex items-center justify-center">
          <Logo inverse size={45} />
        </div>
        <div className="grid">
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <Button disabled={!status}>{status ? "Open" : "Soon"}</Button>
    </Card>
  );
}

function AppWindowIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M10 4v4" />
      <path d="M2 8h20" />
      <path d="M6 4v4" />
    </svg>
  );
}
