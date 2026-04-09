import { afterEach, describe, expect, it, vi } from "vitest";
import { logEvent } from "@/services/telemetry/logger";

describe("logEvent", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("writes info logs with console.info", () => {
    const spy = vi.spyOn(console, "info").mockImplementation(() => undefined);

    logEvent("info", "Info message", { ok: true });

    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("writes warn logs with console.warn", () => {
    const spy = vi.spyOn(console, "warn").mockImplementation(() => undefined);

    logEvent("warn", "Warn message");

    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("writes error logs with console.error", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => undefined);

    logEvent("error", "Error message");

    expect(spy).toHaveBeenCalledTimes(1);
  });
});
