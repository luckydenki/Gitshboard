import { z } from "zod";

export const repoCommitStatusScopeSchema = z
    .enum(["rolling_year", "all"], {
        error: "전적 범위는 rolling_year 또는 all이어야 합니다.",
    })
    .default("rolling_year");

export const repoCommitStatusTimezoneSchema = z
    .string({ error: "저장소 주소 또는 시간대가 잘못되었습니다." })
    .max(100, "저장소 주소 또는 시간대가 잘못되었습니다.")
    .default("Asia/Seoul")
    .refine((value) => {
        try {
            new Intl.DateTimeFormat("en-US", { timeZone: value });
            return true;
        } catch {
            return false;
        }
    }, "유효한 IANA 시간대를 입력해 주세요.");
