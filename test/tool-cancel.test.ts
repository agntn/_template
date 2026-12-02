import { defineTool, invokeTool } from "@agntn/tools";
import { describe, expect, it } from "vite-plus/test";
import { pathsTool } from "../src/tools.ts";

/** The template only reads, so this is the write a package copies from it. */
const writeTool = defineTool({ ...pathsTool, name: "template_write", effect: "write" });

describe("cancelled calls", () => {
  it("never answers a write cancelled during the executor load", async () => {
    const cancel = new AbortController();
    const call = invokeTool(writeTool, { appName: "vitest-app" }, { signal: cancel.signal });
    cancel.abort();
    await expect(call).rejects.toMatchObject({ name: "AbortError" });
  });
});
