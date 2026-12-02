import { createMcpServer as createToolServer } from "@agntn/tools/mcp";
import type { Server } from "@modelcontextprotocol/server";
import { sourceChangeCheck } from "./source-change.ts";
import { templateTools } from "./tools.ts";
import { version } from "./version.ts";

const restart = "src/ changed under this server, restart it to load the new code";

/** Counted from the process start, so a pull during startup counts too. */
const changed = import.meta.url.endsWith(".ts")
  ? sourceChangeCheck(import.meta.dirname, performance.timeOrigin)
  : undefined;

/**
 * Creates an unconnected MCP server. From `src/`, it refuses every call once that tree changes.
 *
 * @returns {Server} Unconnected MCP server.
 */
export function createMcpServer(): Server {
  const info = { name: "template-ts", version };
  if (!changed) return createToolServer(info, templateTools);
  return createToolServer(info, templateTools, {
    refuse: () => (changed() ? restart : undefined),
  });
}
