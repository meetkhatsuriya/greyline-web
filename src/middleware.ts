import { NextResponse, type NextRequest } from "next/server";

/**
 * Passes the visitor's country (from the hosting edge) to the browser in a
 * cookie, so prices can be shown in the local currency. Vercel, Cloudflare
 * and Netlify all add a country header; nothing else is stored.
 */
export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  if (req.cookies.get("gl_country")) return res;
  const country =
    req.headers.get("x-vercel-ip-country") ??
    req.headers.get("cf-ipcountry") ??
    req.headers.get("x-country-code") ??
    (() => {
      try {
        return JSON.parse(atob(req.headers.get("x-nf-geo") ?? "")).country?.code;
      } catch {
        return undefined;
      }
    })();
  if (country && /^[A-Z]{2}$/i.test(country) && country !== "XX") {
    res.cookies.set("gl_country", country.toUpperCase(), { path: "/", maxAge: 60 * 60 * 24 * 30, sameSite: "lax" });
  }
  return res;
}

export const config = {
  matcher: ["/((?!api|_next|portfolio|clients|brand|.*\\..*).*)"],
};
