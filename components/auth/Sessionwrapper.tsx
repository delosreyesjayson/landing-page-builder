// src/components/SessionWrapper.tsx
// A thin "use client" boundary so the root layout (a Server Component)
// can safely render SessionProvider without becoming a client component.

"use client"

import { SessionProvider } from "next-auth/react"

export default function SessionWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  return <SessionProvider>{children}</SessionProvider>
}
