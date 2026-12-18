import { createHash } from "node:crypto";
import { jwtVerify } from "jose";
import { NextResponse, type NextRequest } from "next/server";

// Payload signs its auth JWT with this key derived from PAYLOAD_SECRET.
const signingKey = new TextEncoder().encode(
  createHash("sha256")
    .update(process.env.PAYLOAD_SECRET || "")
    .digest("hex")
    .slice(0, 32),
);

async function isCmsUser(request: NextRequest) {
  const token = request.cookies.get("payload-token")?.value;
  if (!token || !process.env.PAYLOAD_SECRET) return false;
  try {
    const { payload } = await jwtVerify(token, signingKey);
    return payload.collection === "users";
  } catch {
    return false;
  }
}

export async function proxy(request: NextRequest) {
  if (process.env.UNDER_CONSTRUCTION !== "true") return NextResponse.next();
  if (await isCmsUser(request)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/under-construction", request.url));
}

export const config = {
  matcher: ["/((?!admin|api|_next|under-construction|.*\\..*).*)"],
};
