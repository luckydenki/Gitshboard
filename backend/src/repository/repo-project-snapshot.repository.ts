import { redisClient } from "../infra/redis/redisClient";
import { diskUsageCacheSchema } from "../schema/zod/stats-cache";

class RepoProjectSnapshotRepository {
    private key(repositoryId: string, isPublic: boolean, month: string) {
        return `gitshboard:repo-project:disk:${isPublic ? "public" : "restricted"}:${repositoryId}:${month}`;
    }

    /** 월별 실제 Git 용량 관측값을 기록합니다. */
    public async recordDiskUsage(
        repositoryId: string,
        isPublic: boolean,
        month: string,
        sizeKb: number,
    ) {
        if (!redisClient.isReady) return;
        try {
            // Record the first observation in a month consistently across concurrent requests.
            await redisClient.set(this.key(repositoryId, isPublic, month), String(sizeKb), {
                NX: true,
                EX: 7 * 31 * 24 * 60 * 60,
            });
        } catch (error) {
            console.warn("저장소 용량 관측값 저장 실패", error);
        }
    }

    /**
     * readDiskUsage: 월별 관측값을 읽고 유한한 0 이상 숫자로 검증합니다.
     * @param repositoryId 저장소 식별자.
     * @param isPublic 공개·비공개 캐시 영역 구분.
     * @param months 조회할 YYYY-MM 월 목록.
     * @returns 입력 월 순서의 용량. 누락·잘못된 값은 해당 위치의 null로 처리합니다.
     * @example readDiskUsage(id, true, ["2026-01"]) // [0], [32.5] 또는 [null]
     * @see src/test/snapshot-cache.test.ts
     */
    public async readDiskUsage(
        repositoryId: string,
        isPublic: boolean,
        months: string[],
    ): Promise<Array<number | null>> {
        if (!redisClient.isReady) return months.map(() => null);
        try {
            const values = await Promise.all(
                months.map((month) => redisClient.get(this.key(repositoryId, isPublic, month))),
            );
            return values.map((value) => {
                const result = diskUsageCacheSchema.safeParse(value);
                return result.success ? result.data : null;
            });
        } catch (error) {
            console.warn("저장소 용량 관측값 조회 실패", error);
            return months.map(() => null);
        }
    }
}

export default new RepoProjectSnapshotRepository();
