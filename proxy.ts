import { NextResponse, type NextRequest } from "next/server";

// Dari is the default language and lives at clean URLs (/, /ideas).
// Pashto and English are prefixed (/ps, /en). Internally every page lives under app/[lang].
const PREFIXED = ["ps", "en"];
const DEFAULT = "fa";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  const isFile = /\.[a-z0-9]+$/i.test(pathname);

  if (PREFIXED.includes(first)) return NextResponse.next();

  if (first === DEFAULT) {
    if (isFile) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(DEFAULT.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (isFile) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|icon.png|apple-icon.png).*)"],
};
