import type React from "react";

type CheckboxProps = {
    label: string;
    value: string;
    name: string;
    onClick?: () => void;
    defaultChecked?: boolean;
    children?: React.ReactNode;
};

export default function Checkbox({
    label,
    name,
    value,
    onClick,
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
                defaultChecked={defaultChecked}
            />
            {children}
        </label>
    );
}
