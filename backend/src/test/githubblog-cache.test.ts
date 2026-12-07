import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Request, Response } from "express";

const mocks = vi.hoisted(() => ({ get: vi.fn(), set: vi.fn(), fetch: vi.fn(), rss: vi.fn() }));
vi.mock("../infra/redis/redisClient", () => ({ redisClient: { get: mocks.get, set: mocks.set } }));
vi.mock("rss-parser", () => ({
    default: class {
        parseString = mocks.rss;
    },
}));
import blogRouter from "../routes/githubblog.routes";

const feed = {
    title: "Fresh post",
    link: "https://github.blog/fresh",
    pubDate: "Tue, 01 Dec 2026 00:00:00 GMT",
    contentSnippet: "A   summary",
    guid: "fresh-id",
    creator: " author ",
    categories: ["engineering"],
};
const thumbnails = [
    { url: "https://github.blog/embedded", thumbnailUrl: "https://github.blog/embedded.jpg" },
    { url: "https://github.blog/fallback", thumbnailUrl: "https://github.blog/fallback.jpg" },
    { url: "https://github.blog/no-image", thumbnailUrl: null },
];
const cases = [
    {
        path: "/changelog",
        key: "githubblog:changelog",
        cached: [{ title: "Cached", link: "", date: "", summary: "" }],
        invalid: [{ title: 123, link: "", date: "", summary: "" }],
        fresh: [{ title: feed.title, link: feed.link, date: feed.pubDate, summary: "A summary" }],
    },
    {
        path: "/blog",
        key: "githubblog:blogposts",
        cached: [
            { id: "cached", title: "Cached", authorName: "", publishedAt: "", thumbnailUrl: null },
        ],
        invalid: [
            {
                id: "cached",
                title: "Cached",
                authorName: "",
                publishedAt: "",
                categories: 123,
                thumbnailUrl: null,
            },
        ],
        fresh: [
            {
                id: feed.guid,
                title: feed.title,
                authorName: "author",
                publishedAt: feed.pubDate,
                categories: feed.categories,
                thumbnailUrl: null,
                url: feed.link,
            },
        ],
    },
    {
        path: "/blog/thumbnails",
        key: "githubblog:thumbnails",
        cached: thumbnails,
        invalid: [{ url: "https://github.blog/post", thumbnailUrl: 123 }],
        fresh: thumbnails,
    },
];

beforeEach(() => {
    vi.resetAllMocks();
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", mocks.fetch);
    mocks.get.mockResolvedValue(null);
    mocks.set.mockResolvedValue("OK");
    mocks.rss.mockResolvedValue({ items: [feed] });
    mocks.fetch.mockResolvedValue({
        ok: true,
        text: async () => "<rss/>",
        json: async () => [
            {
                link: thumbnails[0].url,
                _embedded: { "wp:featuredmedia": [{ source_url: thumbnails[0].thumbnailUrl }] },
            },
            { link: thumbnails[1].url, jetpack_featured_media_url: thumbnails[1].thumbnailUrl },
            { link: thumbnails[2].url },
        ],
    });
});
afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe.each(cases)("$path 블로그 캐시", ({ path, key, cached, invalid, fresh }) => {
    const layer = blogRouter.stack.find((entry) => entry.route?.path === path);
    const handler = layer!.route!.stack[0].handle;
    it.each([false, true])(
        "정상 캐시와 빈 목록을 원본 조회 없이 반환한다: empty=%s",
        async (empty) => {
            const data = empty ? [] : cached;
            mocks.get.mockResolvedValue(JSON.stringify(data));
            const res = { json: vi.fn(), status: vi.fn().mockReturnThis() };
            await handler({ query: {} } as Request, res as unknown as Response, vi.fn());
            expect(res.json).toHaveBeenCalledWith({ status: 200, success: true, data });
            expect(mocks.fetch).not.toHaveBeenCalled();
        },
    );
    it.each(["shape", "json", "redis"])(
        "잘못된 캐시는 원본을 다시 조회하고 갱신한다: %s",
        async (failure) => {
            if (failure === "redis") mocks.get.mockRejectedValue(new Error("offline"));
            else
                mocks.get.mockResolvedValue(
                    failure === "json" ? "broken JSON" : JSON.stringify(invalid),
                );
            const res = { json: vi.fn(), status: vi.fn().mockReturnThis() };
            await handler({ query: {} } as Request, res as unknown as Response, vi.fn());
            expect(res.json).toHaveBeenCalledWith({ status: 200, success: true, data: fresh });
            expect(res.status).not.toHaveBeenCalled();
            expect(mocks.fetch).toHaveBeenCalledTimes(1);
            expect(mocks.set).toHaveBeenCalledExactlyOnceWith(key, JSON.stringify(fresh));
        },
    );
});
