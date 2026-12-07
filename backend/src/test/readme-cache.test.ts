import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
    get: vi.fn(),
    set: vi.fn(),
    setEx: vi.fn(),
    contribution: vi.fn(),
    languages: vi.fn(),
    commits: vi.fn(),
    render: vi.fn(),
}));
vi.mock("../infra/redis/redisClient", () => ({
    redisClient: { get: mocks.get, set: mocks.set, setEx: mocks.setEx },
}));
vi.mock("../services/contribution.services", () => ({
    default: { getCommitActivity: mocks.contribution },
}));
vi.mock("../services/repo.services", () => ({
    default: { getLanguages: mocks.languages, getCommitTime: mocks.commits },
}));
vi.mock("../render/RenderCommitActivitySVG", () => ({ RenderCommitActivitySVG: mocks.render }));
vi.mock("../render/RenderTechnologyDistributionSVG", () => ({ default: mocks.render }));
vi.mock("../render/RenderPreferredCommitTimeSVG", () => ({ default: mocks.render }));
vi.mock("../render/RenderWeeklyActivitySVG", () => ({ default: mocks.render }));
import readmeService from "../services/readme.services";

beforeEach(() => {
    vi.resetAllMocks();
    vi.spyOn(console, "log").mockImplementation(() => {});
    mocks.contribution.mockResolvedValue({});
    mocks.languages.mockResolvedValue([]);
    mocks.commits.mockResolvedValue({});
    mocks.render.mockReturnValue("<svg>generated</svg>");
});
afterEach(() => vi.restoreAllMocks());

describe.each([
    "commitActivity",
    "techDistribution",
    "preferredCommitTime",
    "weeklyCommitActivity",
] as const)("%s SVG 캐시", (method) => {
    it.each([true, false])(
        "문자열 캐시만 사용하고 잘못된 캐시는 재생성한다: valid=%s",
        async (valid) => {
            mocks.get.mockResolvedValue(
                JSON.stringify(valid ? "<svg>cached</svg>" : { invalid: true }),
            );
            const result =
                method === "commitActivity"
                    ? await readmeService.commitActivity(
                          "octocat",
                          400,
                          200,
                          "20261101",
                          "20261130",
                          "en",
                      )
                    : await readmeService[method]("octocat", 400, 200, "en");
            expect(result).toBe(valid ? "<svg>cached</svg>" : "<svg>generated</svg>");
            expect(mocks.render).toHaveBeenCalledTimes(valid ? 0 : 1);
            if (!valid) {
                expect(mocks.set.mock.calls.length + mocks.setEx.mock.calls.length).toBe(1);
            }
        },
    );
});
