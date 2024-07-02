"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Check,
  Languages,
  LogOut,
  Moon,
  Sun,
  SunMoon,
  User,
} from "lucide-react";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import { Button } from "..";
import { Avatar, AvatarImage } from "../ui/avatar";
import { useTheme } from "next-themes";
import { useAccount } from "@/contexts";
import { signOff } from "@/services";

export const not_picture_url =
  "https://res.cloudinary.com/jeffersoncloud/image/upload/v1709414821/avatars-mart/bbnqrcaithflzingndk8.svg";

export function ImagenUser() {
  const path = usePathname();
  const { lang }: any = useParams();
  const { replace } = useRouter();
  const { setTheme } = useTheme();
  const { account } = useAccount();

  function setLang(lang: "en" | "es") {
    return path.substring(0, 1) + lang + path.substring(3);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="focus:outline-none" asChild>
        <Avatar className="h-9 w-9 drop-shadow-2xl outline-neutral-500">
          <AvatarImage
            src={account?.image?.url ?? not_picture_url}
            alt="@martpos"
          />
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[200px]" align="end">
        <DropdownMenuLabel className="font-normal text-ellipsis overflow-hidden">
          {account?.email}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <SunMoon strokeWidth={1.5} className="mr-2 h-4 w-4" />
              Theme
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem
                  onClick={() => {
                    setTheme("dark");
                  }}
                >
                  <Moon strokeWidth={1.5} className="mr-2 h-4 w-4" />
                  <span>Dark</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    setTheme("light");
                  }}
                >
                  <Sun strokeWidth={1.5} className="mr-2 h-4 w-4" />
                  <span>Ligth</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <Languages strokeWidth={1.5} className="mr-2 h-4 w-4" />
              Language
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem
                  onClick={() => {
                    replace(setLang("es"));
                  }}
                >
                  <Check
                    className={`mr-2 h-4 w-4  ${
                      lang === "es" ? "opacity-100" : "opacity-0"
                    } `}
                  />
                  <span>Español</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    replace(setLang("en"));
                  }}
                >
                  <Check
                    className={`mr-2 h-4 w-4 ${
                      lang === "en" ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span>English</span>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={async () => {
            const data = await signOff();
            if (data.code === 200) {
              replace("/login");
            }
          }}
        >
          <LogOut strokeWidth={1.5} className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
