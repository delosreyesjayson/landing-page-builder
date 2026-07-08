import { NextResponse } from "next/server"
import { Octokit } from "@octokit/rest"
import { success } from "zod"

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
})

export async function POST(req: Request) {
  try {
    const { id, title, theme, sheetId, slug, tree } = await req.json()
    const projectData = {
      id,
      title,
      slug,
      lastPublished: new Date().toISOString(),
      theme,
      sheetId,
      tree,
    }

    const jsonContent = JSON.stringify(projectData, null, 2)
    const filePath = `${"project"}.json` // path in repo

    // 2. Define branch name (project-specific)
    const branchName = `${slug}`
    const mainBranch = "main" // or 'master'

    // 3. Get latest commit SHA from main branch
    const { data: mainRef } = await octokit.rest.git.getRef({
      owner: process.env.GITHUB_OWNER!,
      repo: process.env.GITHUB_REPO!,
      ref: `heads/${mainBranch}`,
    })
    // return false
    const mainSha = mainRef.object.sha

    // 4. Check if project branch exists — if not, create it from main
    let branchExists = true
    try {
      await octokit.rest.git.getRef({
        owner: process.env.GITHUB_OWNER!,
        repo: process.env.GITHUB_REPO!,
        ref: `heads/${branchName}`,
      })
    } catch {
      branchExists = false
      await octokit.rest.git.createRef({
        owner: process.env.GITHUB_OWNER!,
        repo: process.env.GITHUB_REPO!,
        ref: `refs/heads/${branchName}`,
        sha: mainSha,
      })
    }

    // 5. Get current file SHA (if file already exists in branch)
    let fileSha: string | undefined
    try {
      const { data } = await octokit.rest.repos.getContent({
        owner: process.env.GITHUB_OWNER!,
        repo: process.env.GITHUB_REPO!,
        ref: branchName,
        path: filePath,
      })
      if ("sha" in data) fileSha = data.sha
    } catch {
      // File doesn't exist yet — no SHA needed
    }

    // 6. Create commit with updated JSON
    const commitMessage = `Update project ${slug} — publish`
    const { data: commitData } =
      await octokit.rest.repos.createOrUpdateFileContents({
        owner: process.env.GITHUB_OWNER!,
        repo: process.env.GITHUB_REPO!,
        branch: branchName,
        path: filePath,
        message: commitMessage,
        content: Buffer.from(jsonContent).toString("base64"), // GitHub requires base64
        sha: fileSha, // required if updating existing file
      })

    return NextResponse.json({
      success: true,
      commitUrl: commitData.commit.html_url,
      branch: branchName,
      filePath: filePath,
    })
  } catch (error: any) {
    console.error("Publish error:", error)
    return NextResponse.json(
      { success: false, error: error.message || "Failed to publish" },
      { status: 500 }
    )
  }
}
