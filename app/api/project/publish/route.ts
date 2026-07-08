import { NextResponse } from "next/server"
import { Octokit } from "@octokit/rest"
import prisma from "@/lib/prisma"
import { Block } from "@/types/block"
import { createSubmissionsSheet } from "@/lib/google/sheets"
import { deleteStaticApp } from "@/lib/digitalocean"
import { getGoogleAuth } from "@/lib/google/google"
import { google } from "googleapis"
import { sleep } from "@/lib/sleep"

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
  Authorization: `Bearer ${DIGITALOCEAN_TOKEN}`,
  "Content-Type": "application/json",
}

const octokit = new Octokit({
  auth: GITHUB_TOKEN,
})

// function extractFormFields(project: { blocks: Block[] }): string[] {
//   const blocks = project.blocks as Block[] // your schema's JSON blocks column
//   const leadForm = blocksblocks.find((b) => b.block_type === "lead_form")

//   // e.g. leadForm.config.fields = ["name", "email", "phone"]
//   return (leadForm?.content.fields ?? ["Name", "Email"]).map(
//     (f) => f.charAt(0).toUpperCase() + f.slice(1)
//   )
// }

function sanitizeAppName(slug: string): string {
  return slug
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-") // replace invalid chars with hyphens
    .replace(/-+/g, "-") // collapse multiple hyphens
    .replace(/^[^a-z]+/, "") // must start with a letter
    .replace(/[^a-z0-9]+$/, "") // must end with letter or number
    .slice(0, 32) // max 32 chars
}

function buildAppSpec(slug: string, branchName: string) {
  const appName = sanitizeAppName(`${slug}`)

  return {
    name: appName,
    region: DIGITALOCEAN_REGION ?? "nyc",
    static_sites: [
      {
        github: {
          repo: `${GITHUB_OWNER}/${GITHUB_REPO}`,
          branch: branchName,
          deploy_on_push: true,
        },
        name: sanitizeAppName(slug),
        build_command: "npm install && npm run build",
        output_dir: "out",
        environment_slug: "node-js",
        envs: [
          {
            key: "NEXT_PUBLIC_DO_FUNCTION_ENDPOINT",
            value: process.env.NEXT_PUBLIC_DO_FUNCTION_ENDPOINT ?? "",
            scope: "BUILD_TIME",
          },
        ],
      },
    ],
  }
}

async function rollback({
  project_id,
  gsheetId,
  appId,
}: {
  project_id: string
  gsheetId: string | null
  appId: string | null
}) {
  const results = await Promise.allSettled([
    // Revert project record
    prisma.project.update({
      where: { id: project_id },
      data: {
        status: "DRAFT",
        google_sheet_id: null,
        deployment_url: null,
      },
    }),

    // Delete Google Sheet if it was created
    gsheetId
      ? (async () => {
          const auth = await getGoogleAuth()
          const drive = google.drive({ version: "v3", auth })
          await drive.files.delete({ fileId: gsheetId })
          await prisma.project.update({
            where: { id: project_id },
            data: {
              google_sheet_id: null,
            },
          })
        })()
      : Promise.resolve(),

    // Delete static app on DigitalOcean if it was created
    appId ? deleteStaticApp(project_id) : Promise.resolve(),
  ])

  // Log any rollback failures without throwing
  results.forEach((result, i) => {
    if (result.status === "rejected") {
      const labels = ["prisma revert", "sheet delete", "static app delete"]
      console.error(`Rollback failed [${labels[i]}]:`, result.reason)
    }
  })
}

export async function POST(request: Request) {
  const { project_id, id, title, slug, theme, tree, sheetId } =
    await request.json()
  let appId: string
  let gsheetId: string | null = null
  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: string, data: Record<string, any>) => {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ event, ...data })}\n\n`)
        )
      }

      try {
        send("status", {
          step: "google_create",
          message: "Creating Google Sheet",
        })

        const project = await prisma.project.findUnique({
          where: { id: project_id },
        })

        if (!project?.google_sheet_id) {
          const formFields = ["name", "email", "phone", "state", "message"] // see note below

          const _sheetId = await createSubmissionsSheet({
            projectName: slug,
            formFields,
          })

          gsheetId = _sheetId

          await prisma.project.update({
            where: { id: project_id },
            data: { google_sheet_id: _sheetId },
          })
        } else {
          gsheetId = project?.google_sheet_id
        }

        // --- Step 1: GitHub ---
        send("status", { step: "github", message: "Deploying to GitHub..." })

        const branchName = slug
        const mainBranch = "main"
        const filePath = "project.json"
        const projectData = {
          id,
          title,
          slug,
          lastPublished: new Date().toISOString(),
          theme,
          sheetId: gsheetId,
          tree,
        }
        const jsonContent = JSON.stringify(projectData, null, 2)

        const { data: mainRef } = await octokit.rest.git.getRef({
          owner: GITHUB_OWNER!,
          repo: GITHUB_REPO!,
          ref: `heads/${mainBranch}`,
        })

        try {
          await octokit.rest.git.getRef({
            owner: GITHUB_OWNER!,
            repo: GITHUB_REPO!,
            ref: `heads/${branchName}`,
          })
        } catch {
          await octokit.rest.git.createRef({
            owner: GITHUB_OWNER!,
            repo: GITHUB_REPO!,
            ref: `refs/heads/${branchName}`,
            sha: mainRef.object.sha,
          })
        }

        let fileSha: string | undefined
        try {
          const { data } = await octokit.rest.repos.getContent({
            owner: GITHUB_OWNER!,
            repo: GITHUB_REPO!,
            ref: branchName,
            path: filePath,
          })
          if ("sha" in data) fileSha = data.sha
        } catch {}

        const { data: commitData } =
          await octokit.rest.repos.createOrUpdateFileContents({
            owner: GITHUB_OWNER!,
            repo: GITHUB_REPO!,
            branch: branchName,
            path: filePath,
            message: `Update project ${slug} — publish`,
            content: Buffer.from(jsonContent).toString("base64"),
            sha: fileSha,
          })

        send("status", {
          step: "github",
          message: "GitHub commit pushed ✓",
          commitUrl: commitData.commit.html_url,
        })

        // --- Step 2: DigitalOcean create/update ---
        send("status", {
          step: "do_create",
          message: "Creating DigitalOcean app...",
        })

        const doProjectRes = await fetch(`${DO_API}/projects`, {
          headers: DO_HEADERS,
        })
        const doProjectData = await doProjectRes.json()
        const doProject = (doProjectData.projects as any[])?.find(
          (p) =>
            p.name.toLowerCase() === DIGITALOCEAN_PROJECT_NAME!.toLowerCase()
        )
        if (!doProject) {
          throw new Error(`DO project "${DIGITALOCEAN_PROJECT_NAME}" not found`)
        }

        const listRes = await fetch(`${DO_API}/apps`, { headers: DO_HEADERS })
        const listData = await listRes.json()
        const existingApp = listData.apps?.find(
          (app: any) => app.spec?.name === sanitizeAppName(`${slug}`)
        )

        let publicUrl: string

        if (existingApp) {
          const updateRes = await fetch(`${DO_API}/apps/${existingApp.id}`, {
            method: "PUT",
            headers: DO_HEADERS,
            body: JSON.stringify({ spec: buildAppSpec(slug, branchName) }),
          })
          const updateData = await updateRes.json()
          if (!updateRes.ok)
            throw new Error(updateData.message || "Failed to update DO app")
          appId = existingApp.id
          publicUrl =
            existingApp.live_url ??
            `https://${sanitizeAppName(`${slug}`)}.ondigitalocean.app`
          send("status", {
            step: "do_create",
            message: "DigitalOcean app updated ✓",
          })
        } else {
          const createRes = await fetch(`${DO_API}/apps`, {
            method: "POST",
            headers: DO_HEADERS,
            body: JSON.stringify({ spec: buildAppSpec(slug, branchName) }),
          })
          const createData = await createRes.json()
          if (!createRes.ok)
            throw new Error(createData.message || "Failed to create DO app")
          appId = createData.app.id
          publicUrl =
            createData.app.live_url ??
            `https://${sanitizeAppName(`${slug}`)}.ondigitalocean.app`
          send("status", {
            step: "do_create",
            message: "DigitalOcean app created ✓",
          })
        }

        send("status", {
          step: "do_create",
          message: "Assigning to project...",
        })
        await fetch(`${DO_API}/projects/${doProject.id}/resources`, {
          method: "POST",
          headers: DO_HEADERS,
          body: JSON.stringify({ resources: [`do:app:${appId}`] }),
        })
        send("status", {
          step: "do_create",
          message: `Assigned to project "${doProject.name}" ✓`,
        })

        // --- Step 3: Poll deployment status ---
        send("status", {
          step: "do_deploy",
          message: "Building and deploying...",
        })

        const pollDeployment = async () => {
          for (let i = 0; i < 60; i++) {
            // max ~5 min
            await new Promise((r) => setTimeout(r, 5000)) // poll every 5s

            const depRes = await fetch(
              `${DO_API}/apps/${appId}/deployments?per_page=1`,
              {
                headers: DO_HEADERS,
              }
            )
            const depData = await depRes.json()
            const deployment = depData.deployments?.[0]
            if (!deployment) {
              return NextResponse.json({ phase: "UNKNOWN" })
            }

            const phase = deployment.phase // BUILDING, DEPLOYING, ACTIVE, ERROR
            send("status", {
              step: "do_deploy",
              message: `Deployment: ${phase}`,
              phase,
            })

            // console.log("depData:", phase) // 👈 log the full error

            if (phase === "ACTIVE") {
              // Fetch final live_url
              const appRes = await fetch(`${DO_API}/apps/${appId}`, {
                headers: DO_HEADERS,
              })
              const appData = await appRes.json()
              publicUrl = appData.app?.live_url ?? publicUrl
              return
            }
            if (phase === "ERROR")
              throw new Error("DigitalOcean deployment failed")
          }
          throw new Error("Deployment timed out")
        }

        await pollDeployment()

        // --- Step 3: Save DB ---
        send("status", { step: "db", message: "Finalizing..." })

        const mappedPublish = tree.children.map(
          ({ block_type, content, position }: any) => ({
            block_type,
            content,
            position,
            project_id,
          })
        )

        await prisma.$transaction(async (tx) => {
          await tx.project.update({
            where: { id: project_id },
            data: { status: "PUBLISHED", deployment_url: publicUrl },
          })
          await tx.projectBlock.deleteMany({ where: { project_id } })
          await tx.projectBlock.createMany({
            data: mappedPublish.map((block: Block) => ({
              ...block,
              project_id,
            })),
          })
        })

        // --- Done: pass appId to client for polling ---
        send("done", { message: "Published successfully ✓", publicUrl, appId })
      } catch (error: any) {
        // send("error", { message: error.message || "Publish failed" })
        send("error", { message: error.message || "Publish failed" })
        console.error("Publish failed, rolling back:", error)
        // await sleep(2000)
        // await rollback({ project_id, gsheetId, appId })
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

// export async function POST(request: Request) {
//   const { project_id, id, title, slug, theme, sheetId, tree } =
//     await request.json()

//   const encoder = new TextEncoder()
//   const stream = new ReadableStream({
//     async start(controller) {
//       const send = (event: string, data: Record<string, any>) => {
//         controller.enqueue(
//           encoder.encode(`data: ${JSON.stringify({ event, ...data })}\n\n`)
//         )
//       }

//       try {
//         // --- Step 1: GitHub branch + commit ---
//         send("status", { step: "github", message: "Deploying to GitHub..." })

//         const projectData = {
//           id,
//           title,
//           slug,
//           lastPublished: new Date().toISOString(),
//           theme,
//           sheetId,
//           tree,
//         }
//         const jsonContent = JSON.stringify(projectData, null, 2)
//         const filePath = "project.json"
//         const branchName = slug
//         const mainBranch = "main"

//         const { data: mainRef } = await octokit.rest.git.getRef({
//           owner: process.env.GITHUB_OWNER!,
//           repo: process.env.GITHUB_REPO!,
//           ref: `heads/${mainBranch}`,
//         })

//         try {
//           await octokit.rest.git.getRef({
//             owner: process.env.GITHUB_OWNER!,
//             repo: process.env.GITHUB_REPO!,
//             ref: `heads/${branchName}`,
//           })
//         } catch {
//           await octokit.rest.git.createRef({
//             owner: process.env.GITHUB_OWNER!,
//             repo: process.env.GITHUB_REPO!,
//             ref: `refs/heads/${branchName}`,
//             sha: mainRef.object.sha,
//           })
//         }

//         let fileSha: string | undefined
//         try {
//           const { data } = await octokit.rest.repos.getContent({
//             owner: process.env.GITHUB_OWNER!,
//             repo: process.env.GITHUB_REPO!,
//             ref: branchName,
//             path: filePath,
//           })
//           if ("sha" in data) fileSha = data.sha
//         } catch {}

//         const { data: commitData } =
//           await octokit.rest.repos.createOrUpdateFileContents({
//             owner: process.env.GITHUB_OWNER!,
//             repo: process.env.GITHUB_REPO!,
//             branch: branchName,
//             path: filePath,
//             message: `Update project ${slug} — publish`,
//             content: Buffer.from(jsonContent).toString("base64"),
//             sha: fileSha,
//           })

//         send("status", {
//           step: "github",
//           message: "GitHub commit pushed ✓",
//           commitUrl: commitData.commit.html_url,
//         })

//         // --- Step 2: DigitalOcean create/update app ---
//         send("status", {
//           step: "do_create",
//           message: "Creating DigitalOcean app...",
//         })

//         const listRes = await fetch(`${DO_API}/apps`, { headers: DO_HEADERS })
//         const listData = await listRes.json()
//         const existingApp = listData.apps?.find(
//           (app: any) => app.spec?.name === sanitizeAppName(`${slug}`)
//         )

//         let appId: string
//         let publicUrl: string

//         if (existingApp) {
//           const updateRes = await fetch(`${DO_API}/apps/${existingApp.id}`, {
//             method: "PUT",
//             headers: DO_HEADERS,
//             body: JSON.stringify({ spec: buildAppSpec(slug, branchName) }),
//           })
//           const updateData = await updateRes.json()
//           if (!updateRes.ok)
//             throw new Error(updateData.message || "Failed to update DO app")
//           appId = existingApp.id
//           publicUrl =
//             existingApp.live_url ?? `https://${slug}.ondigitalocean.app`
//           send("status", {
//             step: "do_create",
//             message: "DigitalOcean app updated ✓",
//           })
//         } else {
//           const createRes = await fetch(`${DO_API}/apps`, {
//             method: "POST",
//             headers: DO_HEADERS,
//             body: JSON.stringify({ spec: buildAppSpec(slug, branchName) }),
//           })

//           // console.log("createRes: ", createRes)
//           // return false

//           const createData = await createRes.json()

//           if (!createRes.ok)
//             throw new Error(createData.message || "Failed to create DO app")
//           appId = createData.app.id
//           publicUrl =
//             createData.app.live_url ??
//             `https://${slug}.ondigitalocean.app`
//           send("status", {
//             step: "do_create",
//             message: "DigitalOcean app created ✓",
//           })
//         }

//         // --- Step 3: Poll deployment status ---
//         send("status", {
//           step: "do_deploy",
//           message: "Building and deploying...",
//         })

//         const pollDeployment = async () => {
//           for (let i = 0; i < 60; i++) {
//             // max ~5 min
//             await new Promise((r) => setTimeout(r, 5000)) // poll every 5s

//             const depRes = await fetch(
//               `${DO_API}/apps/${appId}/deployments?per_page=1`,
//               {
//                 headers: DO_HEADERS,
//               }
//             )
//             const depData = await depRes.json()
//             const deployment = depData.deployments?.[0]
//             if (!deployment) {
//               return NextResponse.json({ phase: "UNKNOWN" })
//             }

//             const phase = deployment.phase // BUILDING, DEPLOYING, ACTIVE, ERROR
//             send("status", {
//               step: "do_deploy",
//               message: `Deployment: ${phase}`,
//               phase,
//             })

//             console.log("depData:", phase) // 👈 log the full error

//             if (phase === "ACTIVE") {
//               // Fetch final live_url
//               const appRes = await fetch(`${DO_API}/apps/${appId}`, {
//                 headers: DO_HEADERS,
//               })
//               const appData = await appRes.json()
//               publicUrl = appData.app?.live_url ?? publicUrl
//               return
//             }
//             if (phase === "ERROR")
//               throw new Error("DigitalOcean deployment failed")
//           }
//           throw new Error("Deployment timed out")
//         }

//         await pollDeployment()

//         // --- Step 4: Update DB ---
//         send("status", { step: "db", message: "Saving project..." })

//         const mappedPublish = tree.children.map(
//           ({ block_type, content, position }: any) => ({
//             block_type,
//             content,
//             position,
//             project_id,
//           })
//         )

//         await prisma.$transaction(async (tx) => {
//           await tx.project.update({
//             where: { id: project_id },
//             data: { status: "PUBLISHED", published_url: publicUrl },
//           })
//           await tx.projectBlock.deleteMany({ where: { project_id } })
//           await tx.projectBlock.createMany({
//             data: mappedPublish.map((block: Block) => ({
//               ...block,
//               project_id,
//             })),
//           })
//         })

//         // --- Done ---
//         send("done", { message: "Published successfully ✓", publicUrl })
//       } catch (error: any) {
//         send("error", { message: error.message || "Publish failed" })
//       } finally {
//         controller.close()
//       }
//     },
//   })

//   return new Response(stream, {
//     headers: {
//       "Content-Type": "text/event-stream",
//       "Cache-Control": "no-cache",
//       Connection: "keep-alive",
//     },
//   })
// }

// export async function POST(request: Request) {
//   const encoder = new TextEncoder()

//   try {
//     const { project_id, id, title, slug, theme, sheetId, tree } =
//       await request.json()
//     const projectData = {
//       id,
//       title,
//       slug,
//       lastPublished: new Date().toISOString(),
//       theme,
//       sheetId,
//       tree,
//     }

//     const mappedPublish = tree.children.map(
//       ({ block_type, content, position }: any) => ({
//         block_type,
//         content,
//         position,
//         project_id,
//       })
//     )

//     const jsonContent = JSON.stringify(projectData, null, 2)
//     const filePath = `${"project"}.json` // path in repo

//     // 2. Define branch name (project-specific)
//     const branchName = `${slug}`
//     const mainBranch = "main" // or 'master'

//     // 3. Get latest commit SHA from main branch
//     const { data: mainRef } = await octokit.rest.git.getRef({
//       owner: process.env.GITHUB_OWNER!,
//       repo: process.env.GITHUB_REPO!,
//       ref: `heads/${mainBranch}`,
//     })
//     // return false
//     const mainSha = mainRef.object.sha

//     // 4. Check if project branch exists — if not, create it from main
//     let branchExists = true
//     try {
//       await octokit.rest.git.getRef({
//         owner: process.env.GITHUB_OWNER!,
//         repo: process.env.GITHUB_REPO!,
//         ref: `heads/${branchName}`,
//       })
//     } catch {
//       branchExists = false
//       await octokit.rest.git.createRef({
//         owner: process.env.GITHUB_OWNER!,
//         repo: process.env.GITHUB_REPO!,
//         ref: `refs/heads/${branchName}`,
//         sha: mainSha,
//       })
//     }

//     // 5. Get current file SHA (if file already exists in branch)
//     let fileSha: string | undefined
//     try {
//       const { data } = await octokit.rest.repos.getContent({
//         owner: process.env.GITHUB_OWNER!,
//         repo: process.env.GITHUB_REPO!,
//         ref: branchName,
//         path: filePath,
//       })
//       if ("sha" in data) fileSha = data.sha
//     } catch {
//       // File doesn't exist yet — no SHA needed
//     }

//     // 6. Create commit with updated JSON
//     const commitMessage = `Update project ${slug} — publish`
//     const { data: commitData } =
//       await octokit.rest.repos.createOrUpdateFileContents({
//         owner: process.env.GITHUB_OWNER!,
//         repo: process.env.GITHUB_REPO!,
//         branch: branchName,
//         path: filePath,
//         message: commitMessage,
//         content: Buffer.from(jsonContent).toString("base64"), // GitHub requires base64
//         sha: fileSha, // required if updating existing file
//       })

//     const updated = await prisma.$transaction(async (tx) => {
//       await tx.project.update({
//         where: { id: project_id },
//         data: { status: "PUBLISHED" },
//       })

//       await tx.projectBlock.deleteMany({
//         where: { project_id: project_id },
//       })

//       await tx.projectBlock.createMany({
//         data: mappedPublish.map((block: Block) => ({
//           ...block,
//           project_id: project_id,
//         })),
//       })
//     })

//     return NextResponse.json({
//       success: true,
//       commitUrl: commitData.commit.html_url,
//       branch: branchName,
//       filePath: filePath,
//       updated: updated,
//     })
//   } catch (error: any) {
//     console.error("Publish error:", error)
//     return NextResponse.json(
//       { success: false, error: error.message || "Failed to publish" },
//       { status: 500 }
//     )
//   }
// }

// export async function POST(request: Request) {
//   const body = await request.json()
//   const encoder = new TextEncoder()

//   const stream = new ReadableStream({
//     async start(controller) {
//       const send = (event: string, data: Record<string, any>) => {
//         controller.enqueue(
//           encoder.encode(`data: ${JSON.stringify({ event, ...data })}\n\n`)
//         )
//       }

//       const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

//       try {
//         send("status", { step: "github", message: "Deploying to GitHub..." })
//         await sleep(2000)
//         send("status", { step: "github", message: "GitHub commit pushed ✓" })

//         send("status", {
//           step: "do_create",
//           message: "Creating DigitalOcean app...",
//         })
//         await sleep(2000)
//         send("status", {
//           step: "do_create",
//           message: "DigitalOcean app created ✓",
//         })

//         send("status", {
//           step: "do_deploy",
//           message: "Building and deploying...",
//         })
//         await sleep(3000)
//         send("status", {
//           step: "do_deploy",
//           message: "Deployment active ✓",
//           phase: "ACTIVE",
//         })

//         send("status", { step: "db", message: "Saving project..." })
//         await sleep(1000)

//         send("done", {
//           message: "Published successfully ✓",
//           publicUrl: "https://example.ondigitalocean.app",
//         })
//       } catch (err: any) {
//         send("error", { message: err.message || "Publish failed" })
//       } finally {
//         controller.close()
//       }
//     },
//   })

//   return new Response(stream, {
//     headers: {
//       "Content-Type": "text/event-stream",
//       "Cache-Control": "no-cache",
//       Connection: "keep-alive",
//     },
//   })
// }
