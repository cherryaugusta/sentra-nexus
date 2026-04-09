import { describe, expect, it } from "vitest";
import { caseSchema } from "@/domain/validators/case-validator";
import { seededCases } from "@/data/seed/cases";

describe("case schema contract", () => {
  it("accepts seeded case data", () => {
    const parsed = caseSchema.safeParse(seededCases[0]);
    expect(parsed.success).toBe(true);
  });
});
