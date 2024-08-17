import { getAccountService } from "@/services";
import { CreateAccessTokenForMapps, decodeToken } from "@/utils";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const token = cookies().get("_Secure-mart-auth.session.token");
  const dataToken = decodeToken(token?.value ?? "");
  const account = await getAccountService("User");
  const COOKIE_DOMAIN = process.env.COOKIE_DOMAIN;
  const expirationDate = new Date();
  expirationDate.setDate(expirationDate.getDate() + 15);

  if (token && account && dataToken && process.env.MART_AUTHORIZATION_TOKEN) {
    const accessToken = await CreateAccessTokenForMapps(
      {
        email: dataToken?.email,
        id: dataToken?.id,
        name: `${account?.name} ${account?.last_name}`,
        image: account?.image.url,
      },
      process.env.MART_AUTHORIZATION_TOKEN
    );
    cookies().set("mart-auth.session-token", accessToken!, {
      domain: COOKIE_DOMAIN ?? ".mart.lat",
      expires: expirationDate,
    });
    return NextResponse.json("success");
  }
  return NextResponse.json("Unauthorized");
}
