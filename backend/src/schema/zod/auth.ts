import { UserSchema, EncryptionKeySchema } from "../generated";

/** Redis에 저장하는 사용자와 암호화 토큰의 구조. Prisma 생성 스키마를 재사용합니다. */
export const cachedUserSchema = UserSchema.extend({
    encryptedToken: EncryptionKeySchema,
});
