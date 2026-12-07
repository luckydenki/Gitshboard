import { describe, expect, expectTypeOf, it } from "vitest";
import { z } from "zod";
import { QueryKeys, QueryKeySchema } from "../app/types/queryKey/query-key-enum";

describe("쿼리 키 스키마", () => {
    it.each(Object.entries(QueryKeys))("기존 %s 캐시 키를 검증한다", (_name, value) => {
        expect(QueryKeySchema.parse(value)).toBe(value);
    });

    it.each(["asd", "USER_DEVELOP_STYLE", "unknown-key", "", null, undefined, 123])(
        "등록되지 않은 키를 거부한다: %s",
        (value) => expect(QueryKeySchema.safeParse(value).success).toBe(false),
    );

    it("기존 프로퍼티 접근과 실제 캐시 키 문자열을 유지한다", () => {
        expect(QueryKeys.AUTH_CHECK).toBe("auth-check");
        expect(QueryKeys.SEARCH_RESULT).toBe("search-results");
        expect(QueryKeys.USER_DEVELOP_STYLE).toBe("user-develop-style");
        expect(new Set(Object.values(QueryKeys)).size).toBe(Object.keys(QueryKeys).length);
        expectTypeOf<QueryKeys>().toEqualTypeOf<z.infer<typeof QueryKeySchema>>();
        expectTypeOf(QueryKeys.AUTH_CHECK).toEqualTypeOf<"auth-check">();
    });
});
