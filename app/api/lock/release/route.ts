// app/api/lock/release/route.ts
// POST /api/lock/release  { project_id }
// Called on editor unmount / page unload.

import { NextRequest, NextResponse } from "next/server"
import { releaseLock } from "@/lib/lockService"
import { auth } from "@/auth"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { project_id } = await req.json()
  if (!project_id) {
    return NextResponse.json({ error: "project_id required" }, { status: 400 })
  }

  const result = await releaseLock(project_id, session.user.id)
  return NextResponse.json(result)
}
