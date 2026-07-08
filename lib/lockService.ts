// // lib/lockService.ts
// // All lock operations go through here — never query ProjectLock directly.

// import prisma from "@/lib/prisma"
// import { LOCK_TTL_MS } from "./lockConfig"
// import { ProjectLock } from "@/types/lock"

// function toExpiresAt() {
//   return new Date(Date.now() + LOCK_TTL_MS)
// }

// function expiredBefore() {
//   return new Date(Date.now() - LOCK_TTL_MS)
// }

// function serialize(lock: {
//   project_id: string
//   user_id: string
//   last_heartbeat_at: Date | null
//   user: {
//     name: string | null
//     email: string | null
//   }
// }): ProjectLock {
//   return {
//     project_id: lock.project_id,
//     user_id: lock.user_id,
//     last_heartbeat_at:
//       lock.last_heartbeat_at?.toISOString() ?? new Date().toISOString(),
//     user: {
//       name: lock.user.name,
//       email: lock.user.email,
//     },
//     // user: lock.user.name ?? "Unknown",
//     // userEmail: lock.user.email ?? "",
//     lockedAt: lock.last_heartbeat_at?.toISOString() ?? new Date().toISOString(),
//     expiresAt: new Date(
//       (lock.last_heartbeat_at ?? new Date()).getTime() + LOCK_TTL_MS
//     ).toISOString(),
//   }
// }

// // ─── Acquire ──────────────────────────────────────────────────────────────────
// // Returns the lock if acquired, or the existing lock if already held by someone else.

// export async function acquireLock(
//   project_id: string,
//   user: { id: string; email: string; name: string }
// ): Promise<{ acquired: boolean; lock: ProjectLock }> {
//   const now = new Date()

//   const _user = await prisma.user.findUnique({
//     where: { googleId: user.id },
//   })

//   if (!_user) {
//     throw new Error("User not found")
//   }

//   // Atomically: delete any expired lock, then try to insert ours
//   await prisma.projectLock.deleteMany({
//     where: {
//       AND: [
//         { project_id },
//         {
//           last_heartbeat_at: {
//             not: null,
//             lte: expiredBefore(),
//           },
//         },
//       ],
//     },
//   })

//   // Check if another user holds a valid lock
//   const existing = await prisma.projectLock.findUnique({
//     where: { project_id },
//     include: { user: true },
//   })

//   if (existing && existing.user_id !== _user!.id) {
//     // Locked by someone else — return their lock so the UI can show who
//     return { acquired: false, lock: serialize(existing) }
//   }

//   // No lock or we already own it — upsert our lock

//   const lock = await prisma.projectLock.upsert({
//     where: { project_id },
//     create: {
//       project_id,
//       user_id: _user?.id,
//       last_heartbeat_at: new Date(),
//     },
//     update: {
//       user_id: _user?.id,
//       // Re-acquiring refreshes the expiry (heartbeat path also uses this)
//       last_heartbeat_at: toExpiresAt(),
//     },
//     include: { user: true },
//   })

//   return { acquired: true, lock: serialize(lock) }
// }

// // ─── Heartbeat ────────────────────────────────────────────────────────────────
// // Extends the lock TTL. Called every HEARTBEAT_INTERVAL_MS by the client.

// export async function heartbeatLock(
//   project_id: string,
//   user_id: string
// ): Promise<{ ok: boolean }> {
//   const user = await prisma.user.findUnique({
//     where: { googleId: user_id },
//   })

//   if (!user) {
//     throw new Error("User not found")
//   }

//   const updated = await prisma.projectLock.updateMany({
//     where: { project_id, user_id: user?.id }, // only the owner can heartbeat
//     data: { last_heartbeat_at: toExpiresAt() },
//   })
//   return { ok: updated.count > 0 }
// }

// // ─── Release ─────────────────────────────────────────────────────────────────
// // Called when the user navigates away / closes the editor.

// export async function releaseLock(
//   project_id: string,
//   user_id: string
// ): Promise<{ ok: boolean }> {
//   const user = await prisma.user.findUnique({
//     where: { googleId: user_id },
//   })

//   if (!user) {
//     throw new Error("User not found")
//   }
//   // where: {
//   //       AND: [
//   //         { project_id },
//   //         {
//   //           last_heartbeat_at: {
//   //             not: null,
//   //             lte: expiredBefore(),
//   //           },
//   //         },
//   //       ],
//   //     },
//   const deleted = await prisma.projectLock.deleteMany({
//     where: {
//       project_id,
//       user_id: user?.id,
//     },
//   })
//   return { ok: deleted.count > 0 }
// }

// // ─── Status ───────────────────────────────────────────────────────────────────
// // Returns the current lock state for a project.

// export async function getLockStatus(
//   project_id: string
// ): Promise<{ locked: false } | { locked: true; lock: ProjectLock }> {
//   const now = new Date()

//   const lock = await prisma.projectLock.findFirst({
//     where: { project_id, last_heartbeat_at: { gt: expiredBefore() } },
//     include: { user: true }, // only non-expired
//   })

//   if (!lock) return { locked: false }
//   return { locked: true, lock: serialize(lock) }
// }

// lib/lockService.ts

import prisma from "@/lib/prisma"
import { LOCK_TTL_MS } from "./lockConfig"
import { ProjectLock } from "@/types/lock"
import { includes } from "zod"

function expiredBefore() {
  return new Date(Date.now() - LOCK_TTL_MS)
}

function serialize(lock: {
  project_id: string
  user_id: string
  last_heartbeat_at: Date | null
  user: {
    name: string | null
    email: string | null
  }
}): ProjectLock {
  return {
    project_id: lock.project_id,
    user_id: lock.user_id,
    user: {
      name: lock.user.name ?? "Unknown",
      email: lock.user.email ?? "",
    },
    last_heartbeat_at:
      lock.last_heartbeat_at?.toISOString() ?? new Date().toISOString(),
    lockedAt: lock.last_heartbeat_at?.toISOString() ?? new Date().toISOString(),
    expiresAt: new Date(
      (lock.last_heartbeat_at ?? new Date()).getTime() + LOCK_TTL_MS
    ).toISOString(),
  }
}

const withUser = {
  user: { select: { name: true, email: true } },
} as const

// ─── Acquire ──────────────────────────────────────────────────────────────────

export async function acquireLock(
  project_id: string,
  user: { googleId: string; email: string; name: string }
): Promise<{ acquired: boolean; lock: ProjectLock }> {
  const now = new Date()

  if (!user) {
    throw new Error("User not found")
  }

  // Delete expired locks
  await prisma.projectLock.deleteMany({
    where: {
      project_id,
      last_heartbeat_at: { lte: expiredBefore() },
    },
  })

  // Check if another user holds a valid lock
  const existing = await prisma.projectLock.findUnique({
    where: { project_id },
    include: withUser,
  })

  if (existing && existing.user_id !== user.googleId) {
    return { acquired: false, lock: serialize(existing) }
  }

  // Upsert our lock
  // const lock = await prisma.projectLock.upsert({
  //   where: { project_id },
  //   create: { project_id, user_id: user.googleId, last_heartbeat_at: now },
  //   update: { user_id: user.googleId, last_heartbeat_at: now },
  //   include: withUser,
  // })
  let lock
  try {
    lock = await prisma.projectLock.upsert({
      where: { project_id },
      create: { project_id, user_id: user.googleId, last_heartbeat_at: now },
      update: { user_id: user.googleId, last_heartbeat_at: now },
      include: withUser,
    })
  } catch (e: any) {
    if (e.code === "P2002") {
      // Row was inserted by a concurrent request — just update instead
      lock = await prisma.projectLock.update({
        where: { project_id },
        data: { user_id: user.googleId, last_heartbeat_at: now },
        include: withUser,
      })
    } else {
      throw e
    }
  }

  return { acquired: true, lock: serialize(lock) }
}

// ─── Heartbeat ────────────────────────────────────────────────────────────────

export async function heartbeatLock(
  project_id: string,
  user_id: string
): Promise<{ ok: boolean }> {
  const updated = await prisma.projectLock.updateMany({
    where: { project_id, user_id },
    data: { last_heartbeat_at: new Date() },
  })
  return { ok: updated.count > 0 }
}

// ─── Release ─────────────────────────────────────────────────────────────────

export async function releaseLock(
  project_id: string,
  user_id: string
): Promise<{ ok: boolean }> {
  if (!user_id) {
    throw new Error("User not found")
  }

  const deleted = await prisma.projectLock.deleteMany({
    where: { project_id, user_id },
  })
  return { ok: deleted.count > 0 }
}

// ─── Status ───────────────────────────────────────────────────────────────────

export async function getLockStatus(
  project_id: string
): Promise<{ locked: false } | { locked: true; lock: ProjectLock }> {
  const lock = await prisma.projectLock.findFirst({
    where: {
      project_id,
      last_heartbeat_at: { gt: expiredBefore() },
    },
    include: withUser,
  })

  if (!lock) return { locked: false }
  return { locked: true, lock: serialize(lock) }
}
