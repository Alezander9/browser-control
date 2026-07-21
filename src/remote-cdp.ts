import process from "node:process"

/**
 * Optional direct CDP endpoint override (fork addition).
 *
 * When BROWSER_CONTROL_CDP_URL is set, execute sandboxes connect straight to
 * that CDP endpoint (http(s) endpoint or ws(s) webSocketDebuggerUrl) instead
 * of routing through the relay's extension-backed CDP proxy. The extension is
 * not required in this mode; extension-dependent features (handoff, tab
 * adoption, recording, badges) are unavailable.
 */
export function remoteCdpEndpoint(): string | undefined {
  const value = process.env.BROWSER_CONTROL_CDP_URL?.trim()
  return value ? value : undefined
}
