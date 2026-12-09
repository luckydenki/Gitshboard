import { Link, Outlet } from "react-router";
import { RouteURL } from "~/routes";


export default function Settings(){

    return(
        <main>
            <div className="grid grid-cols-[1fr_4fr] gap-8 py-main-y-side">
            <aside className="flex flex-col  rounded-lg p-4 bg-panel">
                <Link to={RouteURL.settings.path}>
                    유저 설정
                </Link>
                <Link to={RouteURL.settings.permissions}>
                    권한 설정
                </Link>
            </aside>
                <Outlet/>
            </div>
        </main>
    )
}