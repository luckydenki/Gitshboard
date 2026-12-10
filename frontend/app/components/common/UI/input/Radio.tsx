type RadioProps = {
    label: string;
    value: string;
    name: string;
    onClick?: () => void;
    defaultChecked?: boolean;
};



export default function Radio ({
    label,
    value,
    name,
    onClick,
    defaultChecked,
}: RadioProps) {
    return (
        <label className="border-primary group has-checked:bg-primary rounded-full border px-4 py-1 has-checked:text-white">
            {label}
            <input
                type="radio"
                name={name}
                value={value}
                onClick={onClick}
                defaultChecked={defaultChecked}
            />
        </label>
    );
};
