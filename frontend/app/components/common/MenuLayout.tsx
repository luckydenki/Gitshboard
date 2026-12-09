import { tv, type VariantProps } from "tailwind-variants";

type MenuButtonProps = {
    value: string;
    callback: () => void;
    Menutv?: MenuTVType;
};

type MenuLinkProps = {
    value: string;
    href: string;
    Menutv?: MenuTVType;
};

type MenuLayoutProps = { MenuLayoutTV?: MenuLayoutTVType, children: React.ReactNode };


const MenuLayout_TV = tv({
    base : "",
    variants : {
        position : {
            absolute : "bg-panel absolute top-full z-1 mt-2 w-full min-w-24 items-center justify-center rounded-lg border border-gray-300 text-center text-nowrap shadow-lg not-lg:right-0 lg:left-0",
            flexRow : "flex",
            flexCol : "flex flex-col gap-2"
        }
    },
    defaultVariants : {
        position : "absolute"
    }
})


const Menu_TV = tv({
    base: "hover:bg-back flex w-full items-center justify-center",
    variants: {
        height: {
        
            md: "h-10",
            sm: "h-8",
            lg: "h-12",
        },
        text: {
            sm: "text-sm",
            md: "text-md",
            lg: "text-lg",
        },
    },
    defaultVariants: {
        height: "md",
        text: "md",
    },
});

type MenuTVType = VariantProps<typeof Menu_TV>;
type MenuLayoutTVType = VariantProps<typeof MenuLayout_TV>

export const MenuButton = ({ value, callback, Menutv }: MenuButtonProps) => {
    console.log("callback", callback);
    return (
        <button
            className={Menu_TV(Menutv)}
            onClick={callback}>
            {value}
        </button>
    );
};

export const MenuLink = ({ value, href, Menutv }: MenuLinkProps) => {
    return (
        <a
            className={Menu_TV(Menutv)}
            href={href}>
            {value}
        </a>
    );
};

export default function MenuLayout({ MenuLayoutTV, children }: MenuLayoutProps) {
    return (
        <div className={MenuLayout_TV(MenuLayoutTV)}>
            {children}
        </div>
    );
}
