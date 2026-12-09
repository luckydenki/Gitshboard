import { useState } from "react";
import { FiUser } from "react-icons/fi";
import useUserHeader from "~/hooks/useUserHeader";
import MenuLayout, { MenuButton, MenuLink } from "./MenuLayout";
import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { QueryKeys } from "~/types/queryKey/query-key-enum";
import useLogout from "~/hooks/api/useLogout";



type ProfileButtonProps = {
    data : {
        login : string,
        avatarUrl  : string
    },
    open : boolean,
    imageFailed : boolean,
    onClick : ()=>void,
    onImageError : ()=>void,

}

const ProfileButton = ({data, open, imageFailed, onClick, onImageError } : ProfileButtonProps)=>{
 
    return(
        <button
                type="button"
                aria-expanded={open}
                aria-label={`${data.login} 프로필 메뉴`}
                className="hover:ring-primary flex items-center justify-between gap-2 rounded-full px-4 py-2 ring-1 not-lg:p-1 hover:cursor-pointer hover:ring-2 lg:w-32"
                onClick={onClick}>
                {data.avatarUrl && !imageFailed ? (
                    <img
                        src={data.avatarUrl}
                        alt=""
                        className="size-6 rounded-full"
                        onError={onImageError}
                    />
                ) : (
                    <FiUser
                        aria-hidden="true"
                        className="size-6"
                    />
                )}
                <span className="line-clamp-1 not-lg:hidden">{data.login}</span>
    
        </button>
  

    )
}



export default function HeaderProfileButton() {
    const [open, setOpen] = useState(false);
    const [imageFailed, setImageFailed] = useState(false);
    const { data, isLoading, isError, refetch } = useUserHeader();

    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { logout } = useLogout();

    const logoutHandler = async () => {
        try {
            const res = await logout();
            if (res.ok) {
                alert("로그아웃 성공");
                queryClient.removeQueries({
                    queryKey: [QueryKeys.AUTH_CHECK],
                    //캐싱된 Auth Check를 무효화 시키기 위한 작업
                });
                navigate("/", {
                    replace: true,
                });
            }
        } catch (e) {}
    };

    if (isLoading)
        return (
            <span
                role="status"
                className="text-sm">
                프로필 로딩 중
            </span>
        );
    if (isError || !data)
        return (
            <button
                type="button"
                className="text-sm"
                onClick={() => refetch()}>
                프로필 조회 실패 · 다시 시도
            </button>
        );

    return (
        <div className="relative">

            <ProfileButton 
             data={data}
             imageFailed={imageFailed}
             onClick={()=>setOpen((value)=>!value)}
             onImageError={()=>setImageFailed(true)}
             open={open} 
            />

            {open && (
                <MenuLayout>
                    <MenuLink
                        href={`/user/${encodeURIComponent(data.login)}`}
                        value="내 프로필"
                    />
                    <MenuLink
                        href="/settings"
                        value="내 설정"
                    />
                    <MenuButton
                        value="로그아웃"
                        callback={logoutHandler}
                    />
                </MenuLayout>
            )}
        </div>
    );
}
