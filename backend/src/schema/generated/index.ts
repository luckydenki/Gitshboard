import { z } from "zod";
import type { Prisma } from "@prisma/client";

/////////////////////////////////////////
// HELPER FUNCTIONS
/////////////////////////////////////////

/////////////////////////////////////////
// ENUMS
/////////////////////////////////////////

export const TransactionIsolationLevelSchema = z.enum([
    "ReadUncommitted",
    "ReadCommitted",
    "RepeatableRead",
    "Serializable",
]);

export const UserScalarFieldEnumSchema = z.enum(["id", "githubId", "githubUsername"]);

export const EncryptionKeyScalarFieldEnumSchema = z.enum([
    "userId",
    "version",
    "ciphertext",
    "iv",
    "authTag",
]);

export const SortOrderSchema = z.enum(["asc", "desc"]);

export const QueryModeSchema = z.enum(["default", "insensitive"]);
/////////////////////////////////////////
// MODELS
/////////////////////////////////////////

/////////////////////////////////////////
// USER SCHEMA
/////////////////////////////////////////

export const UserSchema = z.object({
    id: z.number().int(),
    githubId: z.number().int(),
    githubUsername: z.string(),
});

export type User = z.infer<typeof UserSchema>;

/////////////////////////////////////////
// ENCRYPTION KEY SCHEMA
/////////////////////////////////////////

export const EncryptionKeySchema = z.object({
    userId: z.number().int(),
    version: z.number().int(),
    ciphertext: z.string(),
    iv: z.string(),
    authTag: z.string(),
});

export type EncryptionKey = z.infer<typeof EncryptionKeySchema>;
