import { auditLogs, db } from "@samkn/database";

export async function recordAuditLog(params: {
  actorUserId?: string | null;
  action: string;
  entityType: string;
  entityId: string;
  requestId?: string;
  safeMetadata?: Record<string, unknown>;
}) {
  try {
    await db.insert(auditLogs).values({
      actorUserId: params.actorUserId ?? null,
      action: params.action,
      entityType: params.entityType,
      entityId: params.entityId,
      requestId: params.requestId,
      safeMetadata: params.safeMetadata ?? {},
    });
  } catch (err) {
    // Audit write failures should be logged, not crash primary request flow
    console.error("Failed to write audit log:", err);
  }
}

/**
 * Escapes a single CSV field per RFC 4180 and neutralizes formula injection prefixes.
 */
export function escapeCsvCell(value: unknown): string {
  const raw = value === null || value === undefined ? "" : String(value);
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  if (/[",\r\n]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}
