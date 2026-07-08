"use client"

import type { Theme, ThemeProps } from "@/types"
import { Block } from "@/types/block"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useSession } from "next-auth/react"
import { useState } from "react"
import { toast } from "sonner"
// import { api } from "@/lib/api/client";
// import type { User } from "@/lib/types";

type PublishPayload = {
  id: string
  title: string
  slug: string
  lastPublished: Date
  theme: Theme
  sheetId: null
  tree: object
}

type PublishStep = "github" | "do_create" | "do_deploy" | "db" | null

interface PublishStatus {
  step: PublishStep
  message: string
  phase?: string
  publicUrl?: string
  commitUrl?: string
}

export function useProjects() {
  const { data: session } = useSession()
  return useQuery({
    queryKey: ["project", session?.user?.id],
    enabled: !!session?.user?.id,
    queryFn: async () => {
      const response = await fetch(
        `/api/project/list?googleId=${session?.user?.id}`
      )
      if (!response.ok) {
        throw new Error("Network response was not ok")
      }
      return response.json()
    },
  })
}

export function useProject(id: string | undefined) {
  return useQuery({
    queryKey: ["project", id],
    enabled: !!id,
    queryFn: async () => {
      const response = await fetch(`/api/project/${id}`)
      if (!response.ok) {
        throw new Error("Network response was not ok")
      }
      return response.json()
    },
  })
}

export function useDraftProject() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({
      project_id,
      status,
      block,
    }: {
      project_id: string
      status: "DRAFT" | "PUBLISHED" | "UNPUBLISHED"
      block: Block[]
    }) => {
      const response = await fetch("/api/project/list", {
        method: "PATCH",
        body: JSON.stringify({
          project_id: project_id,
          status: status,
          blocks: block,
        }),
      })
      if (!response.ok) {
        throw new Error("Network response was not ok")
      }
      return response.json()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project"] }),
  })
}

export function useCreateProject() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: { name: string; theme: Theme }) => {
      const response = await fetch("/api/project/list", {
        method: "POST",
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        throw new Error("Network response was not ok")
      }
      return response.json()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project"] }),
  })
}

export function useUpdateProject() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: { name: string }) => {
      const response = await fetch("/api/project", {
        method: "PATCH",
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        throw new Error("Network response was not ok")
      }
      return response.json()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project"] }),
  })
}

export function useUpdateTheme() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({
      project_id,
      theme,
    }: {
      project_id: string
      theme: ThemeProps
    }) => {
      const response = await fetch("/api/project/theme", {
        method: "PATCH",
        body: JSON.stringify({
          project_id: project_id,
          theme,
        }),
      })
      if (!response.ok) {
        throw new Error("Network response was not ok")
      }
      return response.json()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project"] }),
  })
}

export function usePublishProject() {
  const qc = useQueryClient()
  const [status, setStatus] = useState<PublishStatus | null>(null)
  const [error, setError] = useState<string | null>(null)

  const onPublish = useMutation<void, Error, PublishPayload>({
    mutationFn: async (data) => {
      setError(null)
      setStatus(null)

      const toastId = toast.loading("Starting publish...")

      const res = await fetch("/api/project/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!res.ok || !res.body) {
        toast.error("Network response was not ok", { id: toastId })
        throw new Error("Network response was not ok")
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const lines = decoder.decode(value).split("\n")
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue

          const parsed = JSON.parse(line.slice(6))

          if (parsed.event === "error") {
            // toast.error(parsed.message, { id: toastId })
            toast.dismiss()
            throw new Error(parsed.message)
          }

          // if (parsed.event === "publish_error") {
          //   toast.error(parsed.message)
          // }

          if (parsed.event === "done") {
            setStatus({
              step: null,
              message: parsed.message,
              publicUrl: parsed.publicUrl,
            })
            toast.success("Project published successfully 🎉", {
              id: toastId,
              description: parsed.publicUrl,
              action: {
                label: "View live",
                onClick: () => window.open(parsed.publicUrl, "_blank"),
              },
            })
            return
          }
          if (parsed.event === "rollback_done") {
            setStatus({
              step: null,
              message: parsed.message,
            })
            toast.success("Publish rollback successfully 🎉", {
              id: toastId,
              position: "top-center",
            })
            return
          }

          // each step updates the same toast
          toast.loading(parsed.message, { id: toastId, position: "top-center" })
          setStatus(parsed)
        }
      }
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project"] }),
    onError: (err) => setError(err.message || "Failed to publish"),
  })

  return {
    onPublish,
    publishStatus: status,
    isPublishing: onPublish.isPending,
    error,
  }
}

export function useUnPublishProject() {
  const qc = useQueryClient()
  const [status, setStatus] = useState<{
    step: string
    message: string
  } | null>(null)

  const mutation = useMutation({
    mutationFn: async ({ project_id }: { project_id: string }) => {
      setStatus(null)

      const toastId = toast.loading("Starting unpublish...")

      const res = await fetch("/api/project/unpublish", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ project_id }),
      })

      if (!res.ok || !res.body) {
        toast.error("Network response was not ok", { id: toastId })
        throw new Error("Network response was not ok")
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const lines = decoder.decode(value).split("\n")
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue

          const parsed = JSON.parse(line.slice(6))

          if (parsed.event === "error") {
            toast.error(parsed.message, { id: toastId })
            throw new Error(parsed.message)
          }

          if (parsed.event === "done") {
            toast.success("Project unpublished ✓", { id: toastId })
            return
          }

          toast.loading(parsed.message, { id: toastId, position: "top-center" })
          setStatus(parsed)
        }
      }
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["project"] }),
    onError: (err) => toast.error(err.message || "Failed to unpublish"),
  })

  return {
    ...mutation,
    unpublishStatus: status,
    isUnpublishing: mutation.isPending,
  }
}

// export function useUnPublishProject() {
//   const qc = useQueryClient()
//   return useMutation({
//     mutationFn: async ({
//       project_id,
//     }: {
//       project_id: string
//       theme: ThemeProps
//     }) => {
//       const response = await fetch("/api/project/unpublish", {
//         method: "POST",
//         body: JSON.stringify({
//           project_id: project_id,
//         }),
//       })
//       if (!response.ok) {
//         throw new Error("Network response was not ok")
//       }
//       return response.json()
//     },
//     onSuccess: () => qc.invalidateQueries({ queryKey: ["project"] }),
//   })
// }
