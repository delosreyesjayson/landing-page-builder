import { Prisma } from "@/app/generated/prisma/client"
import { auth } from "@/auth"
import prisma from "@/lib/prisma"
import { ProjectWithDetails } from "@/queries/projectQueries"
import { mapApiBlocks } from "@/utils/mapApiBlock"
import { NextResponse } from "next/server"

type RouteParams = { params: Promise<{ id: string }> }

type ApiBlock = {
  id: string
  block_type:
    | "header"
    | "hero_centered_with_image"
    | "footer"
    | "splitWithForm"
    | "lead_form"
  position: number
  content: unknown // treat as unknown — we'll validate it
}

// import type { ProjectWithDetails } from '../route'

/**
 * GET /api/projects/[id]
 * Get single project by ID
 */
export async function GET(request: Request, { params }: RouteParams) {
  const session = await auth()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  try {
    const { id } = await params
    const project = await prisma.project.findUnique({
      where: { id: id },
      include: {
        created_by: {
          select: { id: true, name: true, email: true },
        },
        projectBlock: true,
        projectLock: {
          select: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                googleId: true,
              },
            },
          },
        },
      },
    })

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 })
    }

    return NextResponse.json(project)
  } catch (err) {
    console.error(`Error fetching project ${params}:`, err)
    return NextResponse.json(
      { error: "Failed to fetch project" },
      { status: 500 }
    )
  }
}

/**
 * PATCH /api/projects/[id]
 * Update project by ID
 */
export async function PATCH(request: Request, { params }: RouteParams) {
  const { id } = await params

  try {
    const body: Partial<Omit<ProjectWithDetails, "id" | "createdAt">> =
      await request.json()
    const updateData = {
      ...body,
      theme: body.theme === null ? Prisma.DbNull : body.theme,
    }
    const updatedProject = await prisma.project.update({
      where: { id: id },
      data: updateData,
    })

    return NextResponse.json(updatedProject)
  } catch (err) {
    console.error(`Error updating project ${id}:`, err)
    return NextResponse.json(
      { error: "Failed to update project" },
      { status: 500 }
    )
  }
}

// ---------------------------------------------------------------------------
// POST /api/projects/[id]/save-draft
// Upserts all blocks for the project — inserts new, updates existing.
// Blocks removed from the canvas are deleted.
// ---------------------------------------------------------------------------

export async function POST(request: Request, { params }: RouteParams) {
  const { id } = await params

  try {
    const body = await request.json()
    const rawBlocks: unknown[] = body.content

    if (!Array.isArray(rawBlocks)) {
      return NextResponse.json(
        { error: "content must be an array of blocks" },
        { status: 400 }
      )
    }

    // Validate all blocks through Zod schemas before touching the DB
    const blocks = mapApiBlocks(rawBlocks as ApiBlock[])

    if (blocks.length !== rawBlocks.length) {
      return NextResponse.json(
        { error: "One or more blocks failed schema validation" },
        { status: 422 }
      )
    }

    const incomingIds = blocks
      .map((b) => b.id)
      .filter((id): id is string => id !== undefined)
    // console.log(incomingIds)
    await prisma.$transaction([
      // Upsert each block — insert if new, update if existing
      ...blocks.map((block) =>
        prisma.projectBlock.upsert({
          where: { id: block.id },
          create: {
            id: block.id,
            project_id: id,
            block_type: block.block_type,
            position: block.position ?? 0,
            content: block.content,
          },
          update: {
            block_type: block.block_type,
            position: block.position,
            content: block.content,
          },
        })
      ),
      // Delete blocks that are no longer on the canvas
      prisma.projectBlock.deleteMany({
        where: {
          project_id: id,
          id: { notIn: incomingIds },
        },
      }),
    ])

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(`POST /api/projects/${id}/save-draft failed:`, err)
    return NextResponse.json({ error: "Failed to save draft" }, { status: 500 })
  }
}
