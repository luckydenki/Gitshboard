import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
    get: vi.fn(),
    set: vi.fn(),
    setEx: vi.fn(),
    languages: vi.fn(),
    commits: vi.fn(),
    contribution: vi.fn(),
}));
vi.mock("../infra/redis/redisClient", () => ({
    redisClient: { get: mocks.get, set: mocks.set, setEx: mocks.setEx },
}));
vi.mock("../client/repo.client", () => ({
    default: { getLanguages: mocks.languages, getCommitTime: mocks.commits },
}));
vi.mock("../client/contribution.client", () => ({
    default: { getCommitActivity: mocks.contribution },
}));
import repoService from "../services/repo.services";
import contributionService from "../services/contribution.services";

const languages = [{ name: "Rust", size: 20, percent: 100, color: "bg-github-light" }];
const commits = {
    total: 0,
    peakHour: 0,
    weekendPercent: 0,
    timeBuckets: ["Dawn", "Morning", "Afternoon", "Night"].map((label) => ({
        label,
        count: 0,
        percent: 0,
    })),
    weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label) => ({
        label,
        count: 0,
        heightPercent: 5,
    })),
};
const activity = {
    total: 2,
    results: [{ repositoryName: "cached", occuredAt: ["2026-11-01"], commitCount: [2] }],
    commitOccuredAt: ["2026-11-01"],
    commitCounts: [2],
};

beforeEach(() => {
    vi.resetAllMocks();
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.get.mockResolvedValue(null);
    mocks.languages.mockResolvedValue({
        user: {
            repositories: {
                nodes: [{ languages: { edges: [{ size: 12, node: { name: "TypeScript" } }] } }],
            },
        },
    });
    mocks.commits.mockResolvedValue({ user: { repositories: { nodes: [] } } });
    mocks.contribution.mockResolvedValue({
        contributionsCollection: {
            totalCommitContributions: 2,
            commitContributionsByRepository: [],
        },
    });
    mocks.set.mockResolvedValue("OK");
    mocks.setEx.mockResolvedValue("OK");
});
afterEach(() => vi.restoreAllMocks());

describe("언어 통계 캐시", () => {
    it("정상 캐시는 GitHub를 호출하지 않고 반환한다", async () => {
        mocks.get.mockResolvedValue(JSON.stringify(languages));
        expect(await repoService.getLanguages("octocat", undefined)).toEqual(languages);
        expect(mocks.languages).not.toHaveBeenCalled();
    });
    it.each([
        JSON.stringify([{ ...languages[0], percent: "100" }]),
        JSON.stringify([{ ...languages[0], size: -1 }]),
        JSON.stringify([{ ...languages[0], percent: 101 }]),
        JSON.stringify({}),
        "broken JSON",
    ])("잘못된 캐시는 다시 계산하고 기존 TTL로 저장한다: %s", async (raw) => {
        mocks.get.mockResolvedValue(raw);
        const result = await repoService.getLanguages("octocat", undefined);
        expect(result).toEqual([
            { name: "TypeScript", size: 12, percent: 100, color: "bg-[#3178c6]" },
        ]);
        expect(mocks.languages).toHaveBeenCalledExactlyOnceWith("octocat", undefined);
        expect(mocks.set).toHaveBeenCalledWith(
            "gitshboard:stats:octocat:languages",
            JSON.stringify(result),
            { EX: 300 },
        );
    });
});

describe("커밋 시간 통계 캐시", () => {
    it("0건 통계의 정상 캐시도 그대로 반환한다", async () => {
        mocks.get.mockResolvedValue(JSON.stringify(commits));
        expect(await repoService.getCommitTime("octocat", undefined)).toEqual(commits);
        expect(mocks.commits).not.toHaveBeenCalled();
    });
    it.each([
        { ...commits, peakHour: 24 },
        { ...commits, total: -1 },
        { ...commits, weekendPercent: 101 },
        { ...commits, timeBuckets: [] },
        { ...commits, weekdays: commits.weekdays.map((day) => ({ ...day, count: "0" })) },
    ])("유효하지 않은 집계는 원본에서 다시 계산한다: %j", async (cached) => {
        mocks.get.mockResolvedValue(JSON.stringify(cached));
        expect(await repoService.getCommitTime("octocat", undefined)).toEqual(commits);
        expect(mocks.commits).toHaveBeenCalledExactlyOnceWith("octocat", undefined);
        expect(mocks.set).toHaveBeenCalledWith(
            "gitshboard:stats:octocat:commitTime",
            JSON.stringify(commits),
            { EX: 300 },
        );
    });
});

describe("기여도 통계 캐시", () => {
    const from = "2026-11-01T00:00:00Z",
        to = "2026-12-01T00:00:00Z";
    it("정상 가공 데이터 캐시를 반환한다", async () => {
        mocks.get.mockResolvedValue(JSON.stringify(activity));
        expect(await contributionService.getCommitActivity(undefined, "octocat", from, to)).toEqual(
            activity,
        );
        expect(mocks.contribution).not.toHaveBeenCalled();
    });
    it.each([
        JSON.stringify({ ...activity, total: "2" }),
        JSON.stringify({ ...activity, commitCounts: [-1] }),
        JSON.stringify({ ...activity, commitCounts: [] }),
        JSON.stringify({ ...activity, results: [{ ...activity.results[0], commitCount: [] }] }),
        JSON.stringify({ ...activity, commitOccuredAt: ["invalid date"] }),
        JSON.stringify({ ...activity, commitOccuredAt: ["2026-02-30"] }),
        "broken JSON",
    ])("잘못된 캐시는 원본을 재조회하고 갱신한다: %s", async (raw) => {
        mocks.get.mockResolvedValue(raw);
        const result = await contributionService.getCommitActivity(undefined, "octocat", from, to);
        expect(result).toEqual({ total: 2, results: [], commitOccuredAt: [], commitCounts: [] });
        expect(mocks.contribution).toHaveBeenCalledExactlyOnceWith(undefined, "octocat", from, to);
        expect(mocks.setEx).toHaveBeenCalledWith(
            "commitActivity:octocat:2026110120261201",
            3600,
            JSON.stringify(result),
        );
    });
    it("사용자 토큰으로 공용 통계를 요청할 때는 캐시를 읽거나 쓰지 않는다", async () => {
        mocks.get.mockResolvedValue(JSON.stringify(activity));
        await contributionService.getCommitActivity("private-token", "octocat", from, to, true);
        expect(mocks.get).not.toHaveBeenCalled();
        expect(mocks.setEx).not.toHaveBeenCalled();
        expect(mocks.contribution).toHaveBeenCalledWith("private-token", "octocat", from, to);
    });
});
