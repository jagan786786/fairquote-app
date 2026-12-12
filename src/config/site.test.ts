import { afterEach, describe, expect, it, vi } from "vitest";

describe("siteConfig.appUrl", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("drops a trailing slash so app links don't double up", async () => {
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "https://app.example.com/");
    const { appLinks } = await import("./site");
    expect(appLinks.calculator).toBe("https://app.example.com/calculator");
  });

  it("falls back to the local app in development", async () => {
    vi.stubEnv("NEXT_PUBLIC_APP_URL", "");
    const { siteConfig } = await import("./site");
    expect(siteConfig.appUrl).toBe("http://localhost:3000");
  });
});
