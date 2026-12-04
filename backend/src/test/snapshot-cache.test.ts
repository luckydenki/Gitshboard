import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const redis = vi.hoisted(() => ({ isReady: true, get: vi.fn(), set: vi.fn() }));
vi.mock("../infra/redis/redisClient", () => ({ redisClient: redis }));
import snapshotRepository from "../repository/repo-project-snapshot.repository";

beforeEach(() => {
    vi.resetAllMocks();
    redis.isReady = true;
    vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

describe("월별 저장소 용량 캐시", () => {
    it("0과 유한한 양수만 반환하고 잘못된 개별 관측값은 null로 처리한다", async () => {
        const values = ["0", "32.5", "NaN", "Infinity", "-1", "", " ", "invalid", null];
        values.forEach((value) => redis.get.mockResolvedValueOnce(value));
        const months = values.map((_value, i) => `2026-${String(i + 1).padStart(2, "0")}`);
        expect(await snapshotRepository.readDiskUsage("repo-1", true, months)).toEqual([
            0,
            32.5,
            null,
            null,
            null,
            null,
            null,
            null,
            null,
        ]);
        expect(redis.get).toHaveBeenCalledWith(
            "gitshboard:repo-project:disk:public:repo-1:2026-01",
        );
    });
    it("Redis가 준비되지 않았거나 조회에 실패하면 누락 값으로 처리한다", async () => {
        redis.isReady = false;
        expect(await snapshotRepository.readDiskUsage("repo-1", false, ["2026-01"])).toEqual([
            null,
        ]);
        expect(redis.get).not.toHaveBeenCalled();
        redis.isReady = true;
        redis.get.mockRejectedValue(new Error("offline"));
        expect(await snapshotRepository.readDiskUsage("repo-1", false, ["2026-01"])).toEqual([
            null,
        ]);
    });
});
