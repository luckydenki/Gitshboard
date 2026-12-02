import { z } from "zod";

/** YYYYMMDD 문자열 형식만 검사하며 실제 날짜의 유효성은 검사하지 않습니다. */
export const dateYYYYMMDDSchema = z.string().regex(/^\d{8}$/);

/** YYYY-MM-DD 문자열 형식만 검사하며 실제 날짜의 유효성은 검사하지 않습니다. */
export const dateKebabCaseSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
