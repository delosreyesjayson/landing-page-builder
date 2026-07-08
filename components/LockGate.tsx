// components/LockGate.tsx
"use client"

import { useEditLock } from "@/hooks/useEditLock"
import { Loader2, Lock, AlertTriangle, Pencil } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "./ui/button"

interface LockGateProps {
  children: React.ReactNode
}

export function LockGate({ children }: LockGateProps) {
  const { id: project_id } = useParams<{ id: string }>()
  const { state, canEdit, release } = useEditLock(project_id)
  const router = useRouter()
  const [releasing, setReleasing] = useState(false)

  // ── Acquiring ───────────────────────────────────────────────────────────────
  if (state.status === "acquiring") {
    return (
      <div className="flex h-screen items-center justify-center gap-3 text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin" />
        <span>Opening editor…</span>
      </div>
    )
  }

  // ── Read-only: locked by another user ───────────────────────────────────────
  if (state.status === "readonly") {
    const { lock } = state
    const since = new Date(lock.lockedAt).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })

    return (
      <div className="flex h-full flex-col overflow-hidden">
        {/* Read-only banner */}
        <div className="flex items-center gap-3 border-b border-amber-200 bg-amber-50 px-4 py-3">
          <Lock className="h-4 w-4 shrink-0 text-amber-600" />
          <p className="text-sm text-amber-800">
            <span className="font-semibold">{lock.user.name}</span> (
            {lock.user.email}) is editing this project since {since}. You are
            viewing in <span className="font-semibold">read-only mode</span>.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="ml-auto shrink-0 rounded-md border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-amber-700 hover:bg-amber-50"
          >
            Check again
          </button>
        </div>

        {/* Render children but disable all interactions */}
        <div className="pointer-events-none flex-1 overflow-hidden opacity-60 select-none">
          {children}
        </div>
      </div>
    )
  }

  // ── Lock lost mid-session ───────────────────────────────────────────────────
  if (state.status === "lost") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
          <AlertTriangle className="h-7 w-7 text-red-600" />
        </div>
        <div>
          <h2 className="text-lg font-semibold">Editing session expired</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Your lock expired and another user may have taken over. Reload to
            try re-acquiring the lock.
          </p>
        </div>
        <button
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          onClick={() => window.location.reload()}
        >
          Reload
        </button>
      </div>
    )
  }

  // ── Error ───────────────────────────────────────────────────────────────────
  if (state.status === "error") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 p-8 text-center">
        <AlertTriangle className="h-7 w-7 text-destructive" />
        <p className="text-sm text-muted-foreground">{state.message}</p>
        <button
          className="text-sm text-primary underline"
          onClick={() => window.location.reload()}
        >
          Try again
        </button>
      </div>
    )
  }

  // ── Locked by us — full editor with release button ──────────────────────────
  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* Lock owner banner */}
      <div className="flex items-center gap-2 border-b border-green-200 bg-green-50 px-4 py-2">
        <Pencil className="h-3.5 w-3.5 text-green-600" />
        <p className="text-xs font-medium text-green-700">
          You are editing this project
        </p>
        <Button
          variant="outline"
          onClick={async () => {
            setReleasing(true)
            await release()
            router.push("/onboarding")
          }}
          disabled={releasing}
          className="ml-auto rounded-md border border-green-300 bg-white px-3 py-1 text-xs font-medium text-green-700 hover:bg-green-50"
        >
          {releasing ? (
            <>
              {/* <Loader2 className="h-3 w-3 animate-spin" /> */}
              Releasing…
            </>
          ) : (
            "Release lock"
          )}
        </Button>
      </div>

      <div className="flex-1 overflow-hidden">{children}</div>
    </div>
  )
}
