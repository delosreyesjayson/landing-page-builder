// app/api/lock/acquire/route.ts
// POST /api/lock/acquire  { project_id }
// Called when a user opens a project for editing.

import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { acquireLock } from "@/lib/lockService"

export async function POST(req: NextRequest) {
  const session = await auth()

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { project_id } = await req.json()
  if (!project_id) {
    return NextResponse.json({ error: "project_id required" }, { status: 400 })
  }

  const result = await acquireLock(project_id, {
    googleId: session.user.id,
    email: session.user.email ?? "",
    name: session.user.name ?? "Unknown",
  })

  // 200 = acquired, 409 = locked by someone else
  return NextResponse.json(result, { status: result.acquired ? 200 : 409 })
}
