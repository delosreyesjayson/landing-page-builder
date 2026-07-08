// queries/projectQueries.ts

import prisma from "@/lib/prisma"
import { JsonValue } from "@prisma/client/runtime/client"
// import { ProjectStatus } from '@prisma/client'

type ProjectStatus = "DRAFT" | "PUBLISHED" | "UNPUBLISHED"
// Type for the full joined project data
export type ProjectWithDetails = {
  id: string
  name: string
  status?: ProjectStatus | null
  theme?: JsonValue | null
  google_sheet_id?: string | null
  deployment_url?: string | null
  custom_domain?: string | null
  createdAt: Date
  updated_at: Date
  last_published_at: Date | null
}

/**
 * Get all projects with creator and lock details
 */
export async function getAllProjects(): Promise<ProjectWithDetails[]> {
  return prisma.project.findMany({
    include: {
      created_by: {
        select: { id: true, name: true, email: true },
      },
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
    orderBy: { createdAt: "asc" },
  })
}

/**
 * Get a single project by ID with all related data
 */
export async function getProjectById(
  project_id: string
): Promise<ProjectWithDetails | null> {
  return prisma.project.findUnique({
    where: { id: project_id },
    include: {
      created_by: {
        select: { id: true, name: true, email: true },
      },
      projectLock: {
        include: {
          user: {
            select: { id: true, name: true, email: true },
          },
        },
      },
    },
  })
}

/**
 * Get all projects currently locked by a specific user
 */
export async function getProjectsLockedByUser(
  userId: string
): Promise<ProjectWithDetails[]> {
  return prisma.project.findMany({
    where: {
      projectLock: {
        user_id: userId,
      },
    },
    include: {
      created_by: { select: { id: true, name: true } },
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
  })
}
