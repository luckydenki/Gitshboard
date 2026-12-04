import { z } from "zod";

export const userDevelopStyleParamsSchema = z.object({
    login: z
        .string()
        .regex(/^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i)
        .refine((value) => !value.includes("--")),
});

export const userDevelopStyleQuerySchema = z
    .object({ timezone: z.string().default("Asia/Seoul") })
    .strict();

export const userDevelopStyleTimezoneSchema = z.string().refine((value) => {
    try {
        new Intl.DateTimeFormat("en", { timeZone: value });
        return true;
    } catch {
        return false;
    }
});
