// hooks/useEditLock.ts

"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { HEARTBEAT_INTERVAL_MS } from "@/lib/lockConfig"
import { ProjectLock } from "@/types/lock"

export type LockState =
  | { status: "acquiring" }
  | { status: "locked" } // we own the lock
  | { status: "readonly"; lock: ProjectLock } // someone else owns it
  | { status: "lost" } // we had it, then lost it
  | { status: "error"; message: string }

export function useEditLock(project_id: string) {
  const [state, setState] = useState<LockState>({ status: "acquiring" })
  const heartbeatRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const stopHeartbeat = useCallback(() => {
    if (heartbeatRef.current) {
      clearInterval(heartbeatRef.current)
      heartbeatRef.current = null
    }
  }, [])

  // Explicit release — called by the "Release lock" button
  const release = useCallback(async () => {
    stopHeartbeat()
    await fetch("/api/lock/release", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ project_id }),
    })
  }, [project_id, stopHeartbeat])

  useEffect(() => {
    if (!project_id) return
    let cancelled = false

    async function acquire() {
      setState({ status: "acquiring" })

      try {
        const res = await fetch("/api/lock/acquire", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ project_id }),
        })

        if (cancelled) return
        const data = await res.json()

        if (res.ok && data.acquired) {
          setState({ status: "locked" })

          // Heartbeat every 60s to keep the lock alive
          heartbeatRef.current = setInterval(async () => {
            const hb = await fetch("/api/lock/heartbeat", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ project_id }),
            })

            if (!hb.ok) {
              // Heartbeat rejected — lock was taken by someone else
              stopHeartbeat()
              setState({ status: "lost" })
            }
          }, HEARTBEAT_INTERVAL_MS)
        } else if (res.status === 409) {
          // Read-only mode — show who is editing
          setState({ status: "readonly", lock: data.lock })
        } else {
          setState({
            status: "error",
            message: data.error ?? "Failed to acquire lock",
          })
        }
      } catch (err) {
        if (!cancelled) {
          setState({ status: "error", message: String(err) })
        }
      }
    }

    acquire()

    // Release on tab close / refresh (best-effort via sendBeacon)
    const handleUnload = () => {
      stopHeartbeat()
      navigator.sendBeacon("/api/lock/release", JSON.stringify({ project_id }))
    }
    window.addEventListener("beforeunload", handleUnload)

    return () => {
      cancelled = true
      stopHeartbeat()
      window.removeEventListener("beforeunload", handleUnload)
      // Release on component unmount (navigate away within the app)
      fetch("/api/lock/release", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ project_id }),
      })
    }
  }, [project_id, stopHeartbeat])

  const canEdit = state.status === "locked"

  return { state, canEdit, release }
}
