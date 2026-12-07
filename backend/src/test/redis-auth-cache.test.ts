import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import type { Response } from "express";
import type { AuthRequest } from "../types/middlewares/auth";
import { cachedUserSchema } from "../schema/zod/auth";

const mocks = vi.hoisted(() => ({
    get: vi.fn(),
    set: vi.fn(),
    user: vi.fn(),
    key: vi.fn(),
    decrypt: vi.fn(),
}));
vi.mock("../infra/redis/redisClient", () => ({ redisClient: { get: mocks.get, set: mocks.set } }));
vi.mock("../app", () => ({ prisma: {} }));
vi.mock("../repository/user.repository", () => ({
    default: { getUserById: mocks.user, getEncryptionKeyByUserId: mocks.key },
}));
vi.mock("../utils/encrypt", () => ({ getDecryptToken: mocks.decrypt }));
import redisRepository from "../repository/redis.repository";
import { authUser } from "../middlewares/auth.middleware";

const user = { id: 1, githubId: 2, githubUsername: "octocat" };
const key = { userId: 1, version: 1, ciphertext: "ciphertext", iv: "iv", authTag: "tag" };

beforeEach(() => {
    vi.resetAllMocks();
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
    mocks.user.mockResolvedValue(user);
    mocks.key.mockResolvedValue(key);
    mocks.decrypt.mockReturnValue("decrypted-token");
    mocks.set.mockResolvedValue("OK");
});
afterEach(() => vi.restoreAllMocks());

describe("Redis 읽기 검증", () => {
    it.each([JSON.stringify({ svg: "<svg/>" }), "123", "null", "[]", "broken JSON"])(
        "문자열 캐시가 아니면 캐시 미스로 처리한다: %s",
        async (raw) => {
            mocks.get.mockResolvedValue(raw);
            expect(await redisRepository.get("svg", z.string())).toBeNull();
        },
    );
    it("정상 문자열과 사용자 객체를 스키마에서 추론한 타입으로 반환한다", async () => {
        mocks.get.mockResolvedValueOnce(JSON.stringify("<svg/>"));
        expect(await redisRepository.get("svg", z.string())).toBe("<svg/>");
        const cached = { ...user, encryptedToken: key };
        mocks.get.mockResolvedValueOnce(JSON.stringify(cached));
        expect(await redisRepository.get("user", cachedUserSchema)).toEqual(cached);
    });
    it("캐시 부재와 Redis 오류는 캐시 미스로 처리한다", async () => {
        mocks.get.mockResolvedValueOnce(null).mockRejectedValueOnce(new Error("offline"));
        expect(await redisRepository.get("svg", z.string())).toBeNull();
        expect(await redisRepository.get("svg", z.string())).toBeNull();
    });
    it("통계 객체도 스키마를 전달해 검증한다", async () => {
        mocks.get.mockResolvedValue(JSON.stringify({ total: 3 }));
        expect(await redisRepository.get("stats", z.object({ total: z.number() }))).toEqual({
            total: 3,
        });
    });
});

describe("사용자 인증 캐시", () => {
    it.each([
        { ...user, encryptedToken: key },
        { ...user, githubUsername: 123, encryptedToken: key },
        { ...user, encryptedToken: null },
        { ...user, encryptedToken: { ...key, version: "1" } },
    ])("유효한 캐시만 사용하고 나머지는 DB에서 다시 조회한다: %j", async (cached) => {
        const valid = cachedUserSchema.safeParse(cached).success;
        mocks.get.mockResolvedValue(JSON.stringify(cached));
        const request = { decoded_token: { userId: 1, githubId: 2 } } as unknown as AuthRequest;
        const response = { status: vi.fn().mockReturnThis(), json: vi.fn() } as unknown as Response;
        const next = vi.fn();
        await authUser(request, response, next);
        expect(next).toHaveBeenCalledExactlyOnceWith();
        expect(response.status).not.toHaveBeenCalled();
        expect(request.user).toEqual({ ...user, githubAccessToken: "decrypted-token" });
        expect(mocks.user).toHaveBeenCalledTimes(valid ? 0 : 1);
        expect(mocks.key).toHaveBeenCalledTimes(valid ? 0 : 1);
        expect(mocks.decrypt).toHaveBeenCalledWith(key, 2);
        if (!valid)
            expect(mocks.set).toHaveBeenCalledWith(
                "gitshboard:user:1",
                JSON.stringify({ ...user, encryptedToken: key }),
                { EX: 200 },
            );
    });
});
