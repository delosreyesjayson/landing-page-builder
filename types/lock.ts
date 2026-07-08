// types/lock.ts

export interface ProjectLock {
  project_id: string
  user_id: string
  last_heartbeat_at: string // ISO timestamp (lockedAt + LOCK_TTL_MS)
  lockedAt: string // ISO timestamp (lockedAt + LOCK_TTL_MS)
  expiresAt: string // ISO timestamp (lockedAt + LOCK_TTL_MS)
  user: {
    name: string | null
    email: string | null
  }
}

export type LockStatus =
  | { locked: false }
  | { locked: true; lock: ProjectLock; isOwner: boolean }
