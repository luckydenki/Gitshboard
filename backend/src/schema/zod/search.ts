import z from "zod";

const searchQuerySchema = z.object({
    q: z.string().refine((value) => value.trim().length > 0),
    page: z
        .string()
        .regex(/^\d+$/)
        .default("1")
        //입력값이 undefined면 1을 사용함
        .transform(Number)
        //transform 검증 문자열을 다른 타입으로 변환한다.
        .refine((value) => Number.isSafeInteger(value) && value >= 1),
    //refine :  직접 작성한 조건으로 검증한다. true를 반환하면 통과
    per_page: z
        .string()
        .regex(/^\d+$/)
        .default("12")
        .transform(Number)
        .refine((value) => value >= 1 && value <= 100),
});

export { searchQuerySchema };
