import { auth } from "@/auth"
import prisma from "@/lib/prisma"
import { Block } from "@/types/block"
import { NextResponse } from "next/server"

export async function PATCH(request: Request) {
  try {
    const body = await request.json()
    const { project_id, theme } = body
    const updated = await prisma.project.update({
      where: { id: project_id },
      data: { theme: theme },
    })
    return NextResponse.json({
      success: true,
      data: updated,
    })
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to update project", err },
      { status: 500 }
    )
  }
}
