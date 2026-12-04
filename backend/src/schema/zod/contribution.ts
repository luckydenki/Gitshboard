import { z } from "zod";

const contributionDateSchema = z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/)
    .refine((value) => Number.isFinite(Date.parse(value)));

export const contributionParamsSchema = z.object({
    login: z.string().regex(/^[a-z\d][a-z\d-]{0,38}$/i),
});

export const contributionQuerySchema = z
    .object({
        from: contributionDateSchema,
        to: contributionDateSchema,
    })
    .refine((value) => Date.parse(value.from) <= Date.parse(value.to));
