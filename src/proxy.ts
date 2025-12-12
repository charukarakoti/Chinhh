import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isProtectedRoute = createRouteMatcher(["/dashboard/(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  const session = await auth(); // <-- IMPORTANT (your version returns a promise)

  if (isProtectedRoute(req)) {
    if (!session.userId) {
      return NextResponse.redirect(new URL("/sign-in", req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!_next|.*\\..*).*)",
    "/",
    "/(api|trpc)(.*)",
  ],
};
