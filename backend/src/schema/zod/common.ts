import { z } from "zod";
import type { CommonErrorResponse as CommonErrorResponseType } from "../../types/middlewares/common";

export const CommonErrorResponse = z.object({
    status: z.number().int(),
    title: z.string(),
    type: z.string(),
    detail: z.string().optional(),
    instance: z.string().optional(),
    detailCode: z.string().optional(),
}) satisfies z.ZodType<Omit<CommonErrorResponseType, "status"> & { status: number }>;
