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

export async function deleteStaticApp(project_id: string): Promise<void> {
  if (!DIGITALOCEAN_TOKEN) {
    throw new Error("Missing env var: DIGITALOCEAN_API_TOKEN")
  }

  try {
    const project = await prisma.project.findUnique({
      where: { id: project_id },
      select: { id: true, name: true, status: true, deployment_url: true },
    })

    const appName = sanitizeAppName(project!.name)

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
      await fetch(`${DO_API}/apps/${existingApp.id}`, {
        method: "DELETE",
        headers: DO_HEADERS,
      })

      await prisma.project.update({
        where: { id: project_id },
        data: {
          status: "DRAFT",
          deployment_url: null,
        },
      })
    }
  } catch (error) {}
}
