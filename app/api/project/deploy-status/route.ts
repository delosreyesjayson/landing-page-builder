import { NextResponse } from "next/server"

const DO_API = process.env.DO_API
const DO_HEADERS = {
  Authorization: `Bearer ${process.env.DIGITALOCEAN_TOKEN}`,
  "Content-Type": "application/json",
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const appId = searchParams.get("appId")

  if (!appId) {
    return NextResponse.json({ error: "appId is required" }, { status: 400 })
  }

  // const depRes = await fetch(`${DO_API}/apps/${appId}/deployments?per_page=1`, {
  //   headers: DO_HEADERS,
  // })
  // const depData = await depRes.json()
  // const deployment = depData.deployments?.[0]

  // if (!deployment) {
  //   return NextResponse.json({ phase: "PENDING" })
  // }

  // fetch per-component errors if phase is ERROR
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 8000) // 8s timeout

    const depRes = await fetch(
      `${DO_API}/apps/${appId}/deployments?per_page=1`,
      { headers: DO_HEADERS, signal: controller.signal }
    )
    clearTimeout(timeout)

    const depData = await depRes.json()
    const deployment = depData.deployments?.[0]

    if (!deployment) {
      return NextResponse.json({ phase: "PENDING" })
    }

    let publicUrl = null
    if (deployment.phase === "ACTIVE") {
      const appRes = await fetch(`${DO_API}/apps/${appId}`, {
        headers: DO_HEADERS,
      })
      const appData = await appRes.json()
      publicUrl = appData.app?.live_url ?? null
    }

    return NextResponse.json({
      phase: deployment.phase,
      publicUrl,
      progress: deployment.progress,
      error_steps: deployment.progress?.error_steps ?? [],
    })
  } catch (err: any) {
    // return a retryable response instead of throwing
    return NextResponse.json(
      { phase: "PENDING", retryable: true, error: err.message },
      { status: 200 } // 200 so client keeps polling
    )
  }
}
