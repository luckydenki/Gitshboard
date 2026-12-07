import { z } from "zod";

/**
 * createNullableMetricSchema: 수집 상태, nullable 집계값, 선택적 사유를 검증한다.
 * @param valueSchema 집계값에 적용할 Zod 스키마.
 * @returns 기존 커밋·Communication 집계 계약을 표현하는 객체 스키마.
 * @example createNullableMetricSchema(z.number()).parse({ status: "partial", value: null });
 * @see frontend/test/response-validation.test.ts
 */
export function createNullableMetricSchema<Schema extends z.ZodType>(valueSchema: Schema) {
    return z.object({
        status: z.enum(["complete", "partial", "unavailable"]),
        value: valueSchema.nullable(),
        reason: z.string().optional(),
    });
}

/**
 * createMetricSchema: PR·Issue 집계의 상태별 데이터 계약을 검증한다.
 * @param valueSchema complete 상태에서 필수인 실제 집계값의 스키마.
 * @returns complete는 실제 값, partial·unavailable은 null과 필수 사유를 요구하는 스키마.
 * @example createMetricSchema(z.number()).parse({ status: "unavailable", value: null, reason: "No data" });
 * @see frontend/test/response-validation.test.ts
 */
export function createMetricSchema<Schema extends z.ZodType>(valueSchema: Schema) {
    return z.discriminatedUnion("status", [
        z.object({ status: z.literal("complete"), value: valueSchema }),
        z.object({
            status: z.enum(["partial", "unavailable"]),
            value: z.null(),
            reason: z.string(),
        }),
    ]);
}
