import { z } from "zod";

export const repoPopularIssuesParamsSchema = z.object({
    owner: z
        .string()
        .regex(/^[a-zA-Z0-9_.-]{1,100}$/)
        .max(39),
    repo: z
        .string()
        .regex(/^[a-zA-Z0-9_.-]{1,100}$/)
        .refine((value) => ![".", ".."].includes(value)),
});

export const repoPopularIssuesQuerySchema = z.object({}).strict();
