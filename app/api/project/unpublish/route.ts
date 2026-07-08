// app/api/project/unpublish/route.ts

import prisma from "@/lib/prisma"

// import prisma from "@/lib/prisma"

const {
  DO_API,
  DIGITALOCEAN_TOKEN,
  DIGITALOCEAN_REGION,
  GITHUB_REPO,
  GITHUB_TOKEN,
  GITHUB_OWNER,
  DIGITALOCEAN_PROJECT_NAME,
} = process.env

const DO_HEADERS = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${process.env.DIGITALOCEAN_TOKEN}`,
}

function sanitizeAppName(slug: string): string {
  return slug
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[^a-z]+/, "")
    .replace(/[^a-z0-9]+$/, "")
    .slice(0, 32)
}

export async function DELETE(request: Request) {
  const { project_id } = await request.json()

  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: string, data: Record<string, any>) => {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ event, ...data })}\n\n`)
        )
      }

      try {
        // --- Step 1: Get project from DB ---
        send("status", { step: "db", message: "Fetching project..." })

        const project = await prisma.project.findUnique({
          where: { id: project_id },
          select: { id: true, name: true, status: true, deployment_url: true },
        })

        if (!project) {
          send("error", { message: "Project not found" })
          return
        }

        if (project.deployment_url === "") {
          send("error", { message: "Project is not currently published" })
          return
        }

        const appName = sanitizeAppName(project.name)

        // --- Step 2: Find the DO app ---
        send("status", {
          step: "do_find",
          message: "Looking up DigitalOcean app...",
        })

        const listRes = await fetch(`${DO_API}/apps`, { headers: DO_HEADERS })
        const listData = await listRes.json()

        if (!listRes.ok) {
          throw new Error(listData.message || "Failed to list DO apps")
        }

        const existingApp = (listData.apps as any[])?.find(
          (app) => app.spec?.name === appName
        )

        // --- Step 3: Delete the DO app ---
        if (existingApp) {
          send("status", {
            step: "do_delete",
            message: "Removing DigitalOcean deployment...",
          })

          const deleteRes = await fetch(`${DO_API}/apps/${existingApp.id}`, {
            method: "DELETE",
            headers: DO_HEADERS,
          })

          if (!deleteRes.ok) {
            const deleteData = await deleteRes.json().catch(() => ({}))
            throw new Error(deleteData.message || "Failed to delete DO app")
          }

          send("status", {
            step: "do_delete",
            message: "DigitalOcean deployment removed ✓",
          })
        } else {
          // App not found on DO — already deleted manually, just continue
          send("status", {
            step: "do_delete",
            message:
              "No active deployment found on DigitalOcean, continuing...",
          })
        }

        // --- Step 4: Update DB ---
        send("status", { step: "db", message: "Updating project status..." })

        await prisma.project.update({
          where: { id: project_id },
          data: {
            status: "UNPUBLISHED",
            deployment_url: null,
          },
        })

        // --- Done ---
        send("done", {
          message: "Project unpublished successfully ✓",
        })
      } catch (error: any) {
        console.error("[unpublish] error:", error)
        send("error", { message: error.message || "Unpublish failed" })
      } finally {
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  })
}
