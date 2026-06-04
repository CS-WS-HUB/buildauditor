import { authMiddleware } from "@clerk/nextjs";

export default authMiddleware({
  // Routes that are publicly accessible
  publicRoutes: [
    "/",
    "/legal/privacy",
    "/legal/terms",
    "/success",
    "/api/create-checkout", // Allow Stripe checkout creation
    "/api/generate-report", // Allow AI report generation
  ],
});

export const config = {
  matcher: [
    // Match all routes except static files and Next.js internals
    "/((?!.+\\.[\\w]+$|_next).*)",
    "/",
    "/(api|trpc)(.*)",
  ],
};
