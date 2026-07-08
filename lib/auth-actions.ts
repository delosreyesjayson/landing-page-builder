// src/lib/auth-actions.ts
// All auth-related Server Actions live here.
// This file is ONLY ever executed on the server.

"use server"

import { signIn, signOut } from "@/auth"
import { isRedirectError } from "next/dist/client/components/redirect-error"

export async function handleSignOut({
  redirect,
  redirectTo,
}: {
  redirect?: boolean
  redirectTo?: string
}) {
  try {
    await signOut({ redirect: redirect, redirectTo: redirectTo })
  } catch (error) {
    if (isRedirectError(error)) throw error
    // console.error("Sign out error:", error)
  }
}

export async function handleSignIn() {
  // await signIn("google", { redirectTo: "/dashboard" })
  try {
    await signIn("google", { redirectTo: "/dashboard" })
  } catch (error) {
    if (isRedirectError(error)) throw error
    console.error("Sign in error:", error)
  }
}
