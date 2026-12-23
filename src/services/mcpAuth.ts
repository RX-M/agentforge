/** Authentication header names may be customized, but cannot replace proxy routing or transport headers. */
export function isMcpAuthHeader(name: string): boolean {
  return /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/.test(name)
    && !new Set([
      "host", "connection", "content-length", "transfer-encoding", "upgrade", "trailer", "te",
      "keep-alive", "proxy-connection", "accept", "content-type", "mcp-session-id",
      "mcp-protocol-version", "last-event-id", "x-mcp-url", "x-mcp-auth-header",
    ]).has(name.toLowerCase());
}
