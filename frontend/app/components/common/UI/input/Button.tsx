import type React from "react";
import { tv, type VariantProps } from "tailwind-variants";

const ButtonTv = tv({
    base: "button-light-hover border p-2",
    variants: {
        layout: {
            normal: "",
            flexcenter: "flex items-center justify-center",
        },
        border: {
            none: "",
            "1": "border",
            "2": "border-2",
        },
        rounded: {
            lg: "rounded-lg",
            full: "rounded-full",
        },
        color: {
            gray: "border border-gray-300",
            black: "border border-black",
        },
    },
    defaultVariants: {
        layout: "flexcenter",
        border: "1",
        rounded: "lg",
        color: "black",
    },
});

type ButtonTvProps = VariantProps<typeof ButtonTv>;

interface ButtonProps extends ButtonTvProps {
    type?: "submit" | "reset" | "button";
    onClick?: React.MouseEventHandler;
    onSubmit?: React.SubmitEventHandler;
    children?: React.ReactNode;
}

export default function Button({
    type,
    onClick,
    onSubmit,
    color,
    rounded,
    border,
    layout,
    children,
}: ButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            onSubmit={onSubmit}
            className={ButtonTv({ color, rounded, border, layout })}>
            {children}
        </button>
    );
}
