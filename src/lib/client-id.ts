/**
 * Phase 1 user persistence: anonymous, browser-scoped identity.
 *
 * - No auth, no backend, no signup.
 * - Each new browser gets a unique clientId on first visit (stored in localStorage).
 * - Pass clientId as TamboProvider's contextKey so thread list and new threads
 *   are scoped per browser. New users see empty history; returning users see
 *   their own chats.
 */

const STORAGE_KEY = "ops-assistant.clientId";

function generateId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

/**
 * Returns the stable client id for this browser. Call only on the client
 * (e.g. in useEffect or after mount). On first visit, generates and stores
 * a new id; on return visits, reads from localStorage.
 */
export function getOrCreateClientId(): string {
  if (typeof window === "undefined") {
    return "";
  }
  let id = window.localStorage.getItem(STORAGE_KEY);
  if (!id) {
    id = generateId();
    window.localStorage.setItem(STORAGE_KEY, id);
  }
  return id;
}
