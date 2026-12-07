import { z } from "zod";

export const readmeLocaleSchema = z.preprocess(
    (value) => String(value ?? "en"),
    z.enum(["ko", "en", "jp"]),
);

export const readmeUsernameSchema = z.preprocess(
    (value) => String(value ?? ""),
    z.string().refine((value) => value.trim().length > 0),
);
