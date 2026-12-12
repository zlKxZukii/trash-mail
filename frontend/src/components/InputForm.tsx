import type { ChangeEvent } from "react"

type InputProps = {
    classProps?: string;
    label: string;
    type: "text" | "number" | "email" | "date";
    value: string | number;
    placeholder: string;
    onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
    max?: number;
    min?: number;
}

const inputClassProps = "border-2 rounded-lg border-scaletta p-2 "

const InputField = ({ min, max, classProps = "", label, type, value, placeholder, onChange }: InputProps) => {

    return (
        <>
            <input
                min={min}
                max={max}
                className={inputClassProps + classProps}
                aria-label={label}
                id={label}
                type={type}
                value={value}
                placeholder={placeholder}
                onChange={onChange} />
        </>
    )
}

export default InputField;