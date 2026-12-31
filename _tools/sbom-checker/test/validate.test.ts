import { describe, expect, spyOn, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { analyse } from "../src/analyse";
import { detect, parseSbom } from "../src/detect";
import type { DetectedSbom, Json, JsonObject } from "../src/types";
import { describePath, MAX_ISSUES, validateSchema } from "../src/validate";

const samples = join(import.meta.dir, "fixtures", "samples");
const read = (f: string) => {
  const buf = readFileSync(join(samples, f));
  return (f.endsWith(".gz") ? gunzipSync(buf) : buf).toString("utf8");
};

describe("format detection", () => {
  test.each([
    ["cdx-1.2-valid-metadata-author.json", "cyclonedx", "1.2"],
    ["cdx-1.3-dependencytrack.json", "cyclonedx", "1.3"],
    ["cdx-1.5-hello-world.json", "cyclonedx", "1.5"],
    ["cdx-1.6-trivy.json", "cyclonedx", "1.6"],
    ["cdx-1.7-sample.json", "cyclonedx", "1.7"],
    ["spdx-2.2-example.json", "spdx", "2.2"],
    ["spdx-2.3-trivy.json", "spdx", "2.3"],
    ["spdx-3.0.0-yocto.json.gz", "spdx3", "3.0.0"],
    ["spdx-3.0.1-yocto.json.gz", "spdx3", "3.0.1"],
  ])("%s is %s %s", (file, format, version) => {
    const r = parseSbom(read(file));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.sbom.format).toBe(format as never);
    expect(r.sbom.schemaVersion).toBe(version);
  });

  test("explains XML, tag-value, non-JSON and non-objects", () => {
    expect(parseSbom("<bom/>")).toMatchObject({ ok: false, error: expect.stringContaining("XML") });
    expect(parseSbom("SPDXVersion: SPDX-2.3\nDataLicense: CC0-1.0")).toMatchObject({ ok: false, error: expect.stringContaining("tag-value") });
    expect(parseSbom("{nope")).toMatchObject({ ok: false, error: expect.stringContaining("not valid JSON") });
    expect(parseSbom("[1,2]")).toMatchObject({ ok: false });
    expect(parseSbom("")).toMatchObject({ ok: false });
  });

  test("unwraps an in-toto attestation", () => {
    const r = parseSbom(JSON.stringify({ _type: "https://in-toto.io/Statement/v1", predicateType: "https://cyclonedx.org/bom", predicate: { bomFormat: "CycloneDX", specVersion: "1.6" } }));
    expect(r.ok && r.sbom.format).toBe("cyclonedx");
  });

  test("a later SPDX 3.0.x patch is unsupported until its schema is supplied", () => {
    const d = detect({ "@context": "https://spdx.org/rdf/3.0.2/spdx-context.jsonld", "@graph": [{ type: "CreationInfo", specVersion: "3.0.2" }] });
    expect(d.schemaVersion).toBeNull();
  });

  test("an SPDX 3 pre-release layout is reported, not validated", async () => {
    const d = detect({ spdxVersion: "SPDX-3.0", elements: [] });
    expect(d.format).toBe("spdx3");
    expect(await validateSchema(d)).toMatchObject({ status: "unsupported" });
  });
});

describe("schema validation", () => {
  for (const file of readdirSync(samples).filter((f) => !f.includes("invalid"))) {
    test(`${file} is valid`, async () => {
      const r = parseSbom(read(file));
      if (!r.ok) throw new Error(r.error);
      const v = await validateSchema(r.sbom);
      expect(v.status === "invalid" ? v.issues : v.status).toBe("valid");
    });
  }

  test("reports where and why a document is invalid", async () => {
    const r = parseSbom(read("cdx-1.6-invalid-component-type.json"));
    if (!r.ok) throw new Error(r.error);
    const v = await validateSchema(r.sbom);
    expect(v.status).toBe("invalid");
    if (v.status !== "invalid") return;
    expect(v.issues[0]!.path).toBe("/components/0/type");
    expect(v.issues[0]!.location).toContain("components[0]");
    expect(v.issues[0]!.message).toContain("must be one of");
  });

  test("names misplaced properties and bad formats", async () => {
    const d = detect({ bomFormat: "CycloneDX", specVersion: "1.6", metadata: { timestamp: "yesterday" }, components: [{ type: "library", name: "x", bogus: true }] });
    const v = await validateSchema(d);
    if (v.status !== "invalid") throw new Error(v.status);
    const messages = v.issues.map((i) => `${i.location}: ${i.message}`);
    expect(messages).toContainEqual(expect.stringContaining('metadata → timestamp: Value is not a valid date-time'));
    expect(messages).toContainEqual(expect.stringContaining('Property "bogus" is not allowed'));
  });

  const cdx = (rest: JsonObject) => detect({ bomFormat: "CycloneDX", specVersion: "1.6", version: 1, ...rest });
  const component = (name: string, rest: JsonObject = {}): JsonObject => ({ type: "library", name, version: "1", ...rest });
  const issues = async (sbom: DetectedSbom) => {
    const v = await validateSchema(sbom);
    return v.status === "invalid" ? v.issues.map((i) => `${i.path}: ${i.message}`) : v.status;
  };

  test("reports a repeated item at its list, whatever the order of its keys", async () => {
    const reordered = { version: "1", name: "a", type: "library" };
    expect(await issues(cdx({ components: [component("a"), component("b"), reordered, component("c")] }))).toEqual([
      "/components: Items must be unique (items 0 and 2 are identical).",
    ]);
    const inner = component("outer", { components: [component("b"), component("a"), component("a")] });
    expect(await issues(cdx({ components: [inner] }))).toEqual([
      "/components/0/components: Items must be unique (items 1 and 2 are identical).",
    ]);
    const dependencies: JsonObject[] = [{ ref: "a", dependsOn: ["b", "c", "b"] }, { ref: "b" }, { ref: "b" }];
    expect(await issues(cdx({ dependencies }))).toEqual([
      "/dependencies/0/dependsOn: Items must be unique (items 0 and 2 are identical).",
      "/dependencies: Items must be unique (items 1 and 2 are identical).",
    ]);
  });

  test("items that differ only far below the surface are not repeats", async () => {
    const nested = (leaf: string) => ["d", "c", "b", "a"].reduce((inner, name) => component(name, { components: [inner] }), component(leaf));
    expect(await issues(cdx({ components: [nested("x"), nested("y")] }))).toBe("valid");
    expect(await issues(cdx({ components: [nested("x"), nested("y"), nested("x")] }))).toEqual([
      "/components: Items must be unique (items 0 and 2 are identical).",
    ]);
  });

  test("reads twice as many components about twice as often", async () => {
    const reads = async (n: number) => {
      let count = 0;
      const components = Array.from({ length: n }, (_, i) =>
        Object.defineProperty(component(`c${i}`), "version", { enumerable: true, get: () => (count++, String(i)) }));
      expect(await issues(cdx({ components }))).toBe("valid");
      return count;
    };
    expect(await reads(400)).toBeLessThan(3 * (await reads(200)));
  });

  test("a deeply nested document is not written out again for every level", async () => {
    const reads = async (depth: number) => {
      let count = 0;
      const counted = (name: string, rest: JsonObject = {}) =>
        Object.defineProperty(component(name, rest), "version", { enumerable: true, get: () => (count++, "1") });
      let inner = counted("leaf");
      for (let i = 0; i < depth; i++) inner = counted(`n${i}`, { components: [counted(`side${i}`), inner] });
      expect(await issues(cdx({ components: [inner] }))).toBe("valid");
      return count;
    };
    expect(await reads(200)).toBeLessThan(3 * (await reads(100)));
  });

  const badLicences = (n: number) =>
    cdx({ components: Array.from({ length: n }, (_, i) => component(`c${i}`, { licenses: [{ license: { id: "Not a licence" } }] })) });

  test("counts every error and shows the first ones", async () => {
    const v = await validateSchema(badLicences(200));
    if (v.status !== "invalid") throw new Error(v.status);
    expect(v.totalIssues).toBe(3 * 200);
    expect(v.issues).toHaveLength(MAX_ISSUES);
    expect(v.issues[0]).toMatchObject({ path: "/components/0/licenses/0/license/id", location: 'components[0] "c0" → licenses[0] → license → id' });
    expect(v.issues[0]!.message).toStartWith('Value must be one of: "0BSD"');
  });

  test("does not go through the other errors again for each error", async () => {
    let steps = 0;
    let written = 0;
    const { concat } = Array.prototype;
    const { startsWith } = String.prototype;
    const { stringify } = JSON;
    const spies = [
      spyOn(Array.prototype, "concat").mockImplementation(function (this: unknown[], ...more: unknown[]) {
        steps += this.length;
        return concat.apply(this, more);
      }),
      spyOn(String.prototype, "startsWith").mockImplementation(function (this: string, ...search: [string, number?]) {
        steps++;
        return startsWith.apply(this, search);
      }),
      spyOn(JSON, "stringify").mockImplementation((...args: unknown[]) => {
        const text = stringify(...(args as [unknown]));
        written += text?.length ?? 0;
        return text;
      }),
    ];
    try {
      const v = await validateSchema(badLicences(400));
      if (v.status !== "invalid") throw new Error(v.status);
      expect(steps).toBeLessThan(10 * v.totalIssues);
      // Nor does it write out the hundreds of licences that would be right.
      expect(written).toBeLessThan(300 * v.totalIssues);
    } finally {
      for (const spy of spies) spy.mockRestore();
    }
  });

  test("an error in item 10 does not explain one in item 1", async () => {
    const summaries = async (broken: number) => {
      const references: JsonObject[] = Array.from({ length: 12 }, (_, i) => ({ ref: `r${i}` }));
      references[broken] = {};
      references[10] = { ref: 5 };
      const workflows = [{ "bom-ref": "w", uid: "w", taskTypes: ["build"], resourceReferences: references }];
      const found = await issues(cdx({ formulation: [{ "bom-ref": "f", workflows }] }));
      return (found as string[]).filter((i) => i.includes(`/resourceReferences/${broken}:`)).length;
    };
    expect(await summaries(1)).toBe(await summaries(2));
  });

  test("unknown CycloneDX version is unsupported, not invalid", async () => {
    expect(await validateSchema(detect({ bomFormat: "CycloneDX", specVersion: "9.9" }))).toMatchObject({ status: "unsupported" });
  });

  test("describePath names array members", () => {
    const data: Json = { components: [{ name: "a" }, { name: "lodash", licenses: [{}] }] };
    expect(describePath("/components/1/licenses/0", data)).toBe('components[1] "lodash" → licenses[0]');
    expect(describePath("", data)).toBe("document root");
  });
});

describe("analyse", () => {
  test("runs every framework on a real document", async () => {
    const a = await analyse(read("cdx-1.6-trivy.json"), "trivy.json");
    if (!a.ok) throw new Error(a.error);
    expect(a.frameworks.map((f) => f.id)).toHaveLength(4);
    for (const f of a.frameworks) {
      expect(f.findings.length).toBeGreaterThan(0);
      expect(f.summary.error).toBe(0);
    }
    expect(a.inventory.components).toBeGreaterThan(0);
  });

  test("never throws on hostile shapes", async () => {
    const shapes = [
      { bomFormat: "CycloneDX", specVersion: "1.6", components: "x", metadata: 5, dependencies: [null, 1, "a"] },
      { bomFormat: "CycloneDX", specVersion: "1.6", components: [null, 1, [], { name: 5, supplier: "x", hashes: {}, licenses: [null] }] },
      { spdxVersion: "SPDX-2.3", packages: [null, { name: [] }], relationships: {}, creationInfo: [] },
      { "@context": "https://spdx.org/rdf/3.0.1/spdx-context.jsonld", "@graph": [null, 1, { type: 7 }, { type: "software_Package", originatedBy: 3 }] },
    ];
    for (const s of shapes) {
      const a = await analyse(JSON.stringify(s), "hostile.json");
      expect(a.ok).toBe(true);
      if (a.ok) for (const f of a.frameworks) expect(f.summary.error, `${f.id} on ${JSON.stringify(s)}`).toBe(0);
    }
  });
});
