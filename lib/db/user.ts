// src/lib/db/user.ts
// Checks if a Google user exists in the DB.
// If not → creates them. If yes → returns existing record.

import { getAllProjects } from "@/queries/projectQueries"
import prisma from "../prisma"

export async function GetAllProjects() {
  const projects = getAllProjects()
}

export async function findOrCreateUser({
  googleId,
  email,
  name,
  image,
}: {
  googleId: string
  email: string
  name: string
  image?: string | null
}) {
  // 1. Check if user already exists by googleId OR email
  const existingUser = await prisma.user.findUnique({
    where: {
      email: email,
    },
  })

  // 2. User exists — return as-is
  if (existingUser) {
    return existingUser
  }

  // 3. User does not exist — create them
  const newUser = await prisma.user.create({
    data: {
      googleId,
      email,
      name,
      image,
      avatar_url: "",
    },
  })

  return newUser
}
