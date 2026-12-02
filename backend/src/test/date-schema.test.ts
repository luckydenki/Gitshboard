import { describe, expect, it } from "vitest";
import { dateYYYYMMDDSchema, dateKebabCaseSchema } from "../schema/zod/date";
import {
    isYYYYMMDD,
    isDateKebabCase,
    parseDateToKebabCase,
    parseDateToYYYYMMDD,
} from "../utils/parseDate";

describe("공통 날짜 형식 검증", () => {
    it.each([
        ["20261202", true, false],
        ["2026-12-02", false, true],
        ["20269999", true, false],
        ["2026-99-99", false, true],
        ["2026122", false, false],
        ["2026-1-02", false, false],
        [" 20261202", false, false],
        ["", false, false],
    ])("%s", (value, compact, kebab) => {
        expect(dateYYYYMMDDSchema.safeParse(value).success).toBe(compact);
        expect(dateKebabCaseSchema.safeParse(value).success).toBe(kebab);
        expect(isYYYYMMDD(value)).toBe(compact);
        expect(isDateKebabCase(value)).toBe(kebab);
    });

    it.each([undefined, null, 20261202, ["20261202"], {}])("rejects non-string %j", (value) => {
        expect(dateYYYYMMDDSchema.safeParse(value).success).toBe(false);
        expect(dateKebabCaseSchema.safeParse(value).success).toBe(false);
    });

    it("preserves date conversion and errors", () => {
        expect(parseDateToKebabCase("20261202")).toBe("2026-12-02");
        expect(parseDateToYYYYMMDD("2026-12-02")).toBe("20261202");
        expect(() => parseDateToKebabCase("2026-12-02")).toThrow(
            "입력 값이 YYYYMMDD 형식이 아닙니다.",
        );
        expect(() => parseDateToYYYYMMDD("20261202")).toThrow(
            "입력 값이 YYYY-MM-DD 형식이 아닙니다.",
        );
    });
});
