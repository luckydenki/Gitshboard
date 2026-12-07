import { HomeGroup } from "~/components/page/home/group/Home";
import type { Route } from "../+types/root";

import useChangeLogRSS from "../hooks/useChangeLogRSS";

export function meta({}: Route.MetaArgs) {
    return [{ title: "Gitshboard" }, { name: "description", content: "GitHub Dashboard login" }];
}

/**
 * 홈 화면
 *
 *
 * @returns
 */
export default function Home() {
    const { data, isLoading } = useChangeLogRSS();

    return (
        <main className="flex flex-col items-center gap-4 py-32 [&>section]:items-center">
            <section className="relative flex w-full flex-col pb-12">
                <HomeGroup.MainLogo />
                <HomeGroup.SearchBar />
            </section>
            <section className="flex w-full min-w-0 flex-col gap-12">
                <HomeGroup.GitHubBlogBanner />

                <section className="grid w-full grid-cols-1 gap-8 lg:grid-cols-2">
                    <HomeGroup.BoardList
                        boardTitle="깃허브 ChangeLog"
                        data={data ?? []}
                        isLoading={isLoading}
                    />
                    <HomeGroup.BoardList
                        boardTitle="Gitshboard 패치노트"
                        data={[]}
                        isLoading={isLoading}
                    />
                </section>
            </section>
        </main>
    );
}
