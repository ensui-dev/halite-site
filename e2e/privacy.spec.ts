import { expect, test } from "@playwright/test";
import { ADDRESSES } from "./pages.ts";

// Nothing to consent to (site.md §2): no cookies, no storage, no third-party requests.
for (const [path] of ADDRESSES) {
  test(`${path} sets no cookies, stores nothing and asks no one else for anything`, async ({ page, context, baseURL }) => {
    const origin = new URL(baseURL ?? "").origin;
    const elsewhere: string[] = [];
    page.on("request", (r) => {
      if (new URL(r.url()).origin !== origin) elsewhere.push(r.url());
    });
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    expect(elsewhere).toEqual([]);
    expect(await context.cookies()).toEqual([]);
    const stored = await page.evaluate(async () => ({
      cookie: document.cookie,
      local: localStorage.length,
      session: sessionStorage.length,
      databases: (await indexedDB.databases()).length,
      caches: (await caches.keys()).length,
      workers: (await navigator.serviceWorker.getRegistrations()).length,
    }));
    expect(stored).toEqual({ cookie: "", local: 0, session: 0, databases: 0, caches: 0, workers: 0 });
  });
}
