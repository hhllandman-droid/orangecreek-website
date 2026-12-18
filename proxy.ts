import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (process.env.UNDER_CONSTRUCTION !== "true") return NextResponse.next();
  return NextResponse.rewrite(new URL("/under-construction", request.url));
}

export const config = {
  matcher: ["/((?!admin|api|_next|under-construction|.*\\..*).*)"],
};
