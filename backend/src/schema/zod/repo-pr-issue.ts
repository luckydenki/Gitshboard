import { z } from "zod";

export const repoPrIssueParamsSchema = z.object({
    owner: z
        .string()
        .regex(/^[\w-]+$/)
        .max(39),
    repo: z
        .string()
        .regex(/^[\w.-]+$/)
        .max(100)
        .refine((value) => ![".", ".."].includes(value)),
});

export const repoPrIssueQuerySchema = z
    .object({
        timezone: z.string().max(100).default("Asia/Seoul"),
    })
    .strict();

export const repoPrIssueTimezoneSchema = z.string().refine((value) => {
    try {
        new Intl.DateTimeFormat("ko", { timeZone: value });
        return true;
    } catch {
        return false;
    }
});
