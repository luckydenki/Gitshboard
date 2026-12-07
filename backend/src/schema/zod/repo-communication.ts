import { z } from "zod";

export const repoCommunicationParamsSchema = z.object({
    owner: z
        .string()
        .regex(/^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/i)
        .refine((value) => !value.includes("--")),
    repo: z
        .string()
        .regex(/^[a-z0-9_.-]{1,100}$/i)
        .refine((value) => ![".", ".."].includes(value)),
    endpoint: z.string(),
});

export const repoCommunicationEndpointSchema = z.enum([
    "contributors",
    "onboarding",
    "discussions",
    "releases",
]);

export const repoCommunicationQuerySchema = z.object({}).strict();
