// HTTPS protects API payloads. A symmetric key embedded in browser JavaScript
// is public, so this wrapper now preserves only call-site compatibility.
export const encryptData = <T>(data: T): T => data

export const decryptData = <T>(payload: unknown): T | null => {
  if (payload == null) return null
  return payload as T
}
