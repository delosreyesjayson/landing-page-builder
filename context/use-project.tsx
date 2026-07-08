"use client"

import { Block } from "@/types/block"
import { useSession } from "next-auth/react"
import { useState, useEffect } from "react"

// ---------------------------------------------------------------------------
// Types
// Local ProjectWithDetails — replace with the shared type from projectQueries
// once it's updated to use the new Block type.
// ---------------------------------------------------------------------------

type ProjectWithDetails = {
  name: string
  projectLock?: {
    user: {
      id: string
      name: string
      email: string
    }
  } | null
  projectBlock: Block[]
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useProject(id?: string) {
  const [project, setProject] = useState<ProjectWithDetails | null>(null)
  const [projects, setProjects] = useState<ProjectWithDetails[] | null>(null)
  const [loading, setLoading] = useState(!!id)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(
    id ? null : "No project ID provided"
  )

  const { data: session } = useSession()

  useEffect(() => {
    async function getAllProjects() {
      try {
        const res = await fetch(
          `/api/project/list?googleId=${session?.user?.id}`
        )
        if (!res.ok) {
          const errData = await res
            .json()
            .catch(() => ({ error: "Server error" }))
          throw new Error(errData.error || `HTTP ${res.status}`)
        }
        const data: ProjectWithDetails[] = await res.json()
        setProjects(data)
      } catch (error) {
        console.error(error)
      }
    }
    if (session) {
      getAllProjects()
    }
  }, [session])

  useEffect(() => {
    if (!id) {
      return
    }

    let cancelled = false

    async function fetchProject() {
      setLoading(true)
      setError(null)

      try {
        const res = await fetch(`/api/project/${id}`)

        if (!res.ok) {
          const errData = await res
            .json()
            .catch(() => ({ error: "Server error" }))
          throw new Error(errData.error || `HTTP ${res.status}`)
        }

        const data: ProjectWithDetails = await res.json()
        if (!cancelled) setProject(data)
      } catch (err) {
        if (!cancelled) {
          setError((err as Error).message)
          setProject(null)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchProject()

    return () => {
      cancelled = true
    }
  }, [id])

  async function saveDraft(blocks: Block[]) {
    if (!id) return

    setSaving(true)
    setError(null)

    try {
      const res = await fetch(`/api/project/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: blocks }),
      })

      if (!res.ok) {
        const errData = await res
          .json()
          .catch(() => ({ error: "Server error" }))
        throw new Error(errData.error || `HTTP ${res.status}`)
      }
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setSaving(false)
    }
  }

  return { project, projects, loading, saving, error, saveDraft }
}
