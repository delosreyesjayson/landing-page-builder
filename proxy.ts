// proxy.ts  ← Next.js 16 renamed middleware.ts → proxy.ts
// Place this at the ROOT of your project (next to package.json).
// It protects routes by checking the session at the edge.

import { auth as middleware } from "@/auth"
import { NextResponse } from "next/server"

export default middleware((req) => {
  const isApiRoute = req.nextUrl.pathname.startsWith("/api")
  const isAuthRoute = req.nextUrl.pathname.startsWith("/api/auth")

  // allow auth routes to pass through
  if (isAuthRoute) return NextResponse.next()

  // protect all other API routes
  if (isApiRoute && !req.auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { nextUrl, auth: session } = req
  const isLoggedIn = !!session

  // Define which paths require authentication
  const protectedPaths = ["/builder", "/onboarding"]
  const isProtected = protectedPaths.some((path) =>
    nextUrl.pathname.startsWith(path)
  )

  // Redirect unauthenticated users away from protected routes
  if (isProtected && !isLoggedIn) {
    const loginUrl = new URL("/login", nextUrl.origin)
    loginUrl.searchParams.set("callbackUrl", nextUrl.pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Redirect already-logged-in users away from /login
  if (nextUrl.pathname === "/login" && isLoggedIn) {
    // const user = prisma.user.create({

    // })

    return NextResponse.redirect(new URL("/onboarding", nextUrl.origin))
  }

  return NextResponse.next()
})

// Run this proxy on all routes except static assets and Next.js internals
export const config = {
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico).*)"],
}
