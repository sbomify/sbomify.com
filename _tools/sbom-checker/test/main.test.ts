import { afterEach, beforeEach, expect, test } from "bun:test";

// main.ts looks for the checker's root element when it loads; there is no page here.
const g = globalThis as { document?: unknown; Worker?: unknown };
g.document ??= { getElementById: () => null };
const { analyseInWorker, readText, stopWorker } = await import("../src/main");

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
