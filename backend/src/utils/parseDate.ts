import { dateYYYYMMDDSchema, dateKebabCaseSchema } from "../schema/zod/date";

/**
 * isYYYYMMDD: 날짜 문자열의 YYYYMMDD 형식만 확인합니다.
 * @param value 검사할 문자열.
 * @returns 숫자 8자리이면 true. 실제 달력 날짜는 검사하지 않습니다.
 * @example isYYYYMMDD("20261202") // true
 * @example isYYYYMMDD("2026-12-02") // false
 * @see backend/src/test/date-schema.test.ts
 */
export const isYYYYMMDD = (value: string): boolean => {
    return dateYYYYMMDDSchema.safeParse(value).success;
};

/**
 * isDateKebabCase: 날짜 문자열의 YYYY-MM-DD 형식만 확인합니다.
 * @param value 검사할 문자열.
 * @returns 지정된 형식이면 true. 실제 달력 날짜는 검사하지 않습니다.
 * @example isDateKebabCase("2026-12-02") // true
 * @example isDateKebabCase("20261202") // false
 * @see backend/src/test/date-schema.test.ts
 */
export const isDateKebabCase = (value: string): boolean => {
    return dateKebabCaseSchema.safeParse(value).success;
};

/**
 * YYYYMMDD 형식의 문자열을 YYYY-MM-DD 형식으로 변환합니다.
 *
 * @param value - 구분자 없이 숫자 8자리로 표현한 날짜 문자열.
 * @returns 하이픈으로 연도, 월, 일을 구분한 문자열.
 * @throws 입력이 숫자 8자리 형식이 아니면 Error를 던집니다.
 * @remarks
 * 실제 달력 날짜의 유효성은 검사하지 않습니다. 예를 들어 `20269999`도 변환합니다.
 * 시간대 변환이나 입력값 변경 없이 문자열의 위치만 사용합니다.
 * @example
 * ```ts
 * parseDateToKebabCase("20261207"); // "2026-12-07"
 * parseDateToKebabCase("20269999"); // "2026-99-99"
 * ```
 */
export const parseDateToKebabCase = (value: string): string => {
    if (!isYYYYMMDD(value)) {
        throw new Error("입력 값이 YYYYMMDD 형식이 아닙니다.");
    }

    const year = value.substring(0, 4);
    const month = value.substring(4, 6);
    const day = value.substring(6, 8);

    const date = `${year}-${month}-${day}`;

    return date;
};

/** 
 * YYYY-MM-DD 형식의 문자열을 YYYYMMDD 형식으로 변환합니다.
 *
 * @throws {Error} - 입력 값이 YYYY-MM-DD 형식이 아닌 경우
 * @param value 
 * @returns {string} - 변환된 YYYYMMDD 형식의 문자열

*/
export const parseDateToYYYYMMDD = (value: string): string => {
    if (!isDateKebabCase(value)) {
        throw new Error("입력 값이 YYYY-MM-DD 형식이 아닙니다.");
    }

    const year = value.substring(0, 4);
    const month = value.substring(5, 7);
    const day = value.substring(8, 10);

    const date = `${year}${month}${day}`;

    return date;
};
