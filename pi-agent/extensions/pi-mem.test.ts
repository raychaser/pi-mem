import { describe, expect, it, mock } from "bun:test";

mock.module("@mariozechner/pi-ai", () => ({
  Type: {
    Object: (schema: unknown) => schema,
    String: (schema?: unknown) => schema ?? "string",
    Optional: (schema: unknown) => schema,
    Number: (schema?: unknown) => schema ?? "number",
  },
}));

const { parseWorkerPort } = await import("./pi-mem.ts");

describe("parseWorkerPort", () => {
  it("accepts worker ports stored as strings by claude-mem settings", () => {
    expect(parseWorkerPort("37704")).toBe(37704);
    expect(parseWorkerPort(" 37704 ")).toBe(37704);
  });

  it("continues to accept numeric worker ports", () => {
    expect(parseWorkerPort(37777)).toBe(37777);
  });

  it("rejects invalid worker port values", () => {
    expect(parseWorkerPort(undefined)).toBeNull();
    expect(parseWorkerPort("not-a-port")).toBeNull();
    expect(parseWorkerPort("37704abc")).toBeNull();
    expect(parseWorkerPort(0)).toBeNull();
    expect(parseWorkerPort(-1)).toBeNull();
  });
});
