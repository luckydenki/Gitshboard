import { Link, Outlet } from "react-router";
import MenuLayout, { MenuLink } from "~/components/common/MenuLayout";
import { RouteURL } from "~/routes";


export default function Settings(){

    return(
        <main>
            <div className="grid grid-cols-[1fr_4fr] gap-8 py-16 h-full">
            <aside className="flex flex-col  rounded-lg p-4 bg-panel">
                
                <MenuLayout
                    MenuLayoutTV={{
                        position : "flexCol"
                    }}
                >
                    <MenuLink
                    href={RouteURL.settings.path}
                    value="계정"
                    />
                    <MenuLink
                    href={RouteURL.settings.permissions}
                    value="권한"
                    />
                </MenuLayout>
                
       
            </aside>
                <Outlet/>
            </div>
        </main>
    )
}