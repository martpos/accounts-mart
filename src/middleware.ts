import { NextResponse, NextRequest } from "next/server";
import { decodeToken, decryptToken } from "./utils";
import { deleteCookie, setCookie } from "cookies-next";

let locales = ["es", "en"];
export let defaultLocale = "es";

function getLocale(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const u = pathname.length >= 2 ? pathname[1] : "e";
  const d = pathname.length >= 3 ? pathname[2] : "n";
  const split = u + d;

  const locale = locales.includes(split) ? split : defaultLocale;
  return locale;
}

function intlMiddleware(request: NextRequest) {
  const token = request.cookies.get("_Secure-mart-auth.session.token");
  const locale = getLocale(request);
  const { pathname } = request.nextUrl;
  const dataToken = decodeToken(token?.value ?? "");

  if (request.nextUrl.pathname === `/${locale}`) {
    return;
  }

  if (
    request.nextUrl.pathname !== `/${locale}/login` &&
    request.nextUrl.pathname !== `/${locale}/signup`
  ) {
    if (dataToken === null) {
      request.nextUrl.pathname = `/${locale}/login`;
      return NextResponse.redirect(request.nextUrl);
    }
  } else {
    if (dataToken !== null) {
      request.nextUrl.pathname = `/${locale}/account`;
      return NextResponse.redirect(request.nextUrl);
    }
  }

  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  request.nextUrl.pathname = `/${locale}`;
  return NextResponse.redirect(request.nextUrl);
}

export default function middleware(req: NextRequest) {
  const excludePattern = "^(/(" + locales.join("|") + "))?/admin/?.*?$";
  const publicPathnameRegex = RegExp(excludePattern, "i");
  const isPublicPage = !publicPathnameRegex.test(req.nextUrl.pathname);

  if (isPublicPage) {
    return intlMiddleware(req);
  }
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
