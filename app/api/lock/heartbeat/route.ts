// app/api/lock/heartbeat/route.ts
// POST /api/lock/heartbeat  { project_id }
// Called every HEARTBEAT_INTERVAL_MS to keep the lock alive.

import { NextRequest, NextResponse } from "next/server"
import { heartbeatLock } from "@/lib/lockService"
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

  const result = await heartbeatLock(project_id, session.user.id)

  // 200 = still our lock, 409 = lock was taken (expired + acquired by someone else)
  return NextResponse.json(result, { status: result.ok ? 200 : 409 })
}
