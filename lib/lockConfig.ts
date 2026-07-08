// lib/lockConfig.ts

/** Lock expires after 15 minutes of no heartbeat */
export const LOCK_TTL_MS = 15 * 60 * 1000 // 15 minutes

/** Client sends a heartbeat every 60 seconds */
export const HEARTBEAT_INTERVAL_MS = 60 * 1000 // 60 seconds
