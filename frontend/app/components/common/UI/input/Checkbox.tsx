import type React from "react";
import { tv } from "tailwind-variants";

type CheckboxProps = {
    label: string;
    value: string;
    name: string;
    onClick?: React.MouseEventHandler<HTMLInputElement>;
    onToggle?: React.ToggleEventHandler<HTMLInputElement>;
    defaultChecked?: boolean;
    children?: React.ReactNode;
};

const checkboxTV = tv({
    slots: {
        label: "px-3 py-4",
        input: "appearance-none",
    },
});

export default function Checkbox({
    label,
    name,
    value,
    onClick,
    onToggle,
    defaultChecked,
    children,
}: CheckboxProps) {
    return (
        <label className="border-primary group has-checked:bg-primary flex items-center gap-2 rounded-full border px-4 py-1 text-nowrap has-checked:text-white">
            {label}
            <input
                type="checkbox"
                className="appearance-none"
                name={name}
                value={value}
                onClick={onClick}
                onToggle={onToggle}
                defaultChecked={defaultChecked}
            />
            {children}
        </label>
    );
}
