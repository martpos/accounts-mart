import { getAccountService } from "@/services";
import { CreateAccessToken, decryptToken } from "@/utils";
import { NextResponse, NextRequest } from "next/server";

interface App {
  name: string;
  domain: string;
  secret_key_jwt: string;
  secret_key_app: string;
}

const apps: App[] = [
  {
    name: "Mart Pos",
    domain: "http://localhost:3001",
    secret_key_app: "65372b33ff4b4e97863da1638ee2db01",
    secret_key_jwt: "mart_pos_65372b33ff4b4e97863da1638ee2db01",
  },
];

export async function GET(request: NextRequest) {
  try {
    const secret_key_app = request.headers.get("secret_key_app");

    if (!secret_key_app) {
      return NextResponse.json({
        code: 409,
        message: "Not authorized",
        token: null,
        app: null,
      });
    }

    const appFound = apps.find((app) => app.secret_key_app === secret_key_app);

    if (!appFound) {
      return NextResponse.json({
        code: 404,
        message: "Not authorized",
        token: null,
        app: null,
      });
    }

    const data = await decryptToken();
    const account = await getAccountService();

    if (account && data) {
      const jwtCreated = await CreateAccessToken(
        {
          email: data?.email,
          id: data?.id,
          imagen: account?.image.url,
          name: account?.name,
        },
        appFound.secret_key_jwt
      );

      return NextResponse.json({
        code: 200,
        message: "Authorized",
        token: jwtCreated,
        app: appFound.domain,
      });
    }

    return NextResponse.json({
      code: 401,
      message: "An authentication error occurred",
      token: null,
      app: null,
    });
  } catch (error) {
    return NextResponse.json({
      code: 500,
      message: "Internal Server Error",
      token: null,
      app: null,
    });
  }
}
