import type React from "react";
import { tv, type VariantProps } from "tailwind-variants";

const ButtonTv = tv({
    base: "button-light-hover flex items-center justify-center border p-2",
    variants: {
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

export default function Button({ type, onClick, onSubmit, color, rounded, children }: ButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            onSubmit={onSubmit}
            className={ButtonTv({ color, rounded })}>
            {children}
        </button>
    );
}
