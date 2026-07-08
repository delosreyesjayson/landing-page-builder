// app/api/lock/status/route.ts
// GET /api/lock/status?project_id=xxx
// Lets the dashboard show a 🔒 badge on locked projects.

import { NextRequest, NextResponse } from "next/server"
import { getLockStatus } from "@/lib/lockService"
import { auth } from "@/auth"

export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const project_id = req.nextUrl.searchParams.get("project_id")
  if (!project_id) {
    return NextResponse.json({ error: "project_id required" }, { status: 400 })
  }

  const status = await getLockStatus(project_id)

  // Attach isOwner so the client knows if the current user holds the lock
  if (status.locked) {
    return NextResponse.json({
      ...status,
      isOwner: status.lock.user_id === session.user.id,
    })
  }

  return NextResponse.json(status)
}
