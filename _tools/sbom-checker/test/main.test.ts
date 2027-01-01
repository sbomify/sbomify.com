import { afterEach, beforeEach, expect, test } from "bun:test";

// main.ts looks for the checker's root element when it loads; there is no page here.
const g = globalThis as { document?: unknown; Worker?: unknown };
g.document ??= { getElementById: () => null };
const { analyseInWorker, init, readText, stopWorker } = await import("../src/main");

const RealWorker = g.Worker;
let workers: FakeWorker[] = [];
class FakeWorker {
  onmessage?: (e: unknown) => void;
  onerror?: () => void;
  sent: { id: number }[] = [];
  terminated = false;
  constructor() {
    workers.push(this);
  }
  postMessage(m: { id: number }) {
    this.sent.push(m);
  }
  terminate() {
    this.terminated = true;
  }
}
beforeEach(() => {
  workers = [];
  g.Worker = FakeWorker;
});
afterEach(() => {
  stopWorker();
  g.Worker = RealWorker;
});

test("a stopped check settles, and the next one gets a new worker", async () => {
  const stuck = analyseInWorker("w.js", "{}", "slow.json");
  stopWorker();
  expect(await stuck).toBeNull();
  expect(workers[0]!.terminated).toBe(true);

  const next = analyseInWorker("w.js", "{}", "quick.json");
  const result = { ok: false, name: "quick.json", error: "empty" };
  workers[1]!.onmessage!({ data: { id: workers[1]!.sent[0]!.id, result } });
  expect(await next).toEqual(result as never);
});

test("a worker that fails reports it for every open check", async () => {
  const open = [analyseInWorker("w.js", "{}", "a.json"), analyseInWorker("w.js", "{}", "b.json")];
  workers[0]!.onerror!();
  expect(await Promise.all(open)).toMatchObject([{ errorKind: "worker_failed" }, { errorKind: "worker_failed" }]);
});

test("the size limit holds for what a gzip file unpacks to", async () => {
  const gz = (text: string) => new Blob([Bun.gzipSync(text)]);
  expect(await readText(gz("{}"), true, 10)).toBe("{}");
  expect(await readText(gz("0123456789"), true, 10)).toBe("0123456789");
  expect(await readText(gz(" ".repeat(100_000)), true, 1000)).toBeNull();
  await expect(readText(new Blob(["{}"]), true)).rejects.toThrow();
});

/** The checker page, reduced to what choosing a document needs. */
function page() {
  const el = (extra = {}) =>
    Object.assign(new EventTarget(), { dataset: {}, classList: { add() {}, remove() {} }, textContent: "", focus() {}, replaceChildren() {} }, extra);
  const parts: Record<string, ReturnType<typeof el>> = {};
  const part = (selector: string) => (parts[selector] ??= el());
  const example = el({ dataset: { checkerExample: "/example.cdx.json" } });
  init(el({ dataset: { worker: "w.js" }, querySelector: part, querySelectorAll: () => [example] }) as never);
  return {
    status: () => part("[data-checker-status]").textContent,
    example: () => example.dispatchEvent(new Event("click")),
    cancel: () => part("[data-checker-cancel]").dispatchEvent(new Event("click")),
    file: (name: string, text: () => Promise<string>) =>
      Object.assign(part("[data-checker-file]"), { files: [{ name, size: 2, text }] }).dispatchEvent(new Event("change")),
  };
}

for (const older of ["example", "file"]) {
  for (const outcome of ["loads", "fails"]) {
    test(`an older ${older} that ${outcome} late is dropped after a newer choice or a cancel`, async () => {
      const realFetch = globalThis.fetch;
      try {
        for (const newer of ["file", "cancel"]) {
          let settle!: () => void;
          const late = new Promise<string>((resolve, reject) => (settle = () => (outcome === "loads" ? resolve("{}") : reject(new Error("gone")))));
          globalThis.fetch = (() => late.then((text) => new Response(text))) as never;
          workers = [];
          const p = page();
          if (older === "example") p.example();
          else p.file("late.json", () => late);
          if (newer === "file") p.file("own.json", async () => "{}");
          else p.cancel();
          await Bun.sleep(1);
          settle();
          await Bun.sleep(1);
          expect(p.status()).toBe(newer === "file" ? "Checking own.json…" : "Check cancelled.");
          expect(workers.map((w) => w.terminated)).toEqual(newer === "file" ? [false] : []);
          stopWorker();
        }
      } finally {
        globalThis.fetch = realFetch;
      }
    });
  }
}
