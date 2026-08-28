import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher(["/registries(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect({
      unauthenticatedUrl: new URL("/sign-in", req.url).toString(),
    });
  }
});

export const config = {
  // Excludes only paths Next actually serves statically. The extension-based
  // exclusion this used to have (matching anything that merely *looked*
  // static, like *.js or *.ico) skipped clerkMiddleware() for nonexistent
  // paths too — e.g. a missing favicon.ico — which still render the app's
  // /_not-found fallback (root layout, auth() included), so auth() found no
  // Clerk context and threw "can't detect middleware".
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
    "/(api|trpc)(.*)",
  ],
};
