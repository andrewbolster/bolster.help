// The tools reachable through the public proxy: everything in the snapshot except
// the tools excluded because a call has a real-world cost or side effect.

import { describe, expect, it } from "vitest";

import snapshot from "../../web/src/tools.json";
import { ALLOWED_TOOLS, EXCLUDED_TOOLS } from "../../worker/src/allowlist.js";

const names = snapshot.tools.map((tool) => tool.name);

describe("allowlist", () => {
  it.each(["bolster_get_precipitation", "send_contact_message"])("keeps %s out of the public proxy", (name) => {
    expect(names).toContain(name);
    expect(ALLOWED_TOOLS.has(name)).toBe(false);
  });

  it("allows every other tool in the snapshot", () => {
    const expected = names.filter((name) => !(name in EXCLUDED_TOOLS));
    expect([...ALLOWED_TOOLS].sort()).toEqual(expected.sort());
  });

  it("gives every exclusion a reason and names only tools that exist", () => {
    for (const [name, reason] of Object.entries(EXCLUDED_TOOLS)) {
      expect(names).toContain(name);
      expect(reason.length).toBeGreaterThan(10);
    }
  });
});
