// src/lib/auth.js
// Auth.js v5 — compatible with Next.js 16 App Router
// Install: npm install next-auth@beta
import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import { findOrCreateUser } from "./lib/db/user"

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],

  session: {
    strategy: "jwt", // Use "database" if you add a DB adapter
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  pages: {
    signIn: "/login", // Your custom sign-in page
    error: "/login", // Redirect auth errors here too
  },

  callbacks: {
    async jwt({ token, account, profile }) {
      if (account?.provider === "google") {
        token.googleId = profile?.sub ?? undefined // string | undefined — matches JWT interface
        token.accessToken = account.access_token ?? undefined // string | undefined — matches JWT interface
      }
      return token
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.googleId ?? "" // googleId is string | undefined, fallback to ""
        // session.accessToken = token.accessToken // string | undefined — matches Session interface
      }
      return session
    },

    async signIn({ account, profile }) {
      if (account?.provider !== "google") return false
      if (!profile?.email || !profile?.email_verified) return false
      try {
        await findOrCreateUser({
          googleId: profile.sub as string,
          email: profile.email,
          name: profile.name as string,
          image: profile.picture as string | null,
        })

        return true // allow sign-in
      } catch (error) {
        console.error("[auth] findOrCreateUser failed:", error)
        return false // block sign-in on DB error
      }
      // return profile?.email_verified === true
    },
  },

  debug: process.env.NODE_ENV === "development",
})
