import { auth } from "@/auth"
import prisma from "@/lib/prisma"
import { Block } from "@/types/block"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)

    // Extract the parameter
    const googleId = searchParams.get("googleId")
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: "googleId required" }, { status: 400 })
    }
    const projects = await prisma.project.findMany({
      where: { createdById: session?.user.id },
      include: {
        created_by: true,
        projectLock: {
          select: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    })
    return NextResponse.json(projects)
  } catch (e) {
    return new NextResponse("Failed", { status: 500 })
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json()
    const { project_id, status, blocks } = body
    const updated = await prisma.$transaction(async (tx) => {
      // Update project fields
      const wow = blocks.map((block: Block) => ({
        ...block,
        project_id: project_id,
      }))
      await prisma.project.update({
        where: { id: project_id },
        data: { status: status },
      })

      // Delete existing blocks then recreate
      await prisma.projectBlock.deleteMany({
        where: { project_id: project_id },
      })

      await prisma.projectBlock.createMany({
        data: blocks.map((block: Block) => ({
          ...block,
          project_id: project_id,
        })),
      })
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

export async function POST(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const body = await request.json()
    // const { name, theme } = body
    // console.log({ createdById: session.user.id, ...body })
    // const response = await prisma.project.create({
    //   data: { createdById: session.user.id, ...body },
    // })
    const created = await prisma.$transaction(async (tx) => {
      // const user = await tx.user.findUnique({
      //   where: { email: session?.user?.email ?? undefined },
      // })

      // if (!user) {
      //   return NextResponse.json({
      //     success: false,
      //     message: "User not found",
      //   })
      // }

      return await tx.project.create({
        data: { createdById: session?.user.id, ...body },
      })
    })
    return NextResponse.json({
      success: true,
      data: created,
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json(
      { error: "Failed to create project", err },
      { status: 500 }
    )
  }
}
